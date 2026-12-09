import { currentSchool } from './tenancy'
import Dexie, { type Table } from 'dexie'

/** All data stays on this computer (browser IndexedDB). No student data is stored. */
export type Lang = 'en' | 'ur' | 'ar'
export type DocKind = 'lesson_plan' | 'worksheet' | 'homework' | 'test' | 'project' | 'board_practice' | 'video_script'
export type Level = 'foundation' | 'standard' | 'challenge'
export type DocStatus = 'draft' | 'approved' | 'archived'
export type Source = 'ai_proposed' | 'user_entered' | 'school_approved'

export interface Setting { key: string; value: string }
export type Role = 'principal' | 'admin' | 'teacher'
/** Staff login account (no student accounts: the app stores no student data). Password stored only as a PBKDF2 hash. */
export interface User { id?: number; name: string; username: string; role: Role; salt: string; hash: string; active: boolean; teacherId?: number; createdAt: string }
export interface AcademicYear { id?: number; name: string; start: string; end: string; current: boolean }
export interface Campus { id?: number; name: string; address: string }
export interface SchoolClass { id?: number; grade: string; section: string }
/** grades: classes this subject is offered in (empty = all classes). */
export interface Subject { id?: number; name: string; lang: Lang; grades?: string[] }
export interface Topic {
  id?: number; classId: number; subjectId: number; chapter: string; title: string
  plannedDate: string; periods: number; notes: string; createdAt: string
}
export interface GeneratedDoc {
  id?: number; topicId: number; kind: DocKind; level?: Level; version: number
  status: DocStatus; source: Source; content: string; createdAt: string; updatedAt: string
}
export type DiaryStatus = 'planned' | 'completed' | 'partial' | 'not_taught'
export interface DiaryEntry {
  id?: number; topicId: number; date: string; status: DiaryStatus
  taught: string; classwork: string; homework: string; remarks: string
  teacherId?: number; reportedAt?: string
}
/** Staff only (no student data). */
export interface Teacher { id?: number; name: string; whatsapp: string; active: boolean }
export interface Assignment { id?: number; teacherId: number; classId: number; subjectId: number }
export type QType = 'mcq' | 'fill' | 'true_false' | 'short' | 'long'
export type Difficulty = 'easy' | 'medium' | 'hard'
export interface Question {
  id?: number; topicId: number; classId: number; subjectId: number; type: QType; difficulty: Difficulty; marks: number
  text: string; options?: string[]; answer: string; explanation: string; outcome: string
  source: Source; status: 'draft' | 'approved'; usedCount: number; createdAt: string
}
export interface PaperVersion { label: string; questionIds: number[]; optionOrders: Record<number, number[]> }
export interface Paper {
  id?: number; classId: number; subjectId: number; title: string; examType: string; durationMin: number
  instructions: string; topicIds: number[]; marks: Partial<Record<QType, number>>; versions: PaperVersion[]; createdAt: string
}
export interface SendRecord { id?: number; topicId: number; teacherId: number; token: string; sentAt: string }

export class AtssDb extends Dexie {
  settings!: Table<Setting, string>
  classes!: Table<SchoolClass, number>
  subjects!: Table<Subject, number>
  topics!: Table<Topic, number>
  docs!: Table<GeneratedDoc, number>
  diary!: Table<DiaryEntry, number>
  teachers!: Table<Teacher, number>
  assignments!: Table<Assignment, number>
  sends!: Table<SendRecord, number>
  questions!: Table<Question, number>
  papers!: Table<Paper, number>
  users!: Table<User, number>
  academicYears!: Table<AcademicYear, number>
  campuses!: Table<Campus, number>
  constructor(name = 'atss-academic-engine') {
    super(name)
    this.version(1).stores({
      settings: 'key',
      classes: '++id, grade',
      subjects: '++id, name',
      topics: '++id, classId, subjectId, plannedDate',
      docs: '++id, topicId, [topicId+kind], status',
      diary: '++id, topicId, date',
    })
    this.version(2).stores({
      teachers: '++id, name',
      assignments: '++id, teacherId, [classId+subjectId]',
      sends: '++id, topicId, teacherId, token',
    })
    this.version(3).stores({
      questions: '++id, topicId, [classId+subjectId], status',
      papers: '++id, [classId+subjectId], createdAt',
    })
    this.version(4).stores({
      users: '++id, &username, role',
      academicYears: '++id, name',
      campuses: '++id, name',
    })
  }
}

export const db = new AtssDb(currentSchool().dbName)
export const now = () => new Date().toISOString()

export async function getSetting(key: string, fallback = ''): Promise<string> {
  return (await db.settings.get(key))?.value ?? fallback
}
export async function setSetting(key: string, value: string) {
  await db.settings.put({ key, value })
}

/** Save a doc edit. An approved doc is never overwritten: edits create a new draft version. */
export async function saveDocEdit(doc: GeneratedDoc, content: string, database: AtssDb = db): Promise<number> {
  if (doc.status === 'approved') {
    const { id: _old, ...rest } = doc
    void _old
    return database.docs.add({ ...rest, content, version: doc.version + 1, status: 'draft', source: 'user_entered', createdAt: now(), updatedAt: now() })
  }
  await database.docs.update(doc.id!, { content, updatedAt: now(), source: doc.source === 'ai_proposed' ? 'ai_proposed' : 'user_entered' })
  return doc.id!
}

/** Approve a doc; older approved versions of the same kind/level are archived. */
export async function approveDoc(doc: GeneratedDoc, database: AtssDb = db) {
  await database.transaction('rw', database.docs, async () => {
    const same = await database.docs.where({ topicId: doc.topicId, kind: doc.kind }).toArray()
    for (const d of same) if (d.id !== doc.id && d.status === 'approved' && d.level === doc.level) await database.docs.update(d.id!, { status: 'archived' })
    await database.docs.update(doc.id!, { status: 'approved', source: 'school_approved', updatedAt: now() })
  })
}

export async function nextVersion(topicId: number, kind: DocKind, level?: Level, database: AtssDb = db) {
  const same = await database.docs.where({ topicId, kind }).toArray()
  return Math.max(0, ...same.filter((d) => d.level === level).map((d) => d.version)) + 1
}

const TABLES = ['settings', 'classes', 'subjects', 'topics', 'docs', 'diary', 'teachers', 'assignments', 'sends', 'questions', 'papers', 'users', 'academicYears', 'campuses'] as const

/** Backup everything except the API key. */
export async function exportBackup(database: AtssDb = db) {
  const out: Record<string, unknown[]> = {}
  for (const t of TABLES) out[t] = await database.table(t).toArray()
  out.settings = (out.settings as Setting[]).filter((s) => s.key !== 'apiKey')
  return { app: 'atss-academic-engine', version: 1, exportedAt: now(), data: out }
}

export async function importBackup(backup: { app?: string; data?: Record<string, unknown[]> }, database: AtssDb = db) {
  if (backup.app !== 'atss-academic-engine' || !backup.data) throw new Error('This is not an ATSS backup file.')
  await database.transaction('rw', TABLES.map((t) => database.table(t)), async () => {
    for (const t of TABLES) {
      if (t === 'settings') { for (const s of (backup.data!.settings ?? []) as Setting[]) if (s.key !== 'apiKey') await database.settings.put(s); continue }
      await database.table(t).clear()
      await database.table(t).bulkAdd(backup.data![t] ?? [])
    }
  })
}
