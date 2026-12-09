import { db } from './db'
import { canOpen, createUser, getSession, login, logout } from './auth'
import { currentSchool, listSchools, registerSchool } from './tenancy'

beforeEach(async () => { localStorage.clear(); await db.users.clear() })

describe('staff login', () => {
  it('stores only a hash and checks the password', async () => {
    await createUser('Ayesha', 'Ayesha', 'garden42', 'teacher')
    const u = await db.users.where('username').equals('ayesha').first()
    expect(u?.hash).toMatch(/^[0-9a-f]{64}$/); expect(JSON.stringify(u)).not.toContain('garden42')
    await expect(login('ayesha', 'wrong-pass')).rejects.toThrow('Wrong username or password')
    const s = await login('AYESHA', 'garden42')
    expect(s.role).toBe('teacher'); expect(getSession()?.name).toBe('Ayesha')
    logout(); expect(getSession()).toBeNull()
  }, 20000)
  it('rejects short passwords and duplicate usernames', async () => {
    await expect(createUser('A', 'abc', '123', 'admin')).rejects.toThrow('at least 6')
    await createUser('A', 'abc', '123456', 'admin')
    await expect(createUser('B', 'ABC', '123456', 'admin')).rejects.toThrow('already taken')
  }, 20000)
  it('teachers cannot open staff pages', () => {
    expect(canOpen('teacher', '/library')).toBe(true)
    for (const p of ['/setup', '/settings', '/teachers', '/users', '/progress']) expect(canOpen('teacher', p)).toBe(false)
    expect(canOpen('principal', '/users')).toBe(true)
  })
})

describe('schools', () => {
  it('gives every new school its own database', () => {
    expect(currentSchool().official).toBe(true)
    const s = registerSchool('Green Valley School')
    expect(listSchools().map((x) => x.dbName)).toEqual(['atss-academic-engine', s.dbName])
    expect(s.dbName).not.toBe('atss-academic-engine')
  })
})
