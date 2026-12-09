import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type DocKind, type GeneratedDoc, type Level } from '../lib/db'
import { extractSection, generateDoc } from '../lib/generate'
import { KIND_LABEL } from '../lib/prompts'
import { Badge, Button, Card, Empty } from '../components/ui'

const JOBS: { kind: DocKind; level?: Level; label: string }[] = [
  { kind: 'lesson_plan', label: 'Lesson Plan' },
  { kind: 'worksheet', level: 'foundation', label: 'Worksheet (Foundation)' },
  { kind: 'worksheet', level: 'standard', label: 'Worksheet (Standard)' },
  { kind: 'worksheet', level: 'challenge', label: 'Worksheet (Challenge)' },
  { kind: 'homework', label: 'Homework' },
  { kind: 'test', label: 'Topic Test' },
]

export const statusTone = (s: GeneratedDoc['status']) => (s === 'approved' ? 'green' : s === 'draft' ? 'amber' : 'gray')

export default function TopicView() {
  const id = Number(useParams().id)
  const nav = useNavigate()
  const topic = useLiveQuery(() => db.topics.get(id), [id])
  const cls = useLiveQuery(() => (topic ? db.classes.get(topic.classId) : undefined), [topic])
  const sub = useLiveQuery(() => (topic ? db.subjects.get(topic.subjectId) : undefined), [topic])
  const docs = useLiveQuery(() => db.docs.where({ topicId: id }).reverse().sortBy('createdAt'), [id], [])
  const [busy, setBusy] = useState<string>('')
  const [error, setError] = useState('')

  if (!topic) return <Empty>Loading…</Empty>

  const run = async (jobs: typeof JOBS) => {
    setError('')
    for (const j of jobs) {
      setBusy(`Claude is writing: ${j.label}…`)
      try { await generateDoc(topic, j.kind, j.level) } catch (e) { setError((e as Error).message); break }
    }
    setBusy('')
  }
  const addDiary = async () => {
    const plan = docs.find((d) => d.kind === 'lesson_plan' && d.status === 'approved')
    const hw = docs.find((d) => d.kind === 'homework' && d.status === 'approved')
    const entryId = await db.diary.add({
      topicId: id, date: topic.plannedDate, status: 'completed',
      taught: plan ? extractSection(plan.content, /learning outcomes/i) : topic.title,
      classwork: plan ? extractSection(plan.content, /classwork/i) : '',
      homework: plan ? extractSection(plan.content, /^#+\s*\d*\.?\s*homework/i) : hw ? 'See approved homework sheet' : '',
      remarks: '',
    })
    nav(`/diary?focus=${entryId}`)
  }
  const del = async () => {
    if (!confirm('Delete this topic and all its documents and diary entries?')) return
    await db.transaction('rw', db.topics, db.docs, db.diary, async () => {
      await db.docs.where({ topicId: id }).delete(); await db.diary.where({ topicId: id }).delete(); await db.topics.delete(id)
    })
    nav('/topics')
  }
  const hasPlan = docs.some((d) => d.kind === 'lesson_plan' && d.status === 'approved')

  return (
    <>
      <Link to="/topics" className="text-sm text-brand underline">← All topics</Link>
      <Card title={topic.title} actions={<><Button variant="ghost" onClick={addDiary}>Add to diary</Button><Button variant="danger" onClick={del}>Delete topic</Button></>}>
        <p className="text-sm text-gray-700">{cls?.grade}{cls?.section && ` - ${cls.section}`} · {sub?.name} · {topic.chapter || 'No chapter'} · {topic.plannedDate} · {topic.periods} period(s)</p>
        {topic.notes && <p className="text-sm text-gray-500 mt-1">Notes: {topic.notes}</p>}
      </Card>

      <Card title="Generate with Claude">
        {!hasPlan && <p className="text-sm text-amber-800 mb-3">Tip: generate and approve the lesson plan first, so worksheets and tests follow it.</p>}
        <div className="flex gap-2 flex-wrap">
          <Button disabled={!!busy} onClick={() => run(JOBS)}>Generate full pack</Button>
          {JOBS.map((j) => <Button key={j.label} variant="ghost" disabled={!!busy} onClick={() => run([j])}>{j.label}</Button>)}
        </div>
        {busy && <p role="status" className="mt-3 text-sm">{busy} This can take up to a minute.</p>}
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      </Card>

      <Card title="Documents">
        {docs.length === 0 ? <Empty>Nothing generated yet.</Empty> : (
          <ul className="divide-y">{docs.map((d) => (
            <li key={d.id} className="py-2 flex items-center gap-3 flex-wrap">
              <Link to={`/docs/${d.id}`} className="text-brand underline font-medium">{KIND_LABEL[d.kind]}{d.level && ` (${d.level})`} v{d.version}</Link>
              <Badge tone={statusTone(d.status)}>{d.status}</Badge>
              <Badge>{d.source.replace('_', ' ')}</Badge>
              <span className="text-xs text-gray-500">{new Date(d.createdAt).toLocaleString()}</span>
            </li>))}
          </ul>)}
      </Card>
    </>
  )
}
