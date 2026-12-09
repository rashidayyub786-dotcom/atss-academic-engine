import { revisionPlan, schoolDays } from './revision'
import { buildPrompt } from './prompts'

const ctx = { schoolName: 'ATSS', grade: 'Grade 10', section: '', subject: 'Physics', lang: 'en' as const, chapter: 'Electricity', topic: "Ohm's law", periods: 1, periodMinutes: 35, notes: '' }

test('school days skip Sundays', () => { expect(schoolDays('2026-12-12', 3)).toEqual(['2026-12-12', '2026-12-14', '2026-12-15']) })
test('30-day plan: every topic learned once, revised later, with mock-test days', () => {
  const topics = Array.from({ length: 12 }, (_, i) => `T${i + 1}`)
  const plan = revisionPlan(topics, 30, '2026-12-14')
  expect(plan).toHaveLength(30)
  expect(plan.flatMap((d) => d.learn).sort()).toEqual([...topics].sort())
  for (const t of topics) {
    const first = plan.findIndex((d) => d.learn.includes(t))
    expect(plan.slice(first + 1).some((d) => d.revise.includes(t))).toBe(true)
  }
  expect(plan.filter((d) => d.mock).length).toBe(6)
  expect(plan.at(-1)!.mock).toBe(true)
})
test('7-day plan still fits all topics', () => {
  const plan = revisionPlan(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], 7, '2026-12-14')
  expect(plan.flatMap((d) => d.learn)).toHaveLength(8)
})
test('board practice never invents weightage without verified notes, and follows them when given', () => {
  const p = buildPrompt('board_practice', ctx)
  expect(p).toMatch(/not an official board or past paper/)
  expect(p).toMatch(/DO NOT state chapter weightages/)
  expect(buildPrompt('board_practice', { ...ctx, boardNotes: '12 MCQs of 1 mark' })).toContain('12 MCQs of 1 mark')
})
test('video package is script-only and asks for approval before paid services', () => {
  const p = buildPrompt('video_script', ctx)
  for (const s of ['no video is being generated', 'Storyboard', 'SRT', 'Urdu version', "principal's approval"]) expect(p).toContain(s)
})
