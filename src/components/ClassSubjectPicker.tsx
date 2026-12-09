import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../lib/db'
import { subjectFits } from '../lib/defaults'
import { Field, Select } from './ui'

/** Class + subject selectors (subjects filtered to those taught in the class). Returns resolved ids via onChange. */
export function useClassSubject(classId: number, subjectId: number) {
  const classes = useLiveQuery(() => db.classes.toArray(), [], [])
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], [])
  const cId = classId || classes[0]?.id || 0
  const grade = classes.find((c) => c.id === cId)?.grade
  const fitting = subjects.filter((s) => subjectFits(s, grade))
  const sId = fitting.some((s) => s.id === subjectId) ? subjectId : fitting[0]?.id || 0
  const label = (id: number) => { const c = classes.find((x) => x.id === id); return c ? `${c.grade}${c.section ? ` - ${c.section}` : ''}` : '' }
  return { classes, subjects, fitting, cId, sId, grade, label, subject: subjects.find((s) => s.id === sId) }
}

export default function ClassSubjectPicker({ cs, setClassId, setSubjectId }: { cs: ReturnType<typeof useClassSubject>; setClassId: (n: number) => void; setSubjectId: (n: number) => void }) {
  return (
    <div className="grid md:grid-cols-2 gap-x-4">
      <Field label="Class"><Select value={cs.cId} onChange={(e) => setClassId(+e.target.value)}>{cs.classes.map((c) => <option key={c.id} value={c.id}>{cs.label(c.id!)}</option>)}</Select></Field>
      <Field label="Subject"><Select value={cs.sId} onChange={(e) => setSubjectId(+e.target.value)}>{cs.fitting.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select></Field>
    </div>
  )
}
