import { db, getSetting, type Topic } from './db'
import type { PromptContext } from './prompts'

export async function topicContext(topic: Topic): Promise<PromptContext & { classLabel: string }> {
  const [cls, sub, schoolName] = await Promise.all([db.classes.get(topic.classId), db.subjects.get(topic.subjectId), getSetting('schoolName', 'Al-Tarbiyyah School System, Haripur')])
  const periodMinutes = Number(await getSetting('periodMinutes', '35')) || 35
  const boardNotes = await getSetting(`boardNotes:${topic.subjectId}`)
  return {
    schoolName, grade: cls?.grade ?? '', section: cls?.section ?? '', subject: sub?.name ?? '', lang: sub?.lang ?? 'en',
    chapter: topic.chapter, topic: topic.title, periods: topic.periods, periodMinutes, boardNotes, notes: topic.notes,
    classLabel: cls ? `${cls.grade}${cls.section ? ` - ${cls.section}` : ''}` : '',
  }
}
