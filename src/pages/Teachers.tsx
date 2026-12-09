import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../lib/db'
import { subjectFits } from '../lib/defaults'
import { isValidWhatsapp, normalizeWhatsapp } from '../lib/share'
import { Button, Card, Empty, Field, Input, Select } from '../components/ui'

export default function Teachers() {
  const teachers = useLiveQuery(() => db.teachers.orderBy('name').toArray(), [], [])
  const assignments = useLiveQuery(() => db.assignments.toArray(), [], [])
  const classes = useLiveQuery(() => db.classes.toArray(), [], [])
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], [])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [err, setErr] = useState('')
  const [pick, setPick] = useState<Record<number, { c: number; s: number }>>({})

  const add = async () => {
    setErr('')
    if (!name.trim()) return setErr('Enter the teacher\'s name.')
    if (!isValidWhatsapp(phone)) return setErr('Enter a WhatsApp number like 0300-1234567.')
    await db.teachers.add({ name: name.trim(), whatsapp: normalizeWhatsapp(phone), active: true }); setName(''); setPhone('')
  }
  const label = (id: number) => { const c = classes.find((x) => x.id === id); return c ? `${c.grade}${c.section ? ` - ${c.section}` : ''}` : '?' }
  const assign = async (teacherId: number) => {
    const p = pick[teacherId]; const c = p?.c || classes[0]?.id; const grade = classes.find((x) => x.id === c)?.grade
    const s = p?.s && subjects.find((x) => x.id === p.s && subjectFits(x, grade)) ? p.s : subjects.find((x) => subjectFits(x, grade))?.id
    if (!c || !s) return
    const clash = await db.assignments.where({ classId: c, subjectId: s }).first()
    if (clash && clash.teacherId !== teacherId && !confirm(`${label(c)} ${subjects.find((x) => x.id === s)?.name} is already assigned to ${teachers.find((t) => t.id === clash.teacherId)?.name}. Move it to this teacher?`)) return
    if (clash) await db.assignments.delete(clash.id!)
    await db.assignments.add({ teacherId, classId: c, subjectId: s })
  }
  const remove = async (id: number) => {
    if (!confirm('Remove this teacher and her class assignments? Past diary reports stay.')) return
    await db.assignments.where({ teacherId: id }).delete(); await db.teachers.delete(id)
  }

  return (
    <>
      <Card title="Add a teacher">
        <p className="text-sm text-gray-600 mb-3">Only staff details are saved (no student data). Numbers are kept on this computer.</p>
        <div className="flex gap-2 flex-wrap items-end">
          <Field label="Teacher name"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Miss Ayesha" /></Field>
          <Field label="WhatsApp number"><Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0300-1234567" inputMode="tel" /></Field>
          <div className="mb-3"><Button onClick={add}>Add teacher</Button></div>
        </div>
        {err && <p role="alert" className="text-sm text-red-700">{err}</p>}
      </Card>
      {teachers.length === 0 ? <Card><Empty>No teachers yet.</Empty></Card> : teachers.map((t) => {
        const mine = assignments.filter((a) => a.teacherId === t.id)
        const c = pick[t.id!]?.c || classes[0]?.id; const grade = classes.find((x) => x.id === c)?.grade
        return (
          <Card key={t.id} title={t.name} actions={<>
            <a className="px-3 py-2 rounded text-sm border border-gray-300" href={`https://wa.me/${t.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp +{t.whatsapp}</a>
            <Button variant="danger" onClick={() => remove(t.id!)}>Remove</Button></>}>
            <div className="flex flex-wrap gap-2 mb-3">
              {mine.length === 0 ? <Empty>No classes assigned yet.</Empty> : mine.map((a) => (
                <span key={a.id} className="border rounded px-2 py-1 text-sm">{label(a.classId)} · {subjects.find((s) => s.id === a.subjectId)?.name}
                  <button aria-label="Unassign" className="text-red-600 ms-2" onClick={() => db.assignments.delete(a.id!)}>×</button></span>))}
            </div>
            <div className="flex gap-2 flex-wrap items-end">
              <Field label="Class"><Select value={c} onChange={(e) => setPick({ ...pick, [t.id!]: { c: +e.target.value, s: 0 } })}>{classes.map((x) => <option key={x.id} value={x.id}>{label(x.id!)}</option>)}</Select></Field>
              <Field label="Subject"><Select value={pick[t.id!]?.s || 0} onChange={(e) => setPick({ ...pick, [t.id!]: { c: c!, s: +e.target.value } })}>
                {subjects.filter((s) => subjectFits(s, grade)).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select></Field>
              <div className="mb-3"><Button variant="ghost" onClick={() => assign(t.id!)}>Assign</Button></div>
            </div>
          </Card>)
      })}
    </>
  )
}
