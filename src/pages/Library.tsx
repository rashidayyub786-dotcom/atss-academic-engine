import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { CheckCircle2, Circle, ShieldCheck } from 'lucide-react'
import { GRADES } from '../lib/defaults'
import { allLibraryKeys, libraryFor } from '../lib/library'
import { normTitle, openLibraryTopic, readyTitles } from '../lib/packs'
import { verifiedTitles } from '../lib/completion'
import { Button, Card, Empty, Field, Select } from '../components/ui'

/** Teacher flow: Grade → Subject → Chapter → Topic → Open ready lesson. */
export default function Library() {
  const nav = useNavigate()
  const [grade, setGrade] = useState('Grade 5')
  const subjects = useMemo(() => allLibraryKeys().filter((k) => k.startsWith(grade + ' | ')).map((k) => k.split(' | ')[1]), [grade])
  const [subjectPick, setSubject] = useState('Mathematics')
  const subject = subjects.includes(subjectPick) ? subjectPick : subjects[0] ?? ''
  const topics = libraryFor(grade, subject)
  const ready = useLiveQuery(() => readyTitles(grade, subject), [grade, subject], new Set<string>())
  const verified = useLiveQuery(() => verifiedTitles(grade, subject), [grade, subject], new Set<string>())
  const [busy, setBusy] = useState('')
  const chapters = [...new Set(topics.map((t) => t.chapter))]
  const open = async (t: typeof topics[number]) => { setBusy(t.title); nav(`/topics/${await openLibraryTopic(grade, subject, t.chapter, t.title, t.example)}`) }
  const nReady = topics.filter((t) => ready.has(normTitle(t.title))).length

  return (
    <>
      <Card title="Lesson Library">
        <p className="text-sm text-gray-600 mb-3">Choose a class and subject, then open any topic marked <b className="text-green-700">Ready</b>: lesson plan, worksheet, homework and test are already written.</p>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Class"><Select value={grade} onChange={(e) => setGrade(e.target.value)}>{GRADES.map((g) => <option key={g}>{g}</option>)}</Select></Field>
          <Field label="Subject"><Select value={subject} onChange={(e) => setSubject(e.target.value)}>{subjects.map((s) => <option key={s}>{s}</option>)}</Select></Field>
        </div>
        <p className="text-sm mt-1"><b>{nReady}</b> of {topics.length} topics ready{verified.size ? <> · <b>{verified.size}</b> approved by the school</> : null}.</p>
      </Card>
      {!topics.length ? <Card><Empty>No topics for this class and subject yet.</Empty></Card> : chapters.map((ch) => (
        <Card key={ch} title={ch}>
          <ul className="divide-y">{topics.filter((t) => t.chapter === ch).map((t) => {
            const isReady = ready.has(normTitle(t.title)); const isVerified = verified.has(normTitle(t.title))
            return (
              <li key={t.title} className="py-2 flex items-center gap-3 flex-wrap">
                {isVerified ? <ShieldCheck size={18} className="text-green-700" /> : isReady ? <CheckCircle2 size={18} className="text-green-600" /> : <Circle size={18} className="text-gray-300" />}
                <div className="flex-1 min-w-[12rem]" dir="auto"><div className="font-medium">{t.title}</div>{t.example && <div className="text-xs text-gray-500">e.g. {t.example}</div>}</div>
                {isReady
                  ? <Button disabled={!!busy} onClick={() => open(t)}>{busy === t.title ? 'Opening…' : 'Open lesson'}</Button>
                  : <span className="text-xs text-gray-500">Being written</span>}
              </li>)
          })}</ul>
        </Card>
      ))}
      <p className="text-xs text-gray-500 px-1">Topic list and lessons are original ATSS material written by Claude, guided by the National Curriculum. They are not an official syllabus or textbook; the school reviews and approves each lesson.</p>
    </>
  )
}
