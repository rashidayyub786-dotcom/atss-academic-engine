import { allLibraryKeys, libraryFor, parseLibrary } from './library'
import { DEFAULT_SUBJECTS, GRADES } from './defaults'
import { db, now } from './db'
import { prepareTopic } from './generate'

test('parses chapters, topics and examples', () => {
  const m = parseLibrary('## Grade 1 | English\nGrammar > Nouns :: cat, bag\nReading > Stories')
  expect(m.get('Grade 1 | English')).toEqual([{ chapter: 'Grammar', title: 'Nouns', example: 'cat, bag' }, { chapter: 'Reading', title: 'Stories', example: '' }])
})

test('every class has ready-made topics for every subject it studies, and nothing unmatched', () => {
  const missing: string[] = []
  for (const g of GRADES) for (const [s, , grades] of DEFAULT_SUBJECTS) if (grades.includes(g) && libraryFor(g, s).length < 4) missing.push(`${g} | ${s}`)
  expect(missing).toEqual([])
  const valid = new Set(GRADES.flatMap((g) => DEFAULT_SUBJECTS.filter(([, , gr]) => gr.includes(g)).map(([s]) => `${g} | ${s}`)))
  expect(allLibraryKeys().filter((k) => !valid.has(k))).toEqual([])
})

test('one click prepares the full pack and a planned diary entry', async () => {
  await db.settings.put({ key: 'apiKey', value: 'k' })
  const classId = await db.classes.add({ grade: 'Grade 2', section: '' })
  const subjectId = await db.subjects.add({ name: 'English', lang: 'en' })
  const id = await db.topics.add({ classId, subjectId, chapter: 'Grammar', title: 'Pronouns', plannedDate: '2026-12-10', periods: 1, notes: '', createdAt: now() })
  const plan = '## 1. Learning Outcomes\n- use he and she\n## 15. Classwork\n- exercise 1\n## 16. Homework\n- write 5 sentences\n## 17. End'
  const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ content: [{ type: 'text', text: plan }] }), { status: 200 }))
  const steps: string[] = []
  await prepareTopic((await db.topics.get(id))!, (s) => steps.push(s), fetchImpl as unknown as typeof fetch)
  expect(await db.docs.where({ topicId: id }).count()).toBe(6)
  expect(steps.at(-1)).toBe('Teacher Diary')
  const [entry] = await db.diary.where({ topicId: id }).toArray()
  expect(entry).toMatchObject({ status: 'planned', taught: '- use he and she', classwork: '- exercise 1', homework: '- write 5 sentences' })
})
