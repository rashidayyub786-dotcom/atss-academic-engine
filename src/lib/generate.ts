import { db, getSetting, nextVersion, now, type DocKind, type Level, type Topic } from './db'
import { generateWithClaude, DEFAULT_MODEL } from './claude'
import { buildPrompt, SYSTEM_PROMPT } from './prompts'
import { topicContext } from './context'

/** Generate a document with Claude and save it as an AI-proposed draft (never auto-approved). */
export async function generateDoc(topic: Topic, kind: DocKind, level?: Level, fetchImpl?: typeof fetch): Promise<number> {
  const ctx = await topicContext(topic)
  if (kind !== 'lesson_plan') {
    const plan = (await db.docs.where({ topicId: topic.id!, kind: 'lesson_plan' }).toArray()).find((d) => d.status === 'approved')
    ctx.lessonPlan = plan?.content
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
