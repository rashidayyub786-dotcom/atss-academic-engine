import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type GeneratedDoc } from '../lib/db'
import { ensureDiaryEntry, FULL_PACK, generateDoc } from '../lib/generate'
import { KIND_LABEL } from '../lib/prompts'
import { Badge, Button, Card, Empty } from '../components/ui'
import SendPanel from '../components/SendPanel'
import ChatBridge from '../components/ChatBridge'
import { loadReadyPack, readyPackFor } from '../lib/packs'
import { buildChatPrompt, saveChatAnswer, type Job } from '../lib/manual'
import { getSetting } from '../lib/db'

const JOBS = [...FULL_PACK, { kind: 'project' as const, label: 'Project Pack' }, { kind: 'video_script' as const, label: 'Video Lesson Script' }, { kind: 'board_practice' as const, label: 'Board Practice (Gr 9–10)' }]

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
  const [chatJobs, setChatJobs] = useState<Job[] | null>(null)
  const ready = useLiveQuery(async () => (topic && docs.length === 0 ? !!(await readyPackFor(topic)) : false), [topic, docs.length], false)

  if (!topic) return <Empty>Loading…</Empty>

  const run = async (jobs: typeof JOBS) => {
    setError('')
    if (!(await getSetting('apiKey'))) { setChatJobs(jobs); return } // free mode via Claude chat
    for (const j of jobs) {
      setBusy(`Claude is writing: ${j.label}…`)
      try { await generateDoc(topic, j.kind, j.level) } catch (e) { setError((e as Error).message); setBusy(''); return }
    }
    if (jobs.some((j) => j.kind === 'lesson_plan')) await ensureDiaryEntry(topic)
    setBusy('')
  }
  const addDiary = async () => nav(`/diary?focus=${await ensureDiaryEntry(topic)}&week=${topic.plannedDate}`)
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
      <Card title={topic.title} actions={<><Button variant="ghost" onClick={addDiary}>Open diary entry</Button><Button variant="danger" onClick={del}>Delete topic</Button></>}>
        <p className="text-sm text-gray-700">{cls?.grade}{cls?.section && ` - ${cls.section}`} · {sub?.name} · {topic.chapter || 'No chapter'} · {topic.plannedDate} · {topic.periods} period(s)</p>
        {topic.notes && <p className="text-sm text-gray-500 mt-1">Notes: {topic.notes}</p>}
      </Card>

      {ready && <Card title="Ready-made lessons available">
        <p className="text-sm mb-2">Claude has already written this topic's lesson plan, worksheet, homework and test. Load them, then review and approve.</p>
        <Button onClick={async () => { await loadReadyPack(topic) }}>Load ready-made lessons</Button>
      </Card>}
      <details className="mb-4"><summary className="cursor-pointer text-sm text-gray-600 px-1 py-2">Optional: write extra or new material yourself (not needed for ready lessons)</summary>
      <Card title="Write with Claude chat (optional)">
        {!hasPlan && <p className="text-sm text-amber-800 mb-3">Tip: generate and approve the lesson plan first, so worksheets and tests follow it.</p>}
        <div className="flex gap-2 flex-wrap">
          <Button disabled={!!busy} onClick={() => run(FULL_PACK)}>Generate full pack</Button>
          {JOBS.map((j) => <Button key={j.label} variant="ghost" disabled={!!busy} onClick={() => run([j])}>{j.label}</Button>)}
        </div>
        {busy && <p role="status" className="mt-3 text-sm">{busy} This can take up to a minute.</p>}
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      </Card>

      {chatJobs && <ChatBridge key={chatJobs.map((j) => j.label).join()} title={`Prepare ${chatJobs.length > 1 ? "everything" : chatJobs[0].label} with Claude`}
        makePrompt={() => buildChatPrompt(topic, chatJobs)} onClose={() => setChatJobs(null)}
        onSave={async (answer) => { const saved = await saveChatAnswer(topic, answer, chatJobs); if (chatJobs.some((j) => j.kind === 'lesson_plan')) await ensureDiaryEntry(topic); return `Saved as drafts: ${saved.join(', ')}. Review them below.` }} />}
      </details>

      <SendPanel topic={topic} />

      <Card title="Documents">
        {docs.length === 0 ? <Empty>Nothing generated yet.</Empty> : (
          <ul className="divide-y">{docs.map((d) => (
            <li key={d.id} className="py-2 flex items-center gap-3 flex-wrap">
              <Link to={`/docs/${d.id}`} className="text-brand underline font-medium">{KIND_LABEL[d.kind]}{d.level && ` (${d.level})`} v{d.version}</Link>
              <Badge tone={statusTone(d.status)}>{d.status}</Badge>
              <Badge>{d.source.replace('_', ' ')}</Badge>
              <span className="text-xs text-gray-500">{new Date(d.createdAt).toLocaleString()}</span>
              <Link to={`/print/doc/${d.id}`} className="text-sm underline ms-auto">Print</Link>
            </li>))}
          </ul>)}
      </Card>
    </>
  )
}
