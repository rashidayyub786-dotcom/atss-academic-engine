import { db, now, type Role, type User } from './db'
import { currentSchool } from './tenancy'

/**
 * Staff login for this device. Passwords are never stored: only a salted PBKDF2-SHA256 hash.
 * Note: this protects the app on a shared computer. It is not a cloud account (the app has no server by design).
 */
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')
export async function hashPassword(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 120_000, hash: 'SHA-256' }, key, 256))
}
const newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)).buffer)

export const ROLE_LABEL: Record<Role, string> = { principal: 'Principal', admin: 'Admin / Coordinator', teacher: 'Teacher' }
export const MIN_PASSWORD = 6

export async function createUser(name: string, username: string, password: string, role: Role, teacherId?: number): Promise<number> {
  const u = username.trim().toLowerCase()
  if (!name.trim() || !/^[a-z0-9._-]{3,}$/.test(u)) throw new Error('Username: at least 3 letters or numbers, no spaces.')
  if (password.length < MIN_PASSWORD) throw new Error(`Password must be at least ${MIN_PASSWORD} characters.`)
  if (await db.users.where('username').equals(u).count()) throw new Error('This username is already taken.')
  const salt = newSalt()
  return db.users.add({ name: name.trim(), username: u, role, salt, hash: await hashPassword(password, salt), active: true, teacherId, createdAt: now() })
}
export async function setPassword(userId: number, password: string) {
  if (password.length < MIN_PASSWORD) throw new Error(`Password must be at least ${MIN_PASSWORD} characters.`)
  const salt = newSalt(); await db.users.update(userId, { salt, hash: await hashPassword(password, salt) })
}

export interface Session { userId: number; name: string; role: Role; school: string; expires: number }
const KEY = 'atss.session', HOURS = 12
export function getSession(): Session | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Session | null
    return s && s.school === currentSchool().id && s.expires > Date.now() ? s : null
  } catch { return null }
}
export async function login(username: string, password: string): Promise<Session> {
  const u = await db.users.where('username').equals(username.trim().toLowerCase()).first()
  if (!u || !u.active || (await hashPassword(password, u.salt)) !== u.hash) throw new Error('Wrong username or password.')
  const s: Session = { userId: u.id!, name: u.name, role: u.role, school: currentSchool().id, expires: Date.now() + HOURS * 3600_000 }
  localStorage.setItem(KEY, JSON.stringify(s)); window.dispatchEvent(new Event('atss-auth'))
  return s
}
export function logout() { localStorage.removeItem(KEY); window.dispatchEvent(new Event('atss-auth')) }

/** Pages only principals/admins may open. Teachers see teaching pages only. */
const STAFF_ONLY = ['/teachers', '/setup', '/settings', '/users', '/report', '/progress']
export const canOpen = (role: Role | undefined, path: string) => role === 'principal' || role === 'admin' || !STAFF_ONLY.some((p) => path.startsWith(p))
export const isPrincipal = (u: Pick<User, 'role'> | Session | null) => u?.role === 'principal'
