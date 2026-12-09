import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, now, type QType } from '../lib/db'
import { buildVersions, DEFAULT_MARKS, QTYPE_LABEL } from '../lib/assessment'
import ClassSubjectPicker, { useClassSubject } from '../components/ClassSubjectPicker'
import { Button, Card, Empty, Field, Input, Select } from '../components/ui'

const EXAMS: [string, number, Partial<Record<QType, number>>][] = [
  ['Class Test', 30, { mcq: 5, fill: 3, true_false: 2, short: 3 }],
  ['Monthly Test', 45, { mcq: 8, fill: 4, true_false: 3, short: 4, long: 1 }],
  ['Mid-Term Exam', 120, { mcq: 15, fill: 5, true_false: 5, short: 8, long: 3 }],
  ['Final-Term Exam', 150, { mcq: 20, fill: 5, true_false: 5, short: 10, long: 4 }],
]
const TYPES: QType[] = ['mcq', 'fill', 'true_false', 'short', 'long']

export default function Papers() {
  const [classId, setClassId] = useState(0); const [subjectId, setSubjectId] = useState(0)
  const cs = useClassSubject(classId, subjectId)
  const topics = useLiveQuery(() => db.topics.where({ classId: cs.cId }).filter((t) => t.subjectId === cs.sId).toArray(), [cs.cId, cs.sId], [])
  const questions = useLiveQuery(() => db.questions.where({ classId: cs.cId, subjectId: cs.sId }).toArray(), [cs.cId, cs.sId], [])
  const papers = useLiveQuery(() => db.papers.orderBy('createdAt').reverse().toArray(), [], [])
  const [exam, setExam] = useState(1)
  const [counts, setCounts] = useState(EXAMS[1][2]); const [marks, setMarks] = useState<Partial<Record<QType, number>>>(DEFAULT_MARKS)
  const [duration, setDuration] = useState(EXAMS[1][1]); const [versions, setVersions] = useState(2)
  const [picked, setPicked] = useState<Set<number>>(new Set()); const [useDrafts, setUseDrafts] = useState(false)
  const [instructions, setInstructions] = useState('Attempt all questions. Write neatly. Mobile phones are not allowed.')
  const [msg, setMsg] = useState('')
  const chapters = useMemo(() => [...new Set(topics.map((t) => t.chapter || 'Other'))], [topics])
  const total = TYPES.reduce((s, t) => s + (counts[t] ?? 0) * (marks[t] ?? 0), 0)
  const pool = questions.filter((q) => picked.has(q.topicId))
  const avail = (t: QType) => pool.filter((q) => q.type === t && (useDrafts || q.status === 'approved')).length

  const chooseExam = (i: number) => { setExam(i); setDuration(EXAMS[i][1]); setCounts(EXAMS[i][2]) }
  const toggleChapter = (ch: string) => { const ids = topics.filter((t) => (t.chapter || 'Other') === ch).map((t) => t.id!); const on = ids.every((id) => picked.has(id)); const n = new Set(picked); ids.forEach((id) => (on ? n.delete(id) : n.add(id))); setPicked(n) }
  const build = async () => {
    setMsg('')
    if (!picked.size) return setMsg('Tick the chapters/topics this paper covers.')
    const { versions: vs, shortfall } = buildVersions(pool, { counts, marks, versions, useDrafts, seed: Date.now() })
    if (shortfall.length) return setMsg(`Not enough questions in the bank. ${shortfall.join('; ')}. Add questions in the Question Bank or lower the numbers.`)
    const title = `${EXAMS[exam][0]}: ${cs.label(cs.cId)} ${cs.subject?.name ?? ''}`
    const id = await db.papers.add({ classId: cs.cId, subjectId: cs.sId, title, examType: EXAMS[exam][0], durationMin: duration, instructions, topicIds: [...picked], marks, versions: vs, createdAt: now() })
    await db.transaction('rw', db.questions, async () => { for (const qid of vs[0].questionIds) await db.questions.where('id').equals(qid).modify((q) => { q.usedCount++ }) })
    setMsg(`Paper created (id ${id}). Open it below to print.`)
  }

  return (
    <>
      <Card title="Make an exam paper"><ClassSubjectPicker cs={cs} setClassId={setClassId} setSubjectId={setSubjectId} /></Card>
      <Card title="1. Chapters and topics covered">
        {topics.length === 0 ? <Empty>No topics yet for this class and subject.</Empty> : chapters.map((ch) => (
          <div key={ch} className="mb-2">
            <label className="font-semibold text-sm text-brand flex gap-2"><input type="checkbox" checked={topics.filter((t) => (t.chapter || 'Other') === ch).every((t) => picked.has(t.id!))} onChange={() => toggleChapter(ch)} /><span dir="auto">{ch}</span></label>
            <div className="ps-6 flex flex-wrap gap-x-4">{topics.filter((t) => (t.chapter || 'Other') === ch).map((t) => (
              <label key={t.id} className="text-sm flex gap-1"><input type="checkbox" checked={picked.has(t.id!)} onChange={() => { const n = new Set(picked); if (n.has(t.id!)) n.delete(t.id!); else n.add(t.id!); setPicked(n) }} />
                <span dir="auto">{t.title}</span> <span className="text-gray-500">({questions.filter((q) => q.topicId === t.id).length} q)</span></label>))}</div>
          </div>))}
      </Card>
      <Card title="2. Paper pattern">
        <div className="grid md:grid-cols-4 gap-x-3">
          <Field label="Exam type"><Select value={exam} onChange={(e) => chooseExam(+e.target.value)}>{EXAMS.map(([n], i) => <option key={n} value={i}>{n}</option>)}</Select></Field>
          <Field label="Time (minutes)"><Input type="number" value={duration} onChange={(e) => setDuration(+e.target.value)} /></Field>
          <Field label="Versions"><Select value={versions} onChange={(e) => setVersions(+e.target.value)}>{[1, 2, 3, 4].map((v) => <option key={v} value={v}>{['A', 'A, B', 'A, B, C', 'A, B, C, D'][v - 1]}</option>)}</Select></Field>
          <label className="text-sm flex gap-2 items-center mt-5"><input type="checkbox" checked={useDrafts} onChange={(e) => setUseDrafts(e.target.checked)} /> Also use unapproved questions</label>
        </div>
        <table className="text-sm w-full mb-3"><thead><tr className="text-left border-b"><th>Section</th><th>How many</th><th>Marks each</th><th>Available in bank</th></tr></thead>
          <tbody>{TYPES.map((t) => (
            <tr key={t} className="border-b"><td className="py-1">{QTYPE_LABEL[t]}</td>
              <td><Input type="number" min={0} className="w-20" value={counts[t] ?? 0} onChange={(e) => setCounts({ ...counts, [t]: Math.max(0, +e.target.value) })} /></td>
              <td><Input type="number" min={1} className="w-20" value={marks[t] ?? 1} onChange={(e) => setMarks({ ...marks, [t]: Math.max(1, +e.target.value) })} /></td>
              <td className={avail(t) < (counts[t] ?? 0) ? 'text-red-700' : 'text-green-700'}>{avail(t)}</td></tr>))}</tbody></table>
        <Field label="Instructions"><Input value={instructions} onChange={(e) => setInstructions(e.target.value)} /></Field>
        <div className="flex gap-3 items-center"><Button onClick={build}>Create paper ({total} marks)</Button>
          <Link to="/questions" className="text-sm text-brand underline">Need more questions? Open the Question Bank</Link></div>
        {msg && <p role="status" className="text-sm mt-2">{msg}</p>}
      </Card>
      <Card title="Papers made">
        {papers.length === 0 ? <Empty>No papers yet.</Empty> : <ul className="divide-y">{papers.map((p) => (
          <li key={p.id} className="py-2 flex gap-3 flex-wrap items-center text-sm">
            <span className="font-medium">{p.title}</span><span className="text-gray-500">{new Date(p.createdAt).toLocaleDateString()}</span>
            {p.versions.map((v) => <Link key={v.label} className="text-brand underline" to={`/print/paper/${p.id}?v=${v.label}`}>Version {v.label}</Link>)}
            <Link className="underline" to={`/print/paper/${p.id}?v=A&key=1`}>Answer keys</Link>
            <button className="text-red-700 underline ms-auto" onClick={() => confirm('Delete this paper?') && db.papers.delete(p.id!)}>Delete</button>
          </li>))}</ul>}
      </Card>
    </>
  )
}
