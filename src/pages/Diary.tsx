import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type DiaryEntry, type DiaryStatus } from '../lib/db'
import { Badge, Button, Card, Empty, Field, Input, Select, TextArea } from '../components/ui'

const iso = (d: Date) => d.toISOString().slice(0, 10)
export function weekRange(date: string): [string, string] {
  const d = new Date(date + 'T00:00:00Z'); const day = (d.getUTCDay() + 6) % 7 // Monday = 0
  const mon = new Date(d.getTime() - day * 86400000)
  return [iso(mon), iso(new Date(mon.getTime() + 5 * 86400000))]
}
export function nextSchoolDay(date: string): string {
  let d = new Date(new Date(date + 'T00:00:00Z').getTime() + 86400000)
  if (d.getUTCDay() === 0) d = new Date(d.getTime() + 86400000)
  return iso(d)
}
export const STATUS_LABEL: Record<DiaryStatus, string> = { planned: 'Planned (confirm after class)', completed: 'Completed', partial: 'Partly done', not_taught: 'Not taught' }

export default function Diary() {
  const [params] = useSearchParams()
  const nav = useNavigate()
  const [anchor, setAnchor] = useState(params.get('week') || iso(new Date()))
  const [from, to] = useMemo(() => weekRange(anchor), [anchor])
  const entries = useLiveQuery(() => db.diary.where('date').between(from, to, true, true).sortBy('date'), [from, to], [])
  const topics = useLiveQuery(() => db.topics.toArray(), [], [])
  const classes = useLiveQuery(() => db.classes.toArray(), [], [])
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], [])
  const focus = Number(params.get('focus'))

  const info = (e: DiaryEntry) => {
    const t = topics.find((x) => x.id === e.topicId); const c = classes.find((x) => x.id === t?.classId); const s = subjects.find((x) => x.id === t?.subjectId)
    return { t, label: `${c?.grade ?? ''}${c?.section ? ` - ${c.section}` : ''} · ${s?.name ?? ''}` }
  }
  const update = (id: number, patch: Partial<DiaryEntry>) => db.diary.update(id, patch)
  const reschedule = async (e: DiaryEntry) => {
    const next = nextSchoolDay(e.date)
    await db.topics.update(e.topicId, { plannedDate: next })
    await db.diary.add({ topicId: e.topicId, date: next, status: 'completed', taught: `Continuation: ${info(e).t?.title ?? ''}`, classwork: '', homework: '', remarks: `Rescheduled from ${e.date}` })
  }

  return (
    <>
      <Card title={`Teacher Diary: week ${from} to ${to}`} actions={<>
        <Input type="date" aria-label="Week of" value={anchor} onChange={(e) => setAnchor(e.target.value)} />
        <Button variant="ghost" onClick={() => nav(`/print/diary?from=${from}&to=${to}`)}>Print week</Button>
      </>}>
        <p className="text-sm text-gray-600">Add a diary entry from any topic page. Confirm what was actually taught. If a lesson is unfinished, reschedule it to the next school day.</p>
      </Card>
      {entries.length === 0 ? <Card><Empty>No diary entries this week. Open a topic and press "Add to diary".</Empty></Card> : entries.map((e) => {
        const { t, label } = info(e)
        return (
          <Card key={e.id} title={`${e.date} · ${label}`} actions={<Badge tone={e.status === 'completed' ? 'green' : e.status === 'planned' ? 'gray' : e.status === 'partial' ? 'amber' : 'red'}>{STATUS_LABEL[e.status]}</Badge>}>
            <div className={focus === e.id ? 'ring-2 ring-brand rounded p-2' : ''}>
              <p className="text-sm mb-2">Topic: {t ? <Link className="text-brand underline" to={`/topics/${t.id}`}>{t.title}</Link> : '(deleted)'}</p>
              <div className="grid md:grid-cols-2 gap-x-4">
                <Field label="Date"><Input type="date" value={e.date} onChange={(ev) => update(e.id!, { date: ev.target.value })} /></Field>
                <Field label="Status"><Select value={e.status} onChange={(ev) => update(e.id!, { status: ev.target.value as DiaryStatus })}>
                  {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                <Field label="What was taught"><TextArea rows={3} value={e.taught} onChange={(ev) => update(e.id!, { taught: ev.target.value })} /></Field>
                <Field label="Classwork"><TextArea rows={3} value={e.classwork} onChange={(ev) => update(e.id!, { classwork: ev.target.value })} /></Field>
                <Field label="Homework"><TextArea rows={3} value={e.homework} onChange={(ev) => update(e.id!, { homework: ev.target.value })} /></Field>
                <Field label="Remarks / difficulties"><TextArea rows={3} value={e.remarks} onChange={(ev) => update(e.id!, { remarks: ev.target.value })} /></Field>
              </div>
              <div className="flex gap-2">
                {(e.status === 'partial' || e.status === 'not_taught') && <Button onClick={() => reschedule(e)}>Reschedule to {nextSchoolDay(e.date)}</Button>}
                <Button variant="danger" onClick={() => confirm('Delete this diary entry?') && db.diary.delete(e.id!)}>Delete</Button>
              </div>
            </div>
          </Card>)
      })}
    </>
  )
}
