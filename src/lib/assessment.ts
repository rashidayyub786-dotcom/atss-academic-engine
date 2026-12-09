import { db, getSetting, now, type Difficulty, type Paper, type PaperVersion, type QType, type Question, type Topic } from './db'
import { generateWithClaude, DEFAULT_MODEL } from './claude'
import { SYSTEM_PROMPT } from './prompts'
import { topicContext } from './context'

export const QTYPE_LABEL: Record<QType, string> = { mcq: 'Multiple choice', fill: 'Fill in the blank', true_false: 'True / False', short: 'Short answer', long: 'Long answer' }
export const DEFAULT_MARKS: Record<QType, number> = { mcq: 1, fill: 1, true_false: 1, short: 3, long: 6 }

/** Claude writes original practice questions for a topic as JSON; saved as AI-proposed drafts. */
export async function questionPrompt(topic: Topic): Promise<string> {
  const c = await topicContext(topic)
  return `Class: ${c.grade}\nSubject: ${c.subject}\nChapter: ${topic.chapter}\nTopic: ${topic.title}\nLanguage: ${c.lang === 'ur' ? 'Urdu script' : c.lang === 'ar' ? 'Arabic for content, Urdu for instructions' : 'English'}
Write ORIGINAL school-made practice questions (never claim they are past board papers) for this topic, age-appropriate for the class:
6 mcq, 3 fill, 3 true_false, 4 short, 2 long. Mix difficulty: about 30% easy, 50% medium, 20% hard.
MCQs: exactly 4 options, one correct, no clues in wording, plausible distractors. Answers must be correct and unambiguous.
Return ONLY a JSON array, no other text. Each item:
{"type":"mcq|fill|true_false|short|long","difficulty":"easy|medium|hard","text":"...","options":["..","..","..",".."] (mcq only),"answer":"exact correct answer (for mcq the full text of the correct option)","explanation":"one line why / marking points","outcome":"learning outcome tested"}`
}

export const QUESTION_SYSTEM = SYSTEM_PROMPT.replace(/Output GitHub-flavoured Markdown only.*$/m, 'Output valid JSON only.')

export async function generateQuestions(topic: Topic, fetchImpl?: typeof fetch): Promise<number> {
  const prompt = await questionPrompt(topic)
  const raw = await generateWithClaude({ apiKey: await getSetting('apiKey'), model: await getSetting('model', DEFAULT_MODEL), system: QUESTION_SYSTEM, prompt, fetchImpl })
  return saveQuestions(topic, raw)
}

/** Save questions from Claude's JSON answer (API or pasted from Claude chat). */
export async function saveQuestions(topic: Topic, raw: string): Promise<number> {
  const items = parseQuestionJson(raw)
  const rows: Question[] = items.map((q) => ({
    topicId: topic.id!, classId: topic.classId, subjectId: topic.subjectId, type: q.type, difficulty: q.difficulty,
    marks: DEFAULT_MARKS[q.type], text: q.text, options: q.type === 'mcq' ? q.options : undefined, answer: q.answer,
    explanation: q.explanation ?? '', outcome: q.outcome ?? '', source: 'ai_proposed', status: 'draft', usedCount: 0, createdAt: now(),
  }))
  await db.questions.bulkAdd(rows)
  return rows.length
}

type RawQ = { type: QType; difficulty: Difficulty; text: string; options?: string[]; answer: string; explanation?: string; outcome?: string }
export function parseQuestionJson(raw: string): RawQ[] {
  const start = raw.indexOf('['), end = raw.lastIndexOf(']')
  if (start < 0 || end < start) throw new Error('Claude did not return questions in the expected format. Please try again.')
  const arr = JSON.parse(raw.slice(start, end + 1)) as RawQ[]
  const types: QType[] = ['mcq', 'fill', 'true_false', 'short', 'long'], diffs: Difficulty[] = ['easy', 'medium', 'hard']
  return arr.filter((q) => q && types.includes(q.type) && q.text && q.answer && (q.type !== 'mcq' || (Array.isArray(q.options) && q.options.length === 4 && q.options.includes(q.answer))))
    .map((q) => ({ ...q, difficulty: diffs.includes(q.difficulty) ? q.difficulty : 'medium' }))
}

