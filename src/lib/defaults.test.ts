import { AtssDb } from './db'
import { GRADES, seedDefaults, subjectFits } from './defaults'

test('first run preloads all classes, age-appropriate subjects and a 35-minute period, only once', async () => {
  const d = new AtssDb('seed-test')
  await seedDefaults(d); await seedDefaults(d)
  expect((await d.classes.toArray()).map((c) => c.grade)).toEqual(GRADES)
  const subjects = await d.subjects.toArray()
  expect(subjects.length).toBeGreaterThan(10)
  expect((await d.settings.get('periodMinutes'))!.value).toBe('35')
  const physics = subjects.find((s) => s.name === 'Physics')!
  expect(subjectFits(physics, 'Grade 9')).toBe(true)
  expect(subjectFits(physics, 'Nursery')).toBe(false)
  expect(subjects.filter((s) => subjectFits(s, 'Play Group')).map((s) => s.name)).toContain('English')
})
