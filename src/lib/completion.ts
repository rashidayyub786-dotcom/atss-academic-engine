import { db } from './db'
import { allLibraryKeys, libraryFor } from './library'
import { normTitle, readyCounts } from './packs'

/** Titles of a grade+subject whose lesson plan the school has approved (= verified). */
export async function verifiedTitles(grade: string, subject: string): Promise<Set<string>> {
  const classes = (await db.classes.toArray()).filter((c) => c.grade === grade).map((c) => c.id!)
  const subs = (await db.subjects.toArray()).filter((s) => normTitle(s.name) === normTitle(subject)).map((s) => s.id!)
  if (!classes.length || !subs.length) return new Set()
  const topics = await db.topics.filter((t) => classes.includes(t.classId) && subs.includes(t.subjectId)).toArray()
  const out = new Set<string>()
  for (const t of topics) if (await db.docs.where({ topicId: t.id! }).filter((d) => d.kind === 'lesson_plan' && d.status === 'approved').count()) out.add(normTitle(t.title))
  return out
}

export interface CompletionRow { grade: string; subject: string; topics: number; ready: number; verified: number }
export async function completionRows(): Promise<CompletionRow[]> {
  const counts = await readyCounts()
  const rows: CompletionRow[] = []
  for (const k of allLibraryKeys()) {
    const [grade, subject] = k.split(' | ')
    const topics = libraryFor(grade, subject).length
    rows.push({ grade, subject, topics, ready: Math.min(counts.get(`${normTitle(grade)}|${normTitle(subject)}`) ?? 0, topics), verified: (await verifiedTitles(grade, subject)).size })
  }
  return rows
}
