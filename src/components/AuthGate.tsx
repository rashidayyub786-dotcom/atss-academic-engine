import { useEffect, useState, type ReactNode } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { useLocation } from 'react-router-dom'
import { createUser, getSession, login, type Session } from '../lib/auth'
import { db } from '../lib/db'
import { currentSchool, listSchools, switchSchool } from '../lib/tenancy'
import SchoolLogo from './SchoolLogo'
import { Button, Field, Input, Select } from './ui'

export function useSession(): Session | null {
  const [s, setS] = useState(getSession())
  useEffect(() => { const f = () => setS(getSession()); window.addEventListener('atss-auth', f); return () => window.removeEventListener('atss-auth', f) }, [])
  return s
}

/** Login wall. First run asks to create the principal account. */
export default function AuthGate({ children }: { children: ReactNode }) {
  const session = useSession()
  const userCount = useLiveQuery(() => db.users.count(), [], -1)
  const [name, setName] = useState(''); const [user, setUser] = useState(''); const [pw, setPw] = useState(''); const [pw2, setPw2] = useState('')
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  useLocation()
  if (session) return <>{children}</>
  if (userCount < 0) return null
  const first = userCount === 0
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try {
      if (first) { if (pw !== pw2) throw new Error('The two passwords are not the same.'); await createUser(name, user, pw, 'principal') }
      await login(user, pw)
    } catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  const schools = listSchools()
  return (
    <div className="app-bg min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="glass-card w-full max-w-sm rounded-3xl p-6 bg-white/90 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <SchoolLogo className="h-14 w-14 object-contain bg-white rounded-xl p-0.5 shadow" />
          <div><h1 className="font-bold text-lg leading-tight">ATSS AI Academic Engine</h1><p className="text-xs text-gray-500">{currentSchool().name}</p></div>
        </div>
        <h2 className="font-semibold mb-2">{first ? 'Create the principal account' : 'Sign in'}</h2>
        {first && <p className="text-xs text-gray-600 mb-3">This is the first time this school is opened on this device. Create the principal's login. Keep the password safe.</p>}
        {schools.length > 1 && <Field label="School"><Select value={currentSchool().id} onChange={(e) => switchSchool(e.target.value)}>{schools.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select></Field>}
        {first && <Field label="Your name"><Input value={name} onChange={(e) => setName(e.target.value)} required /></Field>}
        <Field label="Username"><Input value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" autoCapitalize="none" required /></Field>
        <Field label="Password"><Input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={first ? 'new-password' : 'current-password'} required /></Field>
        {first && <Field label="Password again"><Input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" required /></Field>}
        {err && <p role="alert" className="text-sm text-red-700 mb-2">{err}</p>}
        <Button type="submit" className="w-full" disabled={busy}>{busy ? 'Please wait…' : first ? 'Create account and open' : 'Sign in'}</Button>
        <p className="text-[11px] text-gray-500 mt-3">Data stays on this device. Forgot a password? The principal can reset it from Users.</p>
      </form>
    </div>
  )
}

/** Blocks staff-only pages for teachers. */
export function RequireStaff({ children }: { children: ReactNode }) {
  const s = useSession()
  return s?.role === 'principal' || s?.role === 'admin' ? <>{children}</> : <p className="text-sm text-gray-600">Only the principal or admin can open this page.</p>
}
