import { db, getSetting, nextVersion, now, type DocKind, type Level, type Topic } from './db'
import { generateWithClaude, DEFAULT_MODEL } from './claude'
import { buildPrompt, SYSTEM_PROMPT } from './prompts'
import { topicContext } from './context'

/** Generate a document with Claude and save it as an AI-proposed draft (never auto-approved). */
export async function generateDoc(topic: Topic, kind: DocKind, level?: Level, fetchImpl?: typeof fetch): Promise<number> {
  const ctx = await topicContext(topic)
  if (kind !== 'lesson_plan') {
    const plans = (await db.docs.where({ topicId: topic.id!, kind: 'lesson_plan' }).toArray()).filter((d) => d.status !== 'archived')
    ctx.lessonPlan = (plans.find((d) => d.status === 'approved') ?? plans.sort((a, b) => b.version - a.version)[0])?.content
  }
  ctx.level = level
  const content = await generateWithClaude({
    apiKey: await getSetting('apiKey'), model: await getSetting('model', DEFAULT_MODEL),
    system: SYSTEM_PROMPT, prompt: buildPrompt(kind, ctx), fetchImpl,
  })
  return db.docs.add({
    topicId: topic.id!, kind, level, version: await nextVersion(topic.id!, kind, level), status: 'draft',
    source: 'ai_proposed', content, createdAt: now(), updatedAt: now(),
  })
}

/** Pull one Markdown section (by heading text) out of a lesson plan, for the diary. */
export function extractSection(md: string, heading: RegExp): string {
  const lines = md.split('\n'); const out: string[] = []; let on = false
  for (const l of lines) {
    if (/^#{1,4}\s/.test(l)) { if (on) break; on = heading.test(l) ; continue }
    if (on) out.push(l)
  }
  return out.join('\n').trim()
}

export const FULL_PACK: { kind: DocKind; level?: Level; label: string }[] = [
  { kind: 'lesson_plan', label: 'Lesson Plan' },
  { kind: 'worksheet', level: 'foundation', label: 'Worksheet (Foundation)' },
  { kind: 'worksheet', level: 'standard', label: 'Worksheet (Standard)' },
  { kind: 'worksheet', level: 'challenge', label: 'Worksheet (Challenge)' },
  { kind: 'homework', label: 'Homework' },
  { kind: 'test', label: 'Topic Test' },
]

/** Create (or refresh) the topic's diary entry from its newest lesson plan. Status stays "planned" until the teacher confirms. */
export async function ensureDiaryEntry(topic: Topic): Promise<number> {
  const plans = (await db.docs.where({ topicId: topic.id!, kind: 'lesson_plan' }).toArray()).filter((d) => d.status !== 'archived')
  const plan = plans.find((d) => d.status === 'approved') ?? plans.sort((a, b) => b.version - a.version)[0]
  const fields = {
    taught: plan ? extractSection(plan.content, /learning outcomes/i) || topic.title : topic.title,
    classwork: plan ? extractSection(plan.content, /classwork/i) : '',
    homework: plan ? extractSection(plan.content, /^#+\s*\d*\.?\s*homework/i) : '',
  }
  const existing = (await db.diary.where({ topicId: topic.id! }).toArray()).find((e) => e.status === 'planned')
  if (existing) { await db.diary.update(existing.id!, fields); return existing.id! }
  return db.diary.add({ topicId: topic.id!, date: topic.plannedDate, status: 'planned', remarks: '', ...fields })
}

/** One click: generate the full pack for a topic, then make its diary entry. */
export async function prepareTopic(topic: Topic, onStep?: (label: string) => void, fetchImpl?: typeof fetch) {
  for (const j of FULL_PACK) { onStep?.(j.label); await generateDoc(topic, j.kind, j.level, fetchImpl) }
  onStep?.('Teacher Diary')
  return ensureDiaryEntry(topic)
}
