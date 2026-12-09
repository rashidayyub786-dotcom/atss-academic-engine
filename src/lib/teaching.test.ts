import { db, now } from './db'
import { decodePacket, normalizeWhatsapp, type PlanPacket, type ReportPacket } from './share'
import { importReport, progressRows, sendToTeacher } from './teaching'

test('normalises Pakistani WhatsApp numbers', () => {
  expect(normalizeWhatsapp('0300-1234567')).toBe('923001234567')
  expect(normalizeWhatsapp('+92 300 1234567')).toBe('923001234567')
})

test('send to teacher -> teacher report -> diary and dashboard progress', async () => {
  await db.settings.put({ key: 'principalWhatsapp', value: '923110000000' })
  const classId = await db.classes.add({ grade: 'Grade 3', section: '' })
  const subjectId = await db.subjects.add({ name: 'Mathematics', lang: 'en' })
  const teacherId = await db.teachers.add({ name: 'Miss Ayesha', whatsapp: '923001234567', active: true })
  await db.assignments.add({ teacherId, classId, subjectId })
  const topicId = await db.topics.add({ classId, subjectId, chapter: 'Division', title: 'Division as sharing', plannedDate: '2026-12-10', periods: 1, notes: '', createdAt: now() })
  const topic = (await db.topics.get(topicId))!
  const teacher = (await db.teachers.get(teacherId))!
  await expect(sendToTeacher(topic, teacher, true, 'https://x/')).rejects.toThrow(/lesson plan/)

  await db.docs.add({ topicId, kind: 'lesson_plan', version: 1, status: 'approved', source: 'school_approved', content: '# Plan', createdAt: now(), updatedAt: now() })
  await db.docs.add({ topicId, kind: 'test', version: 1, status: 'draft', source: 'ai_proposed', content: '# Test', createdAt: now(), updatedAt: now() })
  await db.diary.add({ topicId, date: '2026-12-10', status: 'planned', taught: '', classwork: '', homework: '', remarks: '' })

  const { url, packet } = await sendToTeacher(topic, teacher, false, 'https://x/')
  expect(url).toMatch(/^https:\/\/wa\.me\/923001234567\?text=/)
  const link = decodeURIComponent(url).match(/https:\/\/x\/#\/t\/(\S+)/)![1]
  const opened = decodePacket<PlanPacket>(link)!
  expect(opened.docs.map((d) => d.kind)).toEqual(['lesson_plan']) // test excluded when includeAll = false
  expect(opened.principal).toBe('923110000000')

  const report: ReportPacket = { v: 1, token: packet.token, topicId, teacher: 'Miss Ayesha', date: '2026-12-10', status: 'completed', taught: 'Sharing 12 sweets', classwork: 'Ex 4.1', homework: 'Q1-5', remarks: '', at: now() }
  await expect(importReport({ ...report, token: 'forged' })).rejects.toThrow(/does not match/)
  const res = await importReport(report)
  expect(res.updated).toBe(true)
  expect(await db.diary.get(res.entryId)).toMatchObject({ status: 'completed', teacherId, taught: 'Sharing 12 sweets' })

  const row = (await progressRows()).find((r) => r.cls === 'Grade 3' && r.subject === 'Mathematics')!
  expect(row).toMatchObject({ teacher: 'Miss Ayesha', topics: 1, sent: 1, completed: 1, percent: 100 })
})
