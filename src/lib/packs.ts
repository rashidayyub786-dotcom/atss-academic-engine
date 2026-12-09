import { db, nextVersion, now, type DocKind, type Level, type Topic } from './db'
import { ensureDiaryEntry } from './generate'

/**
 * Ready-made lesson packs, written in advance by Claude and shipped inside the app (src/data/packs/*.md).
 * File format: "## Grade | Subject", then per topic "@@ Topic title" followed by "[[DOC:kind[:level]]]" sections.
 * Loaded as drafts (ai_proposed): the school still reviews and approves them.
 */
const files = import.meta.glob('../data/packs/*.md', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
export interface PackDoc { kind: DocKind; level?: Level; content: string }
type Index = Map<string, Map<string, PackDoc[]>> // "grade|subject" -> title -> docs
const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')

export function parsePackFile(text: string): { key: string; topics: Map<string, PackDoc[]> } {
  const head = text.match(/^##\s*(.+?)\s*\|\s*(.+?)\s*$/m)
  const topics = new Map<string, PackDoc[]>()
  if (!head) return { key: '', topics }
  for (const block of text.split(/^@@\s*/m).slice(1)) {
    const nl = block.indexOf('\n'); const title = block.slice(0, nl).trim(); const body = block.slice(nl + 1)
    const hits = [...body.matchAll(/^\[\[DOC:([a-z_]+)(?::([a-z]+))?\]\]\s*$/gm)]
    topics.set(norm(title), hits.map((h, i) => ({ kind: h[1] as DocKind, level: (h[2] as Level) || undefined,
      content: body.slice(h.index! + h[0].length, i + 1 < hits.length ? hits[i + 1].index : undefined).trim() })))
  }
  return { key: `${norm(head[1])}|${norm(head[2])}`, topics }
}

let cache: Promise<Index> | null = null
function index(): Promise<Index> {
  cache ??= Promise.all(Object.values(files).map((f) => f())).then((texts) => {
    const idx: Index = new Map()
    for (const t of texts) { const p = parsePackFile(t); if (p.key) idx.set(p.key, p.topics) }
    return idx
  })
  return cache
}

async function keyFor(topic: Topic) {
  const [cls, sub] = await Promise.all([db.classes.get(topic.classId), db.subjects.get(topic.subjectId)])
  return cls && sub ? `${norm(cls.grade)}|${norm(sub.name)}` : ''
}

export async function readyPackFor(topic: Topic): Promise<PackDoc[] | null> {
  return (await index()).get(await keyFor(topic))?.get(norm(topic.title)) ?? null
}

/** Load the ready-made pack into a topic as drafts. Returns number of documents added (0 if none or already has docs). */
export async function loadReadyPack(topic: Topic): Promise<number> {
  const docs = await readyPackFor(topic)
  if (!docs?.length || (await db.docs.where('topicId').equals(topic.id!).count())) return 0
  for (const d of docs) await db.docs.add({ topicId: topic.id!, kind: d.kind, level: d.level, version: await nextVersion(topic.id!, d.kind, d.level), status: 'draft', source: 'ai_proposed', content: d.content, createdAt: now(), updatedAt: now() })
  if (docs.some((d) => d.kind === 'lesson_plan')) await ensureDiaryEntry(topic)
  return docs.length
}

/** Titles (normalised) that have a ready-made pack, per "Grade | Subject" key as written in the library. */
export async function readyTitles(grade: string, subject: string): Promise<Set<string>> {
  return new Set((await index()).get(`${norm(grade)}|${norm(subject)}`)?.keys() ?? [])
}
export async function readyCounts(): Promise<Map<string, number>> {
  const out = new Map<string, number>()
  for (const [k, v] of await index()) out.set(k, v.size)
  return out
}
export const normTitle = norm

/** Open (or create) the school's topic for a library entry and load its ready lesson. Returns the topic id. */
export async function openLibraryTopic(grade: string, subject: string, chapter: string, title: string, example: string): Promise<number> {
  let cls = await db.classes.filter((c) => c.grade === grade).first()
  if (!cls) { const id = await db.classes.add({ grade, section: '' }); cls = (await db.classes.get(id))! }
  let sub = await db.subjects.filter((s) => norm(s.name) === norm(subject)).first()
  if (!sub) { const id = await db.subjects.add({ name: subject, lang: 'en' }); sub = (await db.subjects.get(id))! }
  const existing = await db.topics.where('classId').equals(cls.id!).and((t) => t.subjectId === sub!.id && norm(t.title) === norm(title)).first()
  const id = existing?.id ?? await db.topics.add({ classId: cls.id!, subjectId: sub.id!, chapter, title, plannedDate: new Date().toISOString().slice(0, 10), periods: 1, notes: example ? `Example to use: ${example}` : '', createdAt: now() })
  await loadReadyPack((await db.topics.get(id))!)
  return id
}