/** Small seeded random generator so the same paper always rebuilds the same way. */
export function rng(seed: number) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32) }
export function shuffle<T>(a: T[], r: () => number): T[] { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

export interface Blueprint { counts: Partial<Record<QType, number>>; marks: Partial<Record<QType, number>>; versions: number; useDrafts: boolean; seed: number }

/** Pick questions with balanced difficulty and topic spread; versions B-D reorder questions and MCQ options. */
export function buildVersions(pool: Question[], bp: Blueprint): { versions: PaperVersion[]; shortfall: string[] } {
  const r = rng(bp.seed); const chosen: Question[] = []; const shortfall: string[] = []
  for (const type of ['mcq', 'fill', 'true_false', 'short', 'long'] as QType[]) {
    const need = bp.counts[type] ?? 0; if (!need) continue
    const ofType = shuffle(pool.filter((q) => q.type === type && (bp.useDrafts || q.status === 'approved')), r).sort((a, b) => a.usedCount - b.usedCount)
    const target: Record<Difficulty, number> = { easy: Math.round(need * 0.3), hard: Math.round(need * 0.2), medium: 0 }; target.medium = need - target.easy - target.hard
    const picked: Question[] = []; const byTopic = new Map<number, number>()
    for (const d of ['easy', 'medium', 'hard'] as Difficulty[]) {
      const cand = ofType.filter((q) => q.difficulty === d && !picked.includes(q)).sort((a, b) => (byTopic.get(a.topicId) ?? 0) - (byTopic.get(b.topicId) ?? 0))
      for (const q of cand.slice(0, target[d])) { picked.push(q); byTopic.set(q.topicId, (byTopic.get(q.topicId) ?? 0) + 1) }
    }
    for (const q of ofType) if (picked.length < need && !picked.includes(q)) picked.push(q) // fill gaps from any difficulty
    if (picked.length < need) shortfall.push(`${QTYPE_LABEL[type]}: need ${need}, bank has ${picked.length}`)
    chosen.push(...picked)
  }
  const labels = ['A', 'B', 'C', 'D'].slice(0, Math.max(1, Math.min(4, bp.versions)))
  const versions = labels.map((label, vi) => {
    const groups = (['mcq', 'fill', 'true_false', 'short', 'long'] as QType[]).map((t) => chosen.filter((q) => q.type === t))
    const ordered = groups.flatMap((g) => (vi === 0 ? g : shuffle(g, r)))
    const optionOrders: Record<number, number[]> = {}
    for (const q of ordered) if (q.type === 'mcq') optionOrders[q.id!] = vi === 0 ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3], r)
    return { label, questionIds: ordered.map((q) => q.id!), optionOrders }
  })
  return { versions, shortfall }
}

const SECTION: Record<QType, string> = { mcq: 'Choose the correct answer.', fill: 'Fill in the blanks.', true_false: 'Write True or False.', short: 'Answer the following questions briefly.', long: 'Answer the following questions in detail.' }

/** Markdown for one paper version (student copy) or its answer key. */
export function renderPaper(paper: Paper, version: PaperVersion, qs: Map<number, Question>, marks: Partial<Record<QType, number>>, key = false): string {
  const list = version.questionIds.map((id) => qs.get(id)).filter(Boolean) as Question[]
  const m = (q: Question) => marks[q.type] ?? q.marks
  const total = list.reduce((s, q) => s + m(q), 0)
  const out: string[] = [`**Version ${version.label}** · Time: ${paper.durationMin} minutes · Total marks: ${total}`, '', '_Practice paper (school-made), not an official board paper._', '']
  if (!key) out.push(`Name: ____________________  Roll No: ________  Section: ______`, '', paper.instructions ? `**Instructions:** ${paper.instructions}` : '', '')
  let n = 0, si = 0; const letter = 'abcd'
  for (const type of ['mcq', 'fill', 'true_false', 'short', 'long'] as QType[]) {
    const sec = list.filter((q) => q.type === type); if (!sec.length) continue
    si++
    out.push(`## Section ${String.fromCharCode(64 + si)}: ${QTYPE_LABEL[type]} (${sec.length} × ${m(sec[0])} = ${sec.length * m(sec[0])} marks)`, key ? '' : `_${SECTION[type]}_`, '')
    for (const q of sec) {
      n++
      if (type === 'mcq') {
        const order = version.optionOrders[q.id!] ?? [0, 1, 2, 3]; const opts = order.map((i) => q.options![i])
        if (key) out.push(`${n}. (${letter[opts.indexOf(q.answer)]}) ${q.answer}`)
        else out.push(`${n}. ${q.text}`, '', opts.map((o, i) => `(${letter[i]}) ${o}`).join(' &emsp;&emsp; '), '')
      } else if (key) out.push(`${n}. ${q.answer}${q.explanation ? ` — _${q.explanation}_` : ''}`)
      else out.push(`${n}. ${q.text}${type === 'true_false' ? '  ( ______ )' : ''}`, type === 'short' ? '\n______________________________________________\n______________________________________________' : type === 'long' ? '\n' + Array(6).fill('______________________________________________').join('\n') : '', '')
    }
    out.push('')
  }
  return out.join('\n')
}
