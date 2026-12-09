import { db, nextVersion, now, type DocKind, type Level, type Topic } from './db'
import { buildPrompt, KIND_LABEL, SYSTEM_PROMPT } from './prompts'
import { topicContext } from './context'

/**
 * Free mode (no API key): the app writes one prompt, the teacher pastes it into her normal Claude chat
 * (claude.ai), then pastes Claude's answer back. Claude stays the only AI; no paid API is used.
 */
export interface Job { kind: DocKind; level?: Level; label: string }
const marker = (j: Job) => `[[DOC:${j.kind}${j.level ? `:${j.level}` : ''}]]`

export async function buildChatPrompt(topic: Topic, jobs: Job[]): Promise<string> {
  const ctx = await topicContext(topic)
  const parts = jobs.map((j, i) => `===== DOCUMENT ${i + 1} of ${jobs.length}: ${j.label} =====\nStart this document with this exact line on its own:\n${marker(j)}\n\n${buildPrompt(j.kind, { ...ctx, level: j.level })}`)
  return `${SYSTEM_PROMPT}

I need ${jobs.length} complete document(s) for one topic. Write them one after another, fully, in order. Do not shorten them and do not ask me questions. If you run out of space, stop at a natural point; I will type "continue".

${parts.join('\n\n')}`
}

/** Split a pasted Claude answer into documents using the [[DOC:...]] markers. */
export function parseChatAnswer(text: string, jobs: Job[]): { job: Job; content: string }[] {
  const re = /^\s*\[\[DOC:([a-z_]+)(?::([a-z]+))?\]\]\s*$/gm
  const hits = [...text.matchAll(re)]
  if (!hits.length) return jobs.length === 1 && text.trim() ? [{ job: jobs[0], content: text.trim() }] : []
  const out: { job: Job; content: string }[] = []
  hits.forEach((h, i) => {
    const job = jobs.find((j) => j.kind === h[1] && (j.level ?? '') === (h[2] ?? ''))
    const content = text.slice(h.index! + h[0].length, i + 1 < hits.length ? hits[i + 1].index : undefined).replace(/^=+.*=+\s*$/gm, '').trim()
    if (job && content) out.push({ job, content })
  })
  return out
}

export async function saveChatAnswer(topic: Topic, text: string, jobs: Job[]): Promise<string[]> {
  const docs = parseChatAnswer(text, jobs)
  if (!docs.length) throw new Error('Could not find the documents in the pasted text. Paste Claude\'s whole answer, including the [[DOC:...]] lines.')
  for (const { job, content } of docs) {
    await db.docs.add({ topicId: topic.id!, kind: job.kind, level: job.level, version: await nextVersion(topic.id!, job.kind, job.level), status: 'draft', source: 'ai_proposed', content, createdAt: now(), updatedAt: now() })
  }
  return docs.map((d) => KIND_LABEL[d.job.kind] + (d.job.level ? ` (${d.job.level})` : ''))
}

export const CLAUDE_CHAT_URL = 'https://claude.ai/new'

/* ---------- Batch mode: several topics in one Claude chat ---------- */
const bmarker = (j: Job, topicId: number) => `[[DOC:${j.kind}${j.level ? `:${j.level}` : ''}#${topicId}]]`

export async function buildBatchPrompt(topics: Topic[], jobs: Job[]): Promise<string> {
  const blocks: string[] = []
  for (const [ti, t] of topics.entries()) {
    const ctx = await topicContext(t)
    blocks.push(`######## TOPIC ${ti + 1} of ${topics.length}: ${t.title} ########\n` + jobs.map((j) =>
      `===== ${j.label} for "${t.title}" =====\nStart this document with this exact line on its own:\n${bmarker(j, t.id!)}\n\n${buildPrompt(j.kind, { ...ctx, level: j.level })}`).join('\n\n'))
  }
  return `${SYSTEM_PROMPT}

I need complete documents for ${topics.length} topic(s), ${jobs.length} document(s) each. Write them one after another, fully, in order. Do not shorten them and do not ask me questions. If you run out of space, stop at a natural point; I will type "continue".

${blocks.join('\n\n')}`
}

/** Split a pasted batch answer by [[DOC:kind[:level]#topicId]] markers. Answers from several "continue" replies can be pasted together. */
export function parseBatchAnswer(text: string, topicIds: number[], jobs: Job[]): { topicId: number; job: Job; content: string }[] {
  const re = /^\s*\[\[DOC:([a-z_]+)(?::([a-z]+))?#(\d+)\]\]\s*$/gm
  const hits = [...text.matchAll(re)]
  const out: { topicId: number; job: Job; content: string }[] = []
  hits.forEach((h, i) => {
    const topicId = +h[3]
    const job = jobs.find((j) => j.kind === h[1] && (j.level ?? '') === (h[2] ?? ''))
    const content = text.slice(h.index! + h[0].length, i + 1 < hits.length ? hits[i + 1].index : undefined).replace(/^[=#]{5,}.*[=#]{5,}\s*$/gm, '').trim()
    if (job && content && topicIds.includes(topicId)) out.push({ topicId, job, content })
  })
  return out
}

export async function saveBatchAnswer(topics: Topic[], text: string, jobs: Job[], onLessonPlan?: (t: Topic) => Promise<unknown>): Promise<string> {
  const docs = parseBatchAnswer(text, topics.map((t) => t.id!), jobs)
  if (!docs.length) throw new Error('Could not find the documents in the pasted text. Copy Claude\'s whole answer, including the [[DOC:...]] lines.')
  for (const d of docs) {
    await db.docs.add({ topicId: d.topicId, kind: d.job.kind, level: d.job.level, version: await nextVersion(d.topicId, d.job.kind, d.job.level), status: 'draft', source: 'ai_proposed', content: d.content, createdAt: now(), updatedAt: now() })
  }
  const done = topics.filter((t) => docs.some((d) => d.topicId === t.id))
  if (onLessonPlan) for (const t of done) if (docs.some((d) => d.topicId === t.id && d.job.kind === 'lesson_plan')) await onLessonPlan(t)
  return `Saved ${docs.length} documents for ${done.length} topic(s): ${done.map((t) => t.title).join(', ')}.`
}
