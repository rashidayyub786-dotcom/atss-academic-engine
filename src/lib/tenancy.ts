/**
 * Multi-school (tenant) registry. Each school has its OWN browser database, so one school's data can never
 * appear in another's. The registry itself holds only school names (no academic data).
 */
export interface SchoolEntry { id: string; name: string; dbName: string; official?: boolean }
const KEY = 'atss.schools', CUR = 'atss.currentSchool'
const DEFAULT: SchoolEntry = { id: 'atss', name: 'Al-Tarbiyyah School System, Haripur', dbName: 'atss-academic-engine', official: true }
const store = () => (typeof localStorage === 'undefined' ? null : localStorage)

export function listSchools(): SchoolEntry[] {
  try { const s = JSON.parse(store()?.getItem(KEY) ?? 'null'); if (Array.isArray(s) && s.length) return s } catch { /* fall back */ }
  return [DEFAULT]
}
export function currentSchool(): SchoolEntry {
  const id = store()?.getItem(CUR); const all = listSchools()
  return all.find((s) => s.id === id) ?? all[0]
}
export function registerSchool(name: string): SchoolEntry {
  const id = 'sch-' + Date.now().toString(36)
  const entry: SchoolEntry = { id, name: name.trim(), dbName: `atss-school-${id}` }
  store()?.setItem(KEY, JSON.stringify([...listSchools(), entry]))
  return entry
}
export function renameSchool(id: string, name: string) {
  store()?.setItem(KEY, JSON.stringify(listSchools().map((s) => (s.id === id ? { ...s, name } : s))))
}
export function switchSchool(id: string) {
  store()?.setItem(CUR, id); store()?.removeItem('atss.session'); location.hash = '#/'; location.reload()
}
