import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { decodePacket, type ReportPacket } from '../lib/share'
import { importReport } from '../lib/teaching'
import { Button, Card } from '../components/ui'
import { STATUS_LABEL } from './Diary'

export default function ReportImport() {
  const { data = '' } = useParams()
  const r = useMemo(() => decodePacket<ReportPacket>(data), [data])
  const [done, setDone] = useState('')
  const [err, setErr] = useState('')
  if (!r) return <Card title="Teacher report"><p className="text-sm text-red-700">This report link is incomplete or damaged.</p></Card>
  const save = async () => { setErr(''); try { const { updated } = await importReport(r); setDone(updated ? 'Diary updated.' : 'Saved to diary.') } catch (e) { setErr((e as Error).message) } }
  return (
    <Card title={`Lesson report from ${r.teacher}`}>
      <dl className="text-sm grid grid-cols-[9rem_1fr] gap-y-1 mb-4">
        <dt className="font-medium">Date</dt><dd>{r.date}</dd>
        <dt className="font-medium">Status</dt><dd>{STATUS_LABEL[r.status]}</dd>
        <dt className="font-medium">Taught</dt><dd dir="auto">{r.taught || '-'}</dd>
        <dt className="font-medium">Classwork</dt><dd dir="auto">{r.classwork || '-'}</dd>
        <dt className="font-medium">Homework</dt><dd dir="auto">{r.homework || '-'}</dd>
        <dt className="font-medium">Remarks</dt><dd dir="auto">{r.remarks || '-'}</dd>
      </dl>
      {done ? <p role="status" className="text-green-800 text-sm">{done} <Link className="underline" to="/">See dashboard</Link> · <Link className="underline" to={`/diary?week=${r.date}`}>Open diary</Link></p>
        : <Button onClick={save}>Save to diary</Button>}
      {err && <p role="alert" className="text-sm text-red-700 mt-2">{err}</p>}
    </Card>
  )
}
