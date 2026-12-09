import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting, setSetting } from '../lib/db'
import { currentSchool, renameSchool } from '../lib/tenancy'
import SchoolLogo from './SchoolLogo'
import { Badge, Button, Card, Field, Input } from './ui'

/** School profile (name, address, logo), academic years and campuses. */
export default function SchoolFoundation() {
  const school = currentSchool()
  const [name, setName] = useState(''); const [address, setAddress] = useState(''); const [msg, setMsg] = useState('')
  useEffect(() => { getSetting('schoolName', school.name).then(setName); getSetting('schoolAddress', '').then(setAddress) }, [school.name])
  const years = useLiveQuery(() => db.academicYears.toArray(), [], [])
  const campuses = useLiveQuery(() => db.campuses.toArray(), [], [])
  const [y, setY] = useState({ name: '', start: '', end: '' }); const [c, setC] = useState({ name: '', address: '' })

  const saveProfile = async () => { await setSetting('schoolName', name.trim()); await setSetting('schoolAddress', address.trim()); renameSchool(school.id, name.trim()); setMsg('School profile saved.') }
  const upload = (file?: File) => {
    if (!file) return
    if (file.size > 600_000) return setMsg('Please use a logo smaller than 600 KB.')
    const r = new FileReader(); r.onload = async () => { await setSetting('schoolLogo', String(r.result)); setMsg('Logo saved. It is used exactly as uploaded.') }; r.readAsDataURL(file)
  }
  const addYear = async () => {
    if (!y.name.trim() || !y.start || !y.end || y.end <= y.start) return setMsg('Give the year a name and a start date before the end date.')
    const first = !(await db.academicYears.count()); await db.academicYears.add({ ...y, name: y.name.trim(), current: first }); setY({ name: '', start: '', end: '' })
  }
  const makeCurrent = async (id: number) => db.transaction('rw', db.academicYears, async () => { for (const a of await db.academicYears.toArray()) await db.academicYears.update(a.id!, { current: a.id === id }) })
  const addCampus = async () => { if (!c.name.trim()) return; await db.campuses.add({ name: c.name.trim(), address: c.address.trim() }); setC({ name: '', address: '' }) }

  return (
    <>
      <Card title="School profile">
        <div className="flex items-center gap-4 mb-3">
          <SchoolLogo className="h-20 w-20 object-contain bg-white rounded-xl border p-1" />
          <div className="text-sm">
            <label className="inline-block cursor-pointer px-3 py-2 rounded-xl border border-gray-300">Upload logo<input type="file" accept="image/png,image/jpeg,image/svg+xml" className="hidden" onChange={(e) => upload(e.target.files?.[0])} /></label>
            {school.official && <p className="text-xs text-gray-500 mt-1">ATSS uses its official logo unchanged unless you upload a replacement file.</p>}
            <Button variant="ghost" className="mt-1" onClick={async () => { await db.settings.delete('schoolLogo'); setMsg('Uploaded logo removed.') }}>Remove uploaded logo</Button>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="School name"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label="Address"><Input value={address} onChange={(e) => setAddress(e.target.value)} /></Field>
        </div>
        <Button onClick={saveProfile}>Save profile</Button>
      </Card>
      <Card title="Academic years">
        <ul className="divide-y mb-3">{years.map((a) => (
          <li key={a.id} className="py-2 flex items-center gap-3 flex-wrap"><b className="flex-1">{a.name}</b><span className="text-sm text-gray-600">{a.start} → {a.end}</span>
            {a.current ? <Badge tone="green">current</Badge> : <Button variant="ghost" onClick={() => makeCurrent(a.id!)}>Make current</Button>}</li>))}</ul>
        <div className="grid sm:grid-cols-3 gap-x-4">
          <Field label="Name"><Input value={y.name} placeholder="2026–27" onChange={(e) => setY({ ...y, name: e.target.value })} /></Field>
          <Field label="Starts"><Input type="date" value={y.start} onChange={(e) => setY({ ...y, start: e.target.value })} /></Field>
          <Field label="Ends"><Input type="date" value={y.end} onChange={(e) => setY({ ...y, end: e.target.value })} /></Field>
        </div>
        <Button onClick={addYear}>Add academic year</Button>
      </Card>
      <Card title="Campuses">
        <ul className="divide-y mb-3">{campuses.map((k) => (
          <li key={k.id} className="py-2 flex items-center gap-3"><b className="flex-1">{k.name}</b><span className="text-sm text-gray-600">{k.address}</span>
            <Button variant="ghost" onClick={() => confirm(`Remove campus ${k.name}?`) && db.campuses.delete(k.id!)}>Remove</Button></li>))}</ul>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Campus name"><Input value={c.name} placeholder="Main Campus" onChange={(e) => setC({ ...c, name: e.target.value })} /></Field>
          <Field label="Address"><Input value={c.address} onChange={(e) => setC({ ...c, address: e.target.value })} /></Field>
        </div>
        <Button onClick={addCampus}>Add campus</Button>
      </Card>
      {msg && <p role="status" className="text-sm text-green-800 px-1">{msg}</p>}
    </>
  )
}
