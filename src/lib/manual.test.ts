import { db, now } from './db'
import { buildChatPrompt, parseChatAnswer, saveChatAnswer, type Job } from './manual'
import { saveQuestions } from './assessment'

const jobs: Job[] = [{ kind: 'lesson_plan', label: 'Lesson Plan' }, { kind: 'worksheet', level: 'foundation', label: 'Worksheet (Foundation)' }]

test('one chat prompt holds every requested document with markers', async () => {
  const classId = await db.classes.add({ grade: 'Grade 4', section: '' }); const subjectId = await db.subjects.add({ name: 'Mathematics', lang: 'en' })
  const id = await db.topics.add({ classId, subjectId, chapter: 'Fractions', title: 'Equivalent fractions', plannedDate: '2026-12-10', periods: 1, notes: '', createdAt: now() })
  const t = (await db.topics.get(id))!
  const p = await buildChatPrompt(t, jobs)
  expect(p).toContain('[[DOC:lesson_plan]]'); expect(p).toContain('[[DOC:worksheet:foundation]]'); expect(p).toContain('Equivalent fractions')

  const answer = 'Sure! Here they are.\n[[DOC:lesson_plan]]\n## 1. Learning Outcomes\n- compare fractions\n\n[[DOC:worksheet:foundation]]\n# Worksheet\n1. 1/2 = ?/4\n'
  expect(await saveChatAnswer(t, answer, jobs)).toEqual(['Lesson Plan', 'Worksheet (foundation)'])
  const docs = await db.docs.where({ topicId: id }).toArray()
  expect(docs.map((d) => [d.kind, d.status, d.source])).toEqual([['lesson_plan', 'draft', 'ai_proposed'], ['worksheet', 'draft', 'ai_proposed']])
  expect(docs[0].content).toBe('## 1. Learning Outcomes\n- compare fractions')
  await expect(saveChatAnswer(t, 'no markers here', jobs)).rejects.toThrow(/Could not find/)
})

test('single document can be pasted without markers', () => {
  expect(parseChatAnswer('# Plan', [jobs[0]])).toEqual([{ job: jobs[0], content: '# Plan' }])
})

test('pasted question JSON from Claude chat is saved', async () => {
  const classId = await db.classes.add({ grade: 'Grade 5', section: '' }); const subjectId = await db.subjects.add({ name: 'Science', lang: 'en' })
  const id = await db.topics.add({ classId, subjectId, chapter: 'Light', title: 'Shadows', plannedDate: '2026-12-10', periods: 1, notes: '', createdAt: now() })
  const pasted = '```json\n[{"type":"fill","difficulty":"easy","text":"Light travels in ____ lines.","answer":"straight"}]\n```'
  expect(await saveQuestions((await db.topics.get(id))!, pasted)).toBe(1)
})

describe('batch mode', () => {
  it('splits a multi-topic answer by topic markers', async () => {
    const { parseBatchAnswer } = await import('./manual')
    const jobs = [{ kind: 'lesson_plan' as const, label: 'Lesson Plan' }, { kind: 'test' as const, label: 'Test' }]
    const text = 'Sure!\n[[DOC:lesson_plan#4]]\n# LP four\n[[DOC:test#4]]\nT4\n######## TOPIC 2 of 2: X ########\n[[DOC:lesson_plan#9]]\nLP nine\n[[DOC:test#99]]\nignored'
    const r = parseBatchAnswer(text, [4, 9], jobs)
    expect(r.map((d) => `${d.topicId}:${d.job.kind}`)).toEqual(['4:lesson_plan', '4:test', '9:lesson_plan'])
    expect(r[1].content).toBe('T4')
  })
})
