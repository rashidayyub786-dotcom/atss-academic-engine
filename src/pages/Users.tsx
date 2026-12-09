import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Role } from '../lib/db'
import { createUser, ROLE_LABEL, setPassword } from '../lib/auth'
import { useSession } from '../components/AuthGate'
import { Badge, Button, Card, Field, Input, Select } from '../components/ui'

/** Staff accounts and roles. Only the principal can add or change accounts. */
export default function Users() {
  const me = useSession()
  const users = useLiveQuery(() => db.users.toArray(), [], [])
  const teachers = useLiveQuery(() => db.teachers.toArray(), [], [])
  const [f, setF] = useState({ name: '', username: '', password: '', role: 'teacher' as Role, teacherId: 0 })
  const [msg, setMsg] = useState(''); const [err, setErr] = useState('')
  const principal = me?.role === 'principal'
  const add = async () => {
    setErr(''); setMsg('')
    try { await createUser(f.name, f.username, f.password, f.role, f.teacherId || undefined); setMsg(`Account created. Give ${f.name} the username "${f.username.trim().toLowerCase()}" and the password.`); setF({ ...f, name: '', username: '', password: '' }) } catch (e) { setErr((e as Error).message) }
  }
  const reset = async (id: number, name: string) => {
    const p = prompt(`New password for ${name} (at least 6 characters):`); if (!p) return
    try { await setPassword(id, p); setMsg(`Password changed for ${name}.`) } catch (e) { setErr((e as Error).message) }
  }
  const toggle = async (id: number, active: boolean) => {
    if (id === me?.userId) return setErr('You cannot switch off your own account.')
    if (!active && (await db.users.filter((u) => u.role === 'principal' && u.active).count()) <= 1 && (await db.users.get(id))?.role === 'principal') return setErr('Keep at least one active principal.')
    await db.users.update(id, { active })
  }
  return (
    <>
      <Card title="Staff accounts">
        <p className="text-sm text-gray-600 mb-3"><b>Principal</b> and <b>Admin</b> can open everything. <b>Teachers</b> see the Lesson Library, their topics, diary, questions and papers, but not school settings, teachers or accounts.</p>
        <ul className="divide-y">{users.map((u) => (
          <li key={u.id} className="py-2 flex items-center gap-3 flex-wrap">
            <div className="flex-1 min-w-[10rem]"><b>{u.name}</b> <span className="text-xs text-gray-500">@{u.username}</span></div>
            <Badge tone={u.role === 'teacher' ? 'gray' : 'red'}>{ROLE_LABEL[u.role]}</Badge>
            <Badge tone={u.active ? 'green' : 'amber'}>{u.active ? 'active' : 'switched off'}</Badge>
            {principal && <><Button variant="ghost" onClick={() => reset(u.id!, u.name)}>Reset password</Button>
              <Button variant="ghost" onClick={() => toggle(u.id!, !u.active)}>{u.active ? 'Switch off' : 'Switch on'}</Button></>}
          </li>))}</ul>
      </Card>
      {principal && <Card title="Add an account">
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Name"><Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
          <Field label="Username"><Input value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} autoCapitalize="none" /></Field>
          <Field label="Password (6+ characters)"><Input type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete="new-password" /></Field>
          <Field label="Role"><Select value={f.role} onChange={(e) => setF({ ...f, role: e.target.value as Role })}>{(Object.keys(ROLE_LABEL) as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}</Select></Field>
          {f.role === 'teacher' && <Field label="Link to teacher (optional)"><Select value={f.teacherId} onChange={(e) => setF({ ...f, teacherId: +e.target.value })}><option value={0}>—</option>{teachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</Select></Field>}
        </div>
        <Button onClick={add}>Create account</Button>
      </Card>}
      {msg && <p role="status" className="text-sm text-green-800 px-1">{msg}</p>}
      {err && <p role="alert" className="text-sm text-red-700 px-1">{err}</p>}
    </>
  )
}
