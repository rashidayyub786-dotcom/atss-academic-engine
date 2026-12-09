import { AtssDb, approveDoc, exportBackup, importBackup, saveDocEdit, now, type GeneratedDoc } from './db'
import { buildPrompt, type PromptContext } from './prompts'
import { generateWithClaude } from './claude'
import { renderMarkdown, splitAnswerKey } from './markdown'
import { extractSection } from './generate'
import { nextSchoolDay, weekRange } from '../pages/Diary'

let n = 0
const fresh = () => new AtssDb(`test-${++n}`)
const baseDoc = (o: Partial<GeneratedDoc> = {}): GeneratedDoc => ({ topicId: 1, kind: 'lesson_plan', version: 1, status: 'draft', source: 'ai_proposed', content: 'v1', createdAt: now(), updatedAt: now(), ...o })

describe('document versioning (never overwrite approved work)', () => {
  it('editing a draft updates it in place', async () => {
    const d = fresh(); const id = await d.docs.add(baseDoc())
    expect(await saveDocEdit((await d.docs.get(id))!, 'edited', d)).toBe(id)
    expect((await d.docs.get(id))!.content).toBe('edited')
  })
  it('editing an approved doc creates a new draft version and keeps the original', async () => {
    const d = fresh(); const id = await d.docs.add(baseDoc({ status: 'approved', source: 'school_approved' }))
    const newId = await saveDocEdit((await d.docs.get(id))!, 'changed', d)
    expect(newId).not.toBe(id)
    expect((await d.docs.get(id))!).toMatchObject({ content: 'v1', status: 'approved' })
    expect((await d.docs.get(newId))!).toMatchObject({ content: 'changed', status: 'draft', version: 2, source: 'user_entered' })
  })
  it('approving a new version archives the older approved one', async () => {
    const d = fresh()
    const a = await d.docs.add(baseDoc({ status: 'approved' }))
    const b = await d.docs.add(baseDoc({ version: 2 }))
    await approveDoc((await d.docs.get(b))!, d)
    expect((await d.docs.get(a))!.status).toBe('archived')
    expect((await d.docs.get(b))!).toMatchObject({ status: 'approved', source: 'school_approved' })
  })
})

describe('backup', () => {
  it('excludes the API key and restores everything else', async () => {
    const d = fresh()
    await d.settings.bulkPut([{ key: 'apiKey', value: 'sk-secret' }, { key: 'schoolName', value: 'ATSS' }])
    await d.classes.add({ grade: 'Grade 5', section: 'A' })
    const backup = await exportBackup(d)
    expect(JSON.stringify(backup)).not.toContain('sk-secret')
    const d2 = fresh(); await importBackup(JSON.parse(JSON.stringify(backup)), d2)
    expect(await d2.classes.count()).toBe(1)
    expect((await d2.settings.get('schoolName'))!.value).toBe('ATSS')
  })
  it('rejects files that are not ATSS backups', async () => {
    await expect(importBackup({ app: 'other' }, fresh())).rejects.toThrow(/not an ATSS backup/)
  })
})

const ctx: PromptContext = { schoolName: 'ATSS', grade: 'Grade 5', section: 'A', subject: 'Urdu', lang: 'ur', chapter: 'Ch 2', topic: 'واحد جمع', periods: 2, periodMinutes: 35, notes: '' }
describe('prompts', () => {
  it('lesson plan asks for every required teaching section', () => {
    const p = buildPrompt('lesson_plan', ctx)
    expect(p).toContain('EXACTLY 35 minutes'); expect(p).toContain('Period 1'); expect(p).toContain('End-of-Period Revision')
    for (const s of ['Learning Outcomes', 'Teacher Script', 'Board Work', 'Worked Examples', 'Guided Practice', 'Critical-Thinking', 'Homework', 'Remedial', 'Lesson Completion Criteria']) expect(p).toContain(s)
    expect(p).toMatch(/Pakistani Urdu/)
  })
  it('tests are labelled as school-made practice, with answer key', () => {
    const p = buildPrompt('test', { ...ctx, lang: 'en' })
    expect(p).toMatch(/not an official board paper/)
    expect(p).toMatch(/Answer Key and Marking Scheme/)
  })
  it('worksheets respect the chosen level', () => {
    expect(buildPrompt('worksheet', { ...ctx, level: 'challenge' })).toMatch(/Challenge level/)
  })
})

describe('Claude client', () => {
  it('calls the Messages API with the key and returns text', async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ content: [{ type: 'text', text: '# Plan' }] }), { status: 200 }))
    const out = await generateWithClaude({ apiKey: 'k', system: 's', prompt: 'p', fetchImpl })
    expect(out).toBe('# Plan')
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe('https://api.anthropic.com/v1/messages')
    expect((init.headers as Record<string, string>)['x-api-key']).toBe('k')
  })
  it('explains a bad key in plain words', async () => {
    const fetchImpl = vi.fn(async () => new Response('{}', { status: 401 }))
    await expect(generateWithClaude({ apiKey: 'bad', system: '', prompt: '', fetchImpl })).rejects.toThrow(/not valid/)
  })
  it('asks for a key when none is set', async () => {
    await expect(generateWithClaude({ apiKey: '', system: '', prompt: '' })).rejects.toThrow(/Settings/)
  })
})

describe('markdown and print helpers', () => {
  it('splits student copy from answer key', () => {
    const { student, key } = splitAnswerKey('# Q\n1. 2+2=__\n\n---\n## Teacher Answer Key\n1. 4')
    expect(student).toBe('# Q\n1. 2+2=__'); expect(key).toContain('1. 4')
  })
  it('keeps ordinary horizontal rules in the student copy', () => {
    expect(splitAnswerKey('A\n---\nB').key).toBe('')
  })
  it('escapes raw HTML for safety', () => {
    expect(renderMarkdown('<script>alert(1)</script>')).not.toContain('<script>')
  })
  it('extracts a lesson plan section for the diary', () => {
    expect(extractSection('## 1. Learning Outcomes\n- add fractions\n## 2. Prior\nx', /learning outcomes/i)).toBe('- add fractions')
  })
})

describe('diary dates', () => {
  it('week runs Monday to Saturday', () => { expect(weekRange('2026-12-09')).toEqual(['2026-12-07', '2026-12-12']) })
  it('rescheduling skips Sunday', () => { expect(nextSchoolDay('2026-12-12')).toBe('2026-12-14') })
})
