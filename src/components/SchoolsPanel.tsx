import { useState } from 'react'
import { AtssDb } from '../lib/db'
import { currentSchool, listSchools, registerSchool, switchSchool } from '../lib/tenancy'
import { Badge, Button, Card, Field, Input } from './ui'

/** Several schools on one device: each one gets its own separate database (strict isolation). */
export default function SchoolsPanel() {
  const [name, setName] = useState(''); const cur = currentSchool()
  const add = async () => {
    if (!name.trim()) return
    const s = registerSchool(name)
    await new AtssDb(s.dbName).settings.put({ key: 'schoolName', value: s.name })
    if (confirm(`"${s.name}" added. Open it now? You will create its principal account.`)) switchSchool(s.id)
    setName('')
  }
  return (
    <Card title="Schools on this device">
      <p className="text-sm text-gray-600 mb-3">Each school keeps its own separate data, accounts, logo and settings. One school can never see another's data.</p>
      <ul className="divide-y mb-3">{listSchools().map((s) => (
        <li key={s.id} className="py-2 flex items-center gap-3"><span className="flex-1">{s.name}</span>
          {s.id === cur.id ? <Badge tone="green">open now</Badge> : <Button variant="ghost" onClick={() => switchSchool(s.id)}>Switch</Button>}</li>))}</ul>
      <Field label="Add a school"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="School name" /></Field>
      <Button onClick={add}>Add school</Button>
    </Card>
  )
}
