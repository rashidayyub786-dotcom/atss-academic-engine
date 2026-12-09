import { db, getSetting, now, type DiaryEntry, type Teacher, type Topic } from './db'
import { topicContext } from './context'
import { newToken, planLink, waLink, type PlanPacket, type ReportPacket } from './share'
import { KIND_LABEL } from './prompts'

/** Teacher assigned to a class+subject (first match). */
export async function assignedTeacher(classId: number, subjectId: number): Promise<Teacher | undefined> {
  const a = await db.assignments.where({ classId, subjectId }).first()
  return a ? db.teachers.get(a.teacherId) : undefined
}

/** Newest usable version of each document: approved first, else the latest draft. */
export async function currentDocs(topicId: number) {
  const docs = (await db.docs.where({ topicId }).toArray()).filter((d) => d.status !== 'archived')
  const best = new Map<string, (typeof docs)[number]>()
  for (const d of docs) {
    const k = `${d.kind}|${d.level ?? ''}`; const cur = best.get(k)
    if (!cur || (d.status === 'approved' && cur.status !== 'approved') || (d.status === cur.status && d.version > cur.version)) best.set(k, d)
  }
  const order = ['lesson_plan', 'worksheet', 'homework', 'test']
  return [...best.values()].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind))
}

/** Build the WhatsApp message (with link) that sends a topic's plan to a teacher, and record the send. */
export async function sendToTeacher(topic: Topic, teacher: Teacher, includeAll: boolean, base?: string) {
  const ctx = await topicContext(topic)
  const docs = (await currentDocs(topic.id!)).filter((d) => includeAll || d.kind === 'lesson_plan' || d.kind === 'homework')
  if (!docs.some((d) => d.kind === 'lesson_plan')) throw new Error('Generate the lesson plan for this topic first.')
  const token = newToken()
  const packet: PlanPacket = {
    v: 1, school: ctx.schoolName, teacher: teacher.name, token, topicId: topic.id!, cls: ctx.classLabel, subject: ctx.subject,
    lang: ctx.lang, chapter: topic.chapter, title: topic.title, date: topic.plannedDate, principal: await getSetting('principalWhatsapp'),
    docs: docs.map((d) => ({ kind: d.kind, level: d.level, content: d.content })),
  }
  await db.sends.add({ topicId: topic.id!, teacherId: teacher.id!, token, sentAt: now() })
  const list = docs.map((d) => KIND_LABEL[d.kind] + (d.level ? ` (${d.level})` : '')).join(', ')
  const text = `Assalam-o-Alaikum ${teacher.name},\n${ctx.schoolName}\n\n${ctx.classLabel} · ${ctx.subject}\nTopic: ${topic.title}\nDate: ${topic.plannedDate}\nIncluded: ${list}\n\nOpen, print or save as PDF, and send your report after class:\n${planLink(packet, base)}`
  return { url: waLink(teacher.whatsapp, text), packet }
}

/** Save a teacher's WhatsApp report into the diary. Only accepts reports for plans this computer sent. */
export async function importReport(r: ReportPacket): Promise<{ entryId: number; updated: boolean }> {
  const send = await db.sends.where({ token: r.token }).first()
  if (!send || send.topicId !== r.topicId) throw new Error('This report does not match any plan sent from this computer.')
  const fields: Partial<DiaryEntry> = { date: r.date, status: r.status, taught: r.taught, classwork: r.classwork, homework: r.homework, remarks: r.remarks, teacherId: send.teacherId, reportedAt: r.at }
  const existing = (await db.diary.where({ topicId: r.topicId }).toArray()).find((e) => e.status === 'planned' || e.reportedAt === r.at || (e.teacherId === send.teacherId && e.date === r.date))
  if (existing) { await db.diary.update(existing.id!, fields); return { entryId: existing.id!, updated: true } }
  return { entryId: await db.diary.add({ topicId: r.topicId, ...(fields as Omit<DiaryEntry, 'topicId'>) }), updated: false }
}

export interface ProgressRow { key: string; teacher: string; cls: string; subject: string; topics: number; sent: number; completed: number; partial: number; notTaught: number; lastReport: string; percent: number }

/** Syllabus progress per class + subject (+ assigned teacher). */
export async function progressRows(): Promise<ProgressRow[]> {
  const [topics, classes, subjects, teachers, assignments, sends, diary] = await Promise.all([
    db.topics.toArray(), db.classes.toArray(), db.subjects.toArray(), db.teachers.toArray(), db.assignments.toArray(), db.sends.toArray(), db.diary.toArray()])
  const keys = new Map<string, { classId: number; subjectId: number }>()
  for (const a of assignments) keys.set(`${a.classId}-${a.subjectId}`, a)
  for (const t of topics) keys.set(`${t.classId}-${t.subjectId}`, t)
  const rows: ProgressRow[] = []
  for (const [key, { classId, subjectId }] of keys) {
    const ts = topics.filter((t) => t.classId === classId && t.subjectId === subjectId); const ids = new Set(ts.map((t) => t.id))
    const latest = new Map<number, DiaryEntry>()
    for (const e of diary) if (ids.has(e.topicId) && e.status !== 'planned') { const c = latest.get(e.topicId); if (!c || e.date >= c.date) latest.set(e.topicId, e) }
    const st = [...latest.values()]
    const c = classes.find((x) => x.id === classId); const a = assignments.find((x) => x.classId === classId && x.subjectId === subjectId)
    const completed = st.filter((e) => e.status === 'completed').length
    rows.push({
      key, teacher: teachers.find((t) => t.id === a?.teacherId)?.name ?? '—', cls: c ? `${c.grade}${c.section ? ` - ${c.section}` : ''}` : '?',
      subject: subjects.find((s) => s.id === subjectId)?.name ?? '?', topics: ts.length, sent: new Set(sends.filter((s) => ids.has(s.topicId)).map((s) => s.topicId)).size,
      completed, partial: st.filter((e) => e.status === 'partial').length, notTaught: st.filter((e) => e.status === 'not_taught').length,
      lastReport: st.map((e) => e.reportedAt ?? '').sort().at(-1)?.slice(0, 10) ?? '', percent: ts.length ? Math.round((completed / ts.length) * 100) : 0,
    })
  }
  return rows.sort((a, b) => a.cls.localeCompare(b.cls, undefined, { numeric: true }) || a.subject.localeCompare(b.subject))
}
