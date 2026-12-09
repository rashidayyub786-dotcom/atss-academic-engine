import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Topic } from '../lib/db'
import { assignedTeacher, sendToTeacher } from '../lib/teaching'
import { Button, Card, Field, Select } from './ui'

export default function SendPanel({ topic }: { topic: Topic }) {
  const teachers = useLiveQuery(() => db.teachers.orderBy('name').toArray(), [], [])
  const sends = useLiveQuery(() => db.sends.where({ topicId: topic.id! }).toArray(), [topic.id], [])
  const [teacherId, setTeacherId] = useState(0)
  const [all, setAll] = useState(true)
  const [msg, setMsg] = useState('')
  useEffect(() => { assignedTeacher(topic.classId, topic.subjectId).then((t) => t && setTeacherId(t.id!)) }, [topic.classId, topic.subjectId])

  if (!teachers.length) return <Card title="Send to teacher"><p className="text-sm">Add teachers and their WhatsApp numbers on the <Link className="text-brand underline" to="/teachers">Teachers</Link> page first.</p></Card>
  const tid = teacherId || teachers[0].id!
  const send = async () => {
    setMsg('')
    try { const { url } = await sendToTeacher(topic, teachers.find((t) => t.id === tid)!, all); window.open(url, '_blank'); setMsg('WhatsApp opened with the message. Press Send in WhatsApp.') }
    catch (e) { setMsg((e as Error).message) }
  }
  return (
    <Card title="Send to teacher on WhatsApp">
      <div className="flex gap-3 flex-wrap items-end">
        <Field label="Teacher"><Select value={tid} onChange={(e) => setTeacherId(+e.target.value)}>{teachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</Select></Field>
        <label className="text-sm mb-4 flex gap-2 items-center"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> Include worksheets and test</label>
        <div className="mb-3"><Button onClick={send}>Send on WhatsApp</Button></div>
      </div>
      <p className="text-xs text-gray-500">The teacher gets a link. She can read the plan on her phone, print it or save it as PDF, and send her report back after class.</p>
      {sends.length > 0 && <p className="text-xs text-gray-600 mt-2">Sent {sends.length} time(s), last on {new Date(sends.at(-1)!.sentAt).toLocaleString()}.</p>}
      {msg && <p role="status" className="text-sm text-green-800 mt-2">{msg}</p>}
    </Card>
  )
}
