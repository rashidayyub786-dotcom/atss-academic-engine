import { buildVersions, parseQuestionJson, renderPaper, generateQuestions } from './assessment'
import { db, now, type Paper, type Question, type QType, type Difficulty } from './db'

let id = 0
const q = (type: QType, difficulty: Difficulty, topicId = 1, status: Question['status'] = 'approved'): Question => ({
  id: ++id, topicId, classId: 1, subjectId: 1, type, difficulty, marks: 1, text: `${type} q${id}`, options: type === 'mcq' ? ['w1', 'right', 'w2', 'w3'] : undefined,
  answer: type === 'mcq' ? 'right' : `ans${id}`, explanation: '', outcome: '', source: 'ai_proposed', status, usedCount: 0, createdAt: now(),
})

describe('question JSON from Claude', () => {
  it('keeps valid questions and drops broken ones', () => {
    const raw = 'Here you go:\n[{"type":"mcq","difficulty":"easy","text":"2+2?","options":["3","4","5","6"],"answer":"4"},' +
      '{"type":"mcq","difficulty":"easy","text":"bad","options":["1","2"],"answer":"1"},{"type":"short","difficulty":"weird","text":"Why?","answer":"Because"}]'
    const out = parseQuestionJson(raw)
    expect(out).toHaveLength(2)
    expect(out[1].difficulty).toBe('medium')
  })
  it('explains when the format is wrong', () => { expect(() => parseQuestionJson('sorry')).toThrow(/expected format/) })
})

describe('paper versions', () => {
  const pool = [...Array(6)].map((_, i) => q('mcq', (['easy', 'medium', 'hard'] as Difficulty[])[i % 3], (i % 2) + 1))
    .concat([...Array(4)].map(() => q('short', 'medium')), [q('long', 'hard'), q('mcq', 'easy', 1, 'draft')])
  it('picks the requested counts, balanced, and only approved questions by default', () => {
    const { versions, shortfall } = buildVersions(pool, { counts: { mcq: 5, short: 2, long: 1 }, marks: {}, versions: 4, useDrafts: false, seed: 7 })
    expect(shortfall).toEqual([])
    expect(versions.map((v) => v.label)).toEqual(['A', 'B', 'C', 'D'])
    for (const v of versions) expect(v.questionIds).toHaveLength(8)
    expect(new Set(versions[1].questionIds)).toEqual(new Set(versions[0].questionIds)) // same questions, fair across versions
    expect(versions[0].questionIds).not.toContain(pool.at(-1)!.id) // draft excluded
  })
  it('reports when the bank is too small', () => {
    expect(buildVersions(pool, { counts: { long: 3 }, marks: {}, versions: 1, useDrafts: false, seed: 1 }).shortfall[0]).toMatch(/need 3, bank has 1/)
  })
  it('answer key letters follow each version\'s shuffled options', () => {
    const { versions } = buildVersions(pool, { counts: { mcq: 5 }, marks: { mcq: 1 }, versions: 2, useDrafts: false, seed: 3 })
    const qs = new Map(pool.map((x) => [x.id!, x]))
    const paper: Paper = { classId: 1, subjectId: 1, title: 't', examType: 'Class Test', durationMin: 30, instructions: '', topicIds: [1, 2], marks: { mcq: 1 }, versions, createdAt: now() }
    for (const v of versions) {
      const student = renderPaper(paper, v, qs, paper.marks)
      const key = renderPaper(paper, v, qs, paper.marks, true)
      expect(student).toContain('not an official board paper')
      expect(student).not.toContain('Answer')
      const firstQ = qs.get(v.questionIds[0])!
      const letter = 'abcd'[v.optionOrders[firstQ.id!].map((i) => firstQ.options![i]).indexOf('right')]
      expect(key).toContain(`1. (${letter}) right`)
    }
  })
})

test('Claude-written questions are saved as drafts', async () => {
  await db.settings.put({ key: 'apiKey', value: 'k' })
  const classId = await db.classes.add({ grade: 'Grade 6', section: '' }); const subjectId = await db.subjects.add({ name: 'Mathematics', lang: 'en' })
  const topicId = await db.topics.add({ classId, subjectId, chapter: 'Integers', title: 'Number line', plannedDate: '2026-12-10', periods: 1, notes: '', createdAt: now() })
  const text = JSON.stringify([{ type: 'true_false', difficulty: 'easy', text: '-3 > 2', answer: 'False' }])
  const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ content: [{ type: 'text', text }] }), { status: 200 }))
  expect(await generateQuestions((await db.topics.get(topicId))!, fetchImpl as unknown as typeof fetch)).toBe(1)
  expect((await db.questions.where({ topicId }).first())).toMatchObject({ status: 'draft', source: 'ai_proposed', classId, marks: 1 })
})
