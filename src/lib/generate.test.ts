import { db, now } from './db'
import { generateDoc } from './generate'

test('generated content is saved as an AI-proposed draft, never auto-approved', async () => {
  await db.settings.put({ key: 'apiKey', value: 'k' })
  const classId = await db.classes.add({ grade: 'Grade 4', section: 'B' })
  const subjectId = await db.subjects.add({ name: 'Mathematics', lang: 'en' })
  const topicId = await db.topics.add({ classId, subjectId, chapter: 'Fractions', title: 'Adding fractions', plannedDate: '2026-12-10', periods: 1, notes: '', createdAt: now() })
  const fetchImpl = vi.fn(async (_u: string, init: RequestInit) => {
    const body = JSON.parse(init.body as string)
    expect(body.messages[0].content).toContain('Grade 4')
    expect(body.messages[0].content).toContain('Adding fractions')
    return new Response(JSON.stringify({ content: [{ type: 'text', text: '# Worksheet' }] }), { status: 200 })
  })
  const id1 = await generateDoc((await db.topics.get(topicId))!, 'worksheet', 'foundation', fetchImpl as unknown as typeof fetch)
  const id2 = await generateDoc((await db.topics.get(topicId))!, 'worksheet', 'foundation', fetchImpl as unknown as typeof fetch)
  expect(await db.docs.get(id1)).toMatchObject({ status: 'draft', source: 'ai_proposed', version: 1, level: 'foundation', content: '# Worksheet' })
  expect((await db.docs.get(id2))!.version).toBe(2)
})
