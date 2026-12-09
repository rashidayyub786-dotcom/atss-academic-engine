import { useEffect, useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting, setSetting } from '../lib/db'
import { generateDoc } from '../lib/generate'
import { revisionPlan, type PlanDay } from '../lib/revision'
import ClassSubjectPicker, { useClassSubject } from '../components/ClassSubjectPicker'
import { Button, Card, Empty, Field, Input, Select, TextArea } from '../components/ui'

export default function BoardPrep() {
  const classes = useLiveQuery(() => db.classes.toArray(), [], [])
  const [classId, setClassId] = useState(0); const [subjectId, setSubjectId] = useState(0)
  useEffect(() => { if (!classId) { const g9 = classes.find((c) => c.grade === 'Grade 9'); if (g9) setClassId(g9.id!) } }, [classes, classId])
  const cs = useClassSubject(classId, subjectId)
  const topics = useLiveQuery(() => db.topics.where({ classId: cs.cId }).filter((t) => t.subjectId === cs.sId).sortBy('plannedDate'), [cs.cId, cs.sId], [])
  const [picked, setPicked] = useState<Set<number> | null>(null)
  const [length, setLength] = useState<30 | 15 | 7>(30)
  const [start, setStart] = useState(new Date().toISOString().slice(0, 10))
  const [plan, setPlan] = useState<PlanDay[]>([])
  const [notes, setNotes] = useState(''); const [saved, setSaved] = useState('')
  const [busy, setBusy] = useState(''); const [msg, setMsg] = useState('')
  useEffect(() => { getSetting(`boardNotes:${cs.sId}`).then(setNotes); setPicked(null); setPlan([]) }, [cs.sId, cs.cId])
  const sel = useMemo(() => picked ?? new Set(topics.map((t) => t.id!)), [picked, topics])
  const chosen = topics.filter((t) => sel.has(t.id!))

  const practice = async () => {
    setMsg('')
    if (!(await getSetting('apiKey'))) return setMsg('Free mode: open each topic (Topics page) and press "Board Practice (Gr 9–10)". It uses your Claude chat, no API key needed.')
    for (const [i, t] of chosen.entries()) {
      setBusy(`Claude is writing board practice ${i + 1} of ${chosen.length}: ${t.title}…`)
      try { await generateDoc(t, 'board_practice') } catch (e) { setBusy(''); return setMsg((e as Error).message) }
    }
    setBusy(''); setMsg('Board practice added to each topic (open the topic to review and print).')
  }

  return (
    <>
      <Card title="Board Prep: BISE Abbottabad (Grades 9–10)"><ClassSubjectPicker cs={cs} setClassId={setClassId} setSubjectId={setSubjectId} /></Card>
      <Card title="Verified board pattern for this subject (optional)">
        <p className="text-xs text-gray-600 mb-2">Paste only what you have checked from the official BISE Abbottabad scheme/paper pattern. Claude will follow it. If empty, Claude uses a general SSC format and never states chapter weightage.</p>
        <TextArea rows={3} value={notes} onChange={(e) => { setNotes(e.target.value); setSaved('') }} placeholder="e.g. Objective 12 marks (12 MCQs), Subjective: Section B 8 short of 2 marks..." />
        <Button variant="ghost" className="mt-2" onClick={async () => { await setSetting(`boardNotes:${cs.sId}`, notes.trim()); setSaved('Saved.') }}>Save pattern</Button> <span className="text-sm text-green-700">{saved}</span>
      </Card>
      <Card title="Topics to revise">
        {topics.length === 0 ? <Empty>No topics for this class and subject yet. Add them on the Topics page.</Empty> : <div className="flex flex-wrap gap-x-4 gap-y-1">{topics.map((t) => (
          <label key={t.id} className="text-sm flex gap-1"><input type="checkbox" checked={sel.has(t.id!)} onChange={() => { const n = new Set(sel); if (n.has(t.id!)) n.delete(t.id!); else n.add(t.id!); setPicked(n) }} /><span dir="auto">{t.title}</span></label>))}</div>}
        <div className="flex gap-2 flex-wrap mt-4">
          <Button variant="ghost" disabled={!!busy || !chosen.length} onClick={practice}>Claude: board-style model questions for ticked topics</Button>
        </div>
        {busy && <p role="status" className="text-sm mt-2">{busy}</p>}{msg && <p role="status" className="text-sm mt-2 text-green-800">{msg}</p>}
      </Card>
      <Card title="Revision timetable (spaced repetition)">
        <div className="flex gap-3 flex-wrap items-end">
          <Field label="Length"><Select value={length} onChange={(e) => setLength(+e.target.value as 30 | 15 | 7)}><option value={30}>30 days</option><option value={15}>15 days</option><option value={7}>7 days</option></Select></Field>
          <Field label="Start date"><Input type="date" value={start} onChange={(e) => setStart(e.target.value)} /></Field>
          <div className="mb-3 flex gap-2"><Button disabled={!chosen.length} onClick={() => setPlan(revisionPlan(chosen.map((t) => t.title), length, start))}>Make timetable</Button>
            {plan.length > 0 && <Button variant="ghost" onClick={() => window.print()}>Print</Button>}</div>
        </div>
        {plan.length > 0 && (
          <div className="print-area">
            <h3 className="font-bold mb-2">{cs.label(cs.cId)} · {cs.subject?.name} · {length}-day revision plan</h3>
            <table className="doc-content text-sm"><thead><tr><th>Day</th><th>Date</th><th>Learn / first revision</th><th>Quick revision (recall, no notes)</th></tr></thead>
              <tbody>{plan.map((d, i) => (
                <tr key={d.date} className={d.mock ? 'bg-red-50' : ''}><td className="whitespace-nowrap">{i + 1}</td><td className="whitespace-nowrap">{d.date}</td>
                  <td dir="auto">{d.mock ? <b>Mock test: timed paper on everything so far, then error analysis</b> : d.learn.join(', ') || '—'}</td>
                  <td dir="auto">{d.mock ? '' : d.revise.join(', ') || '—'}</td></tr>))}</tbody></table>
            <p className="text-xs text-gray-500 mt-2">Method: active recall, spaced repetition (after 1, 3, 7, 14 days), mixed practice and timed mock tests. Planning aid only; it does not predict or guarantee marks.</p>
          </div>)}
      </Card>
    </>
  )
}
