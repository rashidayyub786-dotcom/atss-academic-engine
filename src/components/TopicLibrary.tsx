import { useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting, now } from '../lib/db'
import { libraryFor } from '../lib/library'
import { prepareTopic } from '../lib/generate'
import { loadReadyPack } from '../lib/packs'
import { Button, Card, Empty, Field, Input } from './ui'

const nextDay = (d: Date) => { let n = new Date(d.getTime() + 86400000); if (n.getUTCDay() === 0) n = new Date(n.getTime() + 86400000); return n }

/** Ready-made topics for the chosen class and subject. Tick, then add and prepare everything in one click. */
export default function TopicLibrary({ classId, subjectId, grade, subject }: { classId: number; subjectId: number; grade: string; subject: string }) {
  const lib = useMemo(() => libraryFor(grade, subject), [grade, subject])
  const added = useLiveQuery(() => db.topics.where({ classId }).filter((t) => t.subjectId === subjectId).toArray(), [classId, subjectId], [])
  const [picked, setPicked] = useState<Set<number>>(new Set())
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const chapters = useMemo(() => [...new Set(lib.map((t) => t.chapter))], [lib])
  const isAdded = (title: string) => added.some((t) => t.title === title)

  const toggle = (i: number) => setPicked((p) => { const n = new Set(p); if (n.has(i)) n.delete(i); else n.add(i); return n })
  const run = async (wantPrepare: boolean) => {
    let prepare = wantPrepare
    setMsg(''); const chosen = [...picked].sort((a, b) => a - b).map((i) => lib[i]).filter((t) => !isAdded(t.title))
    if (!chosen.length) return setMsg('Tick at least one topic that is not added yet.')
    if (prepare && !(await getSetting('apiKey'))) prepare = false // free mode: add topics now, generate on each topic page with Claude chat
    const freeMode = !(await getSetting('apiKey'))
    let d = new Date(date + 'T00:00:00Z'); let ready = 0
    for (const [n, t] of chosen.entries()) {
      const id = await db.topics.add({ classId, subjectId, chapter: t.chapter, title: t.title, plannedDate: d.toISOString().slice(0, 10), periods: 1, notes: t.example ? `Example to use: ${t.example}` : '', createdAt: now() })
      d = nextDay(d)
      if (await loadReadyPack((await db.topics.get(id))!)) { ready++; continue }
      if (prepare) {
        try { await prepareTopic((await db.topics.get(id))!, (step) => setBusy(`Topic ${n + 1} of ${chosen.length} (${t.title}): writing ${step}…`)) }
        catch (e) { setBusy(''); return setMsg((e as Error).message) }
      }
    }
    setBusy(''); setPicked(new Set())
    const readyNote = ready ? ` ${ready} came with ready-made lessons already loaded.` : ''
    setMsg(readyNote.trim() && ready === chosen.length ? `${chosen.length} topic(s) added with ready-made lesson plan, worksheet, homework, test and diary entry. Review and approve them.` : (prepare ? `${chosen.length} topic(s) added with lesson plan, worksheets, homework, test and diary entry ready for review.` : freeMode && wantPrepare ? `${chosen.length} topic(s) added. Open each topic and press "Generate full pack" to prepare it free with Claude chat.` : `${chosen.length} topic(s) added.`) + readyNote)
  }

  return (
    <Card title={`Ready-made topics: ${grade} · ${subject}`}>
      {lib.length === 0 ? <Empty>No ready-made topics for this subject yet. Type your own topics below.</Empty> : <>
        <p className="text-xs text-gray-500 mb-3">ATSS starter list written by Claude to guide teachers. It is not an official syllabus; add your own textbook topics below too.</p>
        <div className="max-h-96 overflow-y-auto border rounded p-3 mb-3">
          {chapters.map((ch) => (
            <div key={ch} className="mb-3">
              <h3 className="font-semibold text-sm text-brand">{ch}</h3>
              {lib.map((t, i) => t.chapter !== ch ? null : (
                <label key={i} className={`flex gap-2 items-start text-sm py-1 ${isAdded(t.title) ? 'text-gray-400' : ''}`}>
                  <input type="checkbox" className="mt-1" disabled={isAdded(t.title)} checked={picked.has(i)} onChange={() => toggle(i)} />
                  <span><span dir="auto">{t.title}</span>{isAdded(t.title) && ' (added)'}{t.example && <span className="block text-xs text-gray-500" dir="auto">e.g. {t.example}</span>}</span>
                </label>))}
            </div>))}
        </div>
        <div className="flex gap-2 flex-wrap items-end">
          <Field label="First teaching date"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
          <div className="mb-3 flex gap-2 flex-wrap">
            <Button disabled={!!busy} onClick={() => run(true)}>Add & prepare everything ({picked.size})</Button>
            <Button variant="ghost" disabled={!!busy} onClick={() => run(false)}>Add only</Button>
          </div>
        </div>
      </>}
      {busy && <p role="status" className="text-sm">{busy}</p>}
      {msg && <p role="status" className="text-sm text-green-800">{msg}</p>}
    </Card>
  )
}
