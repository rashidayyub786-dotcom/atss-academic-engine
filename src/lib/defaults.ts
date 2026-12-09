import { db, type AtssDb, type Lang, type Subject } from './db'

export const GRADES = ['Play Group', 'Nursery', 'Prep', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)]
const EARLY = GRADES.slice(0, 3)
const G = (from: number, to: number) => GRADES.slice(from + 2, to + 3) // Grade n is at index n+2

/** ATSS default subjects with the classes they are taught in (age-appropriate; schools can edit). */
export const DEFAULT_SUBJECTS: [string, Lang, string[]][] = [
  ['English', 'en', GRADES],
  ['Urdu', 'ur', GRADES],
  ['Mathematics', 'en', GRADES],
  ['Quran (Nazra / Tarjuma)', 'ar', GRADES],
  ['Islamiat', 'ur', GRADES],
  ['General Knowledge', 'en', [...EARLY, ...G(1, 3)]],
  ['Art & Drawing', 'en', [...EARLY, ...G(1, 5)]],
  ['AI & Digital Skills', 'en', GRADES],
  ['Health & Physical Education', 'en', G(1, 8)],
  ['General Science', 'en', G(4, 8)],
  ['Social Studies', 'en', G(4, 8)],
  ['Computer Science', 'en', G(1, 10)],
  ['Arabic', 'ar', G(6, 8)],
  ['Biology', 'en', G(9, 10)],
  ['Chemistry', 'en', G(9, 10)],
  ['Physics', 'en', G(9, 10)],
  ['Pakistan Studies', 'en', G(9, 10)],
]

export const subjectFits = (s: Subject, grade?: string) => !grade || !s.grades?.length || s.grades.includes(grade)

/** First run: preload all ATSS classes, subjects and period length so nobody has to set them up. */
export async function seedDefaults(database: AtssDb = db) {
  if ((await database.settings.get('seeded'))?.value === '1') return
  await database.transaction('rw', database.classes, database.subjects, database.settings, async () => {
    if (!(await database.classes.count())) await database.classes.bulkAdd(GRADES.map((grade) => ({ grade, section: '' })))
    const existing = (await database.subjects.toArray()).map((s) => s.name.toLowerCase())
    await database.subjects.bulkAdd(DEFAULT_SUBJECTS.filter(([n]) => !existing.includes(n.toLowerCase())).map(([name, lang, grades]) => ({ name, lang, grades })))
    if (!(await database.settings.get('periodMinutes'))) await database.settings.put({ key: 'periodMinutes', value: '35' })
    await database.settings.put({ key: 'seeded', value: '1' })
  })
}
