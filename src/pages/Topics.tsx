import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, now } from '../lib/db'
import { subjectFits } from '../lib/defaults'
import TopicLibrary from '../components/TopicLibrary'
import BatchPrepare from '../components/BatchPrepare'
import { Badge, Button, Card, Empty, Field, Input, Select, TextArea } from '../components/ui'

const today = () => new Date().toISOString().slice(0, 10)

export default function Topics() {
  const classes = useLiveQuery(() => db.classes.toArray(), [], [])
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], [])
  const topics = useLiveQuery(() => db.topics.orderBy('plannedDate').toArray(), [], [])
  const docs = useLiveQuery(() => db.docs.toArray(), [], [])
  const [classId, setClassId] = useState(0)
  const [subjectId, setSubjectId] = useState(0)
  const [chapter, setChapter] = useState('')
  const [titles, setTitles] = useState('')
  const [date, setDate] = useState(today())
  const [periods, setPeriods] = useState(1)
  const [notes, setNotes] = useState('')
  const [fClass, setFClass] = useState(0)
  const [fSubject, setFSubject] = useState(0)

  if (!classes.length || !subjects.length)
    return <Card title="Topics"><Empty>First add classes and subjects in <Link className="text-brand underline" to="/setup">School Setup</Link>.</Empty></Card>

  const cId = classId || classes[0].id!
  const grade = classes.find((c) => c.id === cId)?.grade
  const fitting = subjects.filter((s) => subjectFits(s, grade))
  const sId = fitting.some((s) => s.id === subjectId) ? subjectId : fitting[0]?.id ?? subjects[0].id!
  const add = async () => {
    const list = titles.split('\n').map((t) => t.trim()).filter(Boolean)
    if (!list.length) return
    let d = new Date(date)
    for (const title of list) {
      await db.topics.add({ classId: cId, subjectId: sId, chapter: chapter.trim(), title, plannedDate: d.toISOString().slice(0, 10), periods, notes: notes.trim(), createdAt: now() })
      d = new Date(d.getTime() + 86400000); if (d.getDay() === 0) d = new Date(d.getTime() + 86400000) // skip Sunday
    }
    setTitles(''); setNotes('')
  }
  const label = (id: number) => { const c = classes.find((x) => x.id === id); return c ? `${c.grade}${c.section ? ` - ${c.section}` : ''}` : '?' }
  const shown = topics.filter((t) => (!fClass || t.classId === fClass) && (!fSubject || t.subjectId === fSubject))

  return (
    <>
      <Card title="Choose class and subject">
        <div className="grid md:grid-cols-2 gap-x-4">
          <Field label="Class"><Select value={cId} onChange={(e) => setClassId(+e.target.value)}>{classes.map((c) => <option key={c.id} value={c.id}>{label(c.id!)}</option>)}</Select></Field>
          <Field label="Subject"><Select value={sId} onChange={(e) => setSubjectId(+e.target.value)}>{fitting.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select></Field>
        </div>
      </Card>
      <TopicLibrary key={`${cId}-${sId}`} classId={cId} subjectId={sId} grade={grade ?? ''} subject={subjects.find((s) => s.id === sId)?.name ?? ''} />
      <details className="mb-4"><summary className="cursor-pointer text-sm text-gray-600 px-1 py-2">Optional: prepare your own topics with Claude chat</summary>
      <BatchPrepare classId={cId} subjectId={sId} subject={subjects.find((s) => s.id === sId)?.name ?? ''} />
      </details>
      <Card title="Add your own topics">
        <div className="grid md:grid-cols-3 gap-x-4">
          <Field label="Chapter / Unit"><Input value={chapter} onChange={(e) => setChapter(e.target.value)} placeholder="e.g. Unit 3: Fractions" /></Field>
          <Field label="First teaching date"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
          <Field label="Periods per topic"><Input type="number" min={1} max={10} value={periods} onChange={(e) => setPeriods(Math.max(1, +e.target.value))} /></Field>
          <Field label="Notes for Claude (optional)"><Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. textbook page 42, use local examples" /></Field>
        </div>
        <Field label="Topic titles (one per line; each gets the next school day)">
          <TextArea rows={4} value={titles} onChange={(e) => setTitles(e.target.value)} placeholder={'Adding fractions\nSubtracting fractions'} />
        </Field>
        <Button onClick={add}>Add topics</Button>
      </Card>

      <Card title="All topics" actions={<>
        <Select aria-label="Filter class" value={fClass} onChange={(e) => setFClass(+e.target.value)}><option value={0}>All classes</option>{classes.map((c) => <option key={c.id} value={c.id}>{label(c.id!)}</option>)}</Select>
        <Select aria-label="Filter subject" value={fSubject} onChange={(e) => setFSubject(+e.target.value)}><option value={0}>All subjects</option>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select>
      </>}>
        {shown.length === 0 ? <Empty>No topics yet.</Empty> : (
          <table className="w-full text-sm">
            <thead><tr className="text-left border-b"><th className="py-2">Date</th><th>Class</th><th>Subject</th><th>Topic</th><th>Approved</th></tr></thead>
            <tbody>{shown.map((t) => {
              const n = docs.filter((d) => d.topicId === t.id && d.status === 'approved').length
              return (
                <tr key={t.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{t.plannedDate}</td><td>{label(t.classId)}</td><td>{subjects.find((s) => s.id === t.subjectId)?.name}</td>
                  <td><Link className="text-brand underline" to={`/topics/${t.id}`}>{t.title}</Link>{t.chapter && <span className="text-gray-500"> · {t.chapter}</span>}</td>
                  <td>{n ? <Badge tone="green">{n} approved</Badge> : <Badge>none</Badge>}</td>
                </tr>)
            })}</tbody>
          </table>)}
      </Card>
    </>
  )
}
