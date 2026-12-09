import { AI_PATHWAY, DIGITAL_COURSES } from './academy'
import { GRADES } from '../lib/defaults'
import { buildPrompt } from '../lib/prompts'

test('AI pathway covers every class from Play Group to Grade 10 exactly once', () => {
  expect(AI_PATHWAY.flatMap((s) => s.grades).sort()).toEqual([...GRADES].sort())
})
test('every digital course has valid classes and modules', () => {
  for (const c of DIGITAL_COURSES) { expect(c.modules.length).toBeGreaterThan(2); for (const g of c.grades) expect(GRADES).toContain(g) }
  expect(new Set(DIGITAL_COURSES.map((c) => c.id)).size).toBe(DIGITAL_COURSES.length)
})
test('project packs require rubric, portfolio evidence and child-safety rules', () => {
  const p = buildPrompt('project', { schoolName: 'ATSS', grade: 'Grade 9', section: '', subject: 'AI & Digital Skills', lang: 'en', chapter: 'Freelancing', topic: 'Reading a client brief', periods: 2, periodMinutes: 35, notes: '' })
  for (const s of ['Rubric', 'Portfolio Evidence', 'Teacher Verification', 'parental consent', 'age limits', 'never promise income', 'unsupervised contact']) expect(p).toContain(s)
})
