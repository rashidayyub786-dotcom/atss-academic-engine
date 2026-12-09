import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting, setSetting, type Lang } from '../lib/db'
import { DEFAULT_SUBJECTS, GRADES } from '../lib/defaults'
import { normalizeWhatsapp } from '../lib/share'
import { Badge, Button, Card, Empty, Field, Input, Select } from '../components/ui'

export const LANG_LABEL: Record<Lang, string> = { en: 'English (LTR)', ur: 'Urdu (RTL)', ar: 'Arabic (RTL)' }

export default function Setup() {
  const classes = useLiveQuery(() => db.classes.toArray(), [], [])
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], [])
  const [school, setSchool] = useState('')
  const [minutes, setMinutes] = useState('35')
  const [pwa, setPwa] = useState('')
  const [saved, setSaved] = useState(false)
  const [grade, setGrade] = useState(GRADES[3])
  const [section, setSection] = useState('')
  const [subName, setSubName] = useState('')
  const [subLang, setSubLang] = useState<Lang>('en')

  useEffect(() => { getSetting('schoolName', 'Al-Tarbiyyah School System, Haripur').then(setSchool); getSetting('periodMinutes', '35').then(setMinutes); getSetting('principalWhatsapp').then(setPwa) }, [])

  const addClass = async () => {
    if (classes.some((c) => c.grade === grade && c.section === section.trim())) return
    await db.classes.add({ grade, section: section.trim() }); setSection('')
  }
  const addSubject = async (name: string, lang: Lang, grades?: string[]) => {
    if (!name.trim() || subjects.some((s) => s.name.toLowerCase() === name.trim().toLowerCase())) return
    await db.subjects.add({ name: name.trim(), lang, grades })
  }
  const removeClass = async (id: number) => {
    if (await db.topics.where({ classId: id }).count()) return alert('This class has topics. Delete its topics first.')
    if (confirm('Remove this class?')) await db.classes.delete(id)
  }
  const removeSubject = async (id: number) => {
    if (await db.topics.where({ subjectId: id }).count()) return alert('This subject has topics. Delete its topics first.')
    if (confirm('Remove this subject?')) await db.subjects.delete(id)
  }

  return (
    <>
      <Card title="School">
        <Field label="School name (printed on every document)">
          <Input value={school} onChange={(e) => { setSchool(e.target.value); setSaved(false) }} />
        </Field>
        <Field label="Period length (minutes)"><Input type="number" min={20} max={60} value={minutes} onChange={(e) => { setMinutes(e.target.value); setSaved(false) }} /></Field>
        <Field label="Principal's WhatsApp number (teacher reports come here)"><Input value={pwa} onChange={(e) => { setPwa(e.target.value); setSaved(false) }} placeholder="0300-1234567" inputMode="tel" /></Field>
        <Button onClick={async () => { await setSetting('principalWhatsapp', normalizeWhatsapp(pwa)); await setSetting('schoolName', school.trim()); await setSetting('periodMinutes', String(Math.min(60, Math.max(20, +minutes || 35)))); setSaved(true) }}>Save</Button>
        {saved && <span className="ml-3 text-sm text-green-700">Saved</span>}
      </Card>

      <Card title="Classes and sections">
        <div className="flex gap-2 flex-wrap items-end mb-4">
          <Field label="Class"><Select value={grade} onChange={(e) => setGrade(e.target.value)}>{GRADES.map((g) => <option key={g}>{g}</option>)}</Select></Field>
          <Field label="Section (optional)"><Input value={section} onChange={(e) => setSection(e.target.value)} placeholder="e.g. A" /></Field>
          <div className="mb-3"><Button onClick={addClass}>Add class</Button></div>
        </div>
        {classes.length === 0 ? <Empty>No classes yet.</Empty> : (
          <ul className="flex flex-wrap gap-2">{classes.map((c) => (
            <li key={c.id} className="border rounded px-3 py-1 text-sm flex items-center gap-2">
              {c.grade}{c.section && ` - ${c.section}`}
              <button aria-label={`Remove ${c.grade}`} className="text-red-600" onClick={() => removeClass(c.id!)}>×</button>
            </li>))}
          </ul>)}
      </Card>

      <Card title="Subjects" actions={<Button variant="ghost" onClick={async () => { for (const [n, l, g] of DEFAULT_SUBJECTS) await addSubject(n, l, g) }}>Restore default subjects</Button>}>
        <div className="flex gap-2 flex-wrap items-end mb-4">
          <Field label="Subject name"><Input value={subName} onChange={(e) => setSubName(e.target.value)} /></Field>
          <Field label="Writing direction"><Select value={subLang} onChange={(e) => setSubLang(e.target.value as Lang)}>{Object.entries(LANG_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
          <div className="mb-3"><Button onClick={async () => { await addSubject(subName, subLang); setSubName('') }}>Add subject</Button></div>
        </div>
        {subjects.length === 0 ? <Empty>No subjects yet.</Empty> : (
          <ul className="flex flex-wrap gap-2">{subjects.map((s) => (
            <li key={s.id} className="border rounded px-3 py-1 text-sm flex items-center gap-2">
              <span title={s.grades?.length ? s.grades.join(', ') : 'All classes'}>{s.name}</span> <Badge>{s.lang.toUpperCase()}</Badge>{!!s.grades?.length && s.grades.length < GRADES.length && <span className="text-xs text-gray-500">{s.grades[0]}–{s.grades[s.grades.length - 1]}</span>}
              <button aria-label={`Remove ${s.name}`} className="text-red-600" onClick={() => removeSubject(s.id!)}>×</button>
            </li>))}
          </ul>)}
      </Card>
    </>
  )
}
