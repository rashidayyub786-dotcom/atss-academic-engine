import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Award, Bot, Rocket } from 'lucide-react'
import { db, getSetting, now } from '../lib/db'
import { generateDoc, ensureDiaryEntry } from '../lib/generate'
import { AI_PATHWAY, DIGITAL_COURSES, type Course } from '../data/academy'
import { Badge, Button, Card, Field, Input, Select } from '../components/ui'

const SUBJECT = 'AI & Digital Skills'

export async function ensureAcademySubject(): Promise<number> {
  const s = await db.subjects.filter((x) => x.name === SUBJECT).first()
  return s?.id ?? db.subjects.add({ name: SUBJECT, lang: 'en' })
}

function CoursePanel({ course }: { course: Course }) {
  const classes = useLiveQuery(() => db.classes.filter((c) => course.grades.includes(c.grade)).toArray(), [course.id], [])
  const [classId, setClassId] = useState(0)
  const [picked, setPicked] = useState<Set<number>>(new Set(course.modules.map((_, i) => i)))
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [busy, setBusy] = useState(''); const [msg, setMsg] = useState('')
  const cId = classId || classes[0]?.id || 0

  const run = async (wantPrepare: boolean) => {
    let prepare = wantPrepare
    setMsg('')
    if (!cId) return setMsg('This course is for ' + course.grades[0] + ' and above. Add that class in School Setup.')
    if (prepare && !(await getSetting('apiKey'))) prepare = false // free mode: add topics now, generate on each topic page with Claude chat
    const freeMode = !(await getSetting('apiKey'))
    const subjectId = await ensureAcademySubject()
    let d = new Date(date + 'T00:00:00Z')
    const mods = course.modules.filter((_, i) => picked.has(i))
    for (const [n, m] of mods.entries()) {
      const id = await db.topics.add({ classId: cId, subjectId, chapter: course.name, title: m, plannedDate: d.toISOString().slice(0, 10), periods: 2, notes: `Digital Skills Academy. Tools: ${course.tools}.`, createdAt: now() })
      d = new Date(d.getTime() + 86400000 * (d.getUTCDay() === 6 ? 2 : 1))
      if (prepare) {
        const t = (await db.topics.get(id))!
        try {
          setBusy(`Module ${n + 1} of ${mods.length} (${m}): writing lesson plan…`); await generateDoc(t, 'lesson_plan')
          setBusy(`Module ${n + 1} of ${mods.length} (${m}): writing project pack…`); await generateDoc(t, 'project')
          await ensureDiaryEntry(t)
        } catch (e) { setBusy(''); return setMsg((e as Error).message) }
      }
    }
    setBusy(''); setMsg(`${mods.length} module(s) added under Topics → ${SUBJECT}${prepare ? ', with lesson plan, project pack and diary entry ready for review' : freeMode && wantPrepare ? '. Open each module on the Topics page and use "Lesson Plan" and "Project Pack" (free with Claude chat)' : ''}.`)
  }

  return (
    <div className="mt-4 border-t pt-4">
      <div className="flex gap-3 flex-wrap items-end">
        <Field label="Class"><Select value={cId} onChange={(e) => setClassId(+e.target.value)}>{classes.map((c) => <option key={c.id} value={c.id}>{c.grade}{c.section && ` - ${c.section}`}</option>)}</Select></Field>
        <Field label="Start date"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
      </div>
      <div className="grid sm:grid-cols-2 gap-1 mb-3">{course.modules.map((m, i) => (
        <label key={i} className="text-sm flex gap-2"><input type="checkbox" checked={picked.has(i)} onChange={() => { const n = new Set(picked); if (n.has(i)) n.delete(i); else n.add(i); setPicked(n) }} />{m}</label>))}</div>
      <div className="flex gap-2 flex-wrap">
        <Button disabled={!!busy} onClick={() => run(true)}>Add & prepare modules</Button>
        <Button variant="ghost" disabled={!!busy} onClick={() => run(false)}>Add only</Button>
        <Link to={`/print/certificate/${course.id}`} className="px-4 py-2 rounded-xl text-sm border border-gray-300 flex items-center gap-1"><Award size={16} /> Certificate</Link>
      </div>
      {busy && <p role="status" className="text-sm mt-2">{busy}</p>}
      {msg && <p role="status" className="text-sm mt-2 text-green-800">{msg}</p>}
    </div>
  )
}

export default function Academy() {
  const [tab, setTab] = useState<'ai' | 'skills'>('ai')
  const [open, setOpen] = useState('')
  return (
    <>
      <div className="flex gap-2 mb-5">
        <Button variant={tab === 'ai' ? 'primary' : 'ghost'} onClick={() => setTab('ai')}><span className="flex items-center gap-1"><Bot size={16} /> AI Academy</span></Button>
        <Button variant={tab === 'skills' ? 'primary' : 'ghost'} onClick={() => setTab('skills')}><span className="flex items-center gap-1"><Rocket size={16} /> Digital Skills & Earning Academy</span></Button>
      </div>
      {tab === 'ai' ? <>
        <Card title="AI as a formal subject: Play Group to Grade 10">
          <p className="text-sm text-gray-600">Each class has ready-made AI & Digital Skills topics on the <Link className="text-brand underline" to="/topics">Topics</Link> page. This map shows how learning grows year by year. Students learn to think for themselves first; AI never replaces reading, maths or original work.</p>
        </Card>
        <div className="grid md:grid-cols-2 gap-4">{AI_PATHWAY.map((s) => (
          <div key={s.band} className="glass-card tile3d p-5">
            <div className="flex items-center justify-between mb-2"><h3 className="font-bold text-brand">{s.band}</h3><Badge>{s.focus}</Badge></div>
            <ul className="text-sm space-y-1">{s.strands.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}</ul>
          </div>))}</div>
      </> : <>
        <Card title="Digital Skills & Online Earning Academy">
          <p className="text-sm text-gray-600">Learn a skill → guided practice → real project → portfolio evidence → client-style brief → lawful earning pathway when old enough. Every module comes with a project pack, rubric and safety rules. Online earning only under parent supervision and platform age limits; income is never promised.</p>
        </Card>
        <div className="grid md:grid-cols-2 gap-4">{DIGITAL_COURSES.map((c) => (
          <div key={c.id} className="glass-card p-5">
            <div className="flex items-start justify-between gap-2"><h3 className="font-bold">{c.name}</h3><Badge>{c.grades[0].replace('Grade ', 'G')}–{c.grades.at(-1)!.replace('Grade ', 'G')}</Badge></div>
            <p className="text-xs text-gray-500 mb-2">Tools: {c.tools}</p>
            <p className="text-sm">{c.modules.join(' · ')}</p>
            {open === c.id ? <CoursePanel course={c} /> : <Button variant="ghost" className="mt-3" onClick={() => setOpen(c.id)}>Use this course</Button>}
          </div>))}</div>
      </>}
    </>
  )
}
