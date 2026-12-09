import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, now, type Difficulty, type QType, type Question } from '../lib/db'
import { DEFAULT_MARKS, generateQuestions, QTYPE_LABEL, QUESTION_SYSTEM, questionPrompt, saveQuestions } from '../lib/assessment'
import ChatBridge from '../components/ChatBridge'
import { getSetting } from '../lib/db'
import ClassSubjectPicker, { useClassSubject } from '../components/ClassSubjectPicker'
import { Badge, Button, Card, Empty, Field, Input, Select, TextArea } from '../components/ui'

export default function QuestionBank() {
  const [classId, setClassId] = useState(0); const [subjectId, setSubjectId] = useState(0)
  const cs = useClassSubject(classId, subjectId)
  const topics = useLiveQuery(() => db.topics.where({ classId: cs.cId }).filter((t) => t.subjectId === cs.sId).toArray(), [cs.cId, cs.sId], [])
  const questions = useLiveQuery(() => db.questions.where({ classId: cs.cId, subjectId: cs.sId }).toArray(), [cs.cId, cs.sId], [])
  const [topicId, setTopicId] = useState(0)
  const [busy, setBusy] = useState(''); const [msg, setMsg] = useState('')
  const [edit, setEdit] = useState<Question | null>(null)
  const [fType, setFType] = useState<QType | ''>('')
  const dir = cs.subject && cs.subject.lang !== 'en' ? 'rtl' : 'ltr'

  const tId = topics.some((t) => t.id === topicId) ? topicId : topics[0]?.id || 0
  const [chatTopic, setChatTopic] = useState(0)
  const generate = async (all: boolean) => {
    setMsg('')
    if (!(await getSetting('apiKey'))) { setChatTopic(tId); if (all) setMsg('Free mode works one topic at a time. Choose each topic and repeat.'); return }
    const list = all ? topics.filter((t) => !questions.some((q) => q.topicId === t.id)) : topics.filter((t) => t.id === tId)
    let n = 0
    for (const [i, t] of list.entries()) {
      setBusy(`Claude is writing questions for ${t.title} (${i + 1} of ${list.length})…`)
      try { n += await generateQuestions(t) } catch (e) { setBusy(''); return setMsg((e as Error).message) }
    }
    setBusy(''); setMsg(`${n} questions added as drafts. Please check and approve them.`)
  }
  const blank = (): Question => ({ topicId: tId, classId: cs.cId, subjectId: cs.sId, type: 'short', difficulty: 'medium', marks: 3, text: '', answer: '', explanation: '', outcome: '', source: 'user_entered', status: 'approved', usedCount: 0, createdAt: now() })
  const save = async () => {
    if (!edit || !edit.text.trim() || !edit.answer.trim()) return setMsg('Question and answer are required.')
    if (edit.type === 'mcq' && (edit.options?.filter((o) => o.trim()).length !== 4 || !edit.options.includes(edit.answer))) return setMsg('MCQ needs 4 options and the answer must match one option exactly.')
    const q = { ...edit, options: edit.type === 'mcq' ? edit.options : undefined, source: edit.id && edit.source === 'ai_proposed' ? 'user_entered' as const : edit.source }
    if (q.id) await db.questions.put(q); else await db.questions.add(q)
    setEdit(null); setMsg('Saved.')
  }
  const shown = questions.filter((q) => !fType || q.type === fType)
  const topicTitle = (id: number) => topics.find((t) => t.id === id)?.title ?? ''

  return (
    <>
      <Card title="Question Bank"><ClassSubjectPicker cs={cs} setClassId={setClassId} setSubjectId={setSubjectId} /></Card>
      <Card title="Add questions">
        {topics.length === 0 ? <Empty>No topics for this class and subject yet. Add them on the <Link className="text-brand underline" to="/topics">Topics</Link> page.</Empty> : <>
          <div className="flex gap-2 flex-wrap items-end">
            <Field label="Topic"><Select value={tId} onChange={(e) => setTopicId(+e.target.value)}>{topics.map((t) => <option key={t.id} value={t.id}>{t.title} ({questions.filter((q) => q.topicId === t.id).length})</option>)}</Select></Field>
            <div className="mb-3 flex gap-2 flex-wrap">
              <Button disabled={!!busy} onClick={() => generate(false)}>Claude: write questions for this topic</Button>
              <Button variant="ghost" disabled={!!busy} onClick={() => generate(true)}>…for all topics without questions</Button>
              <Button variant="ghost" onClick={() => setEdit(blank())}>Type a question myself</Button>
            </div>
          </div>
          <p className="text-xs text-gray-500">Claude writes 18 original practice questions per topic (MCQ, fill-in, true/false, short, long) with answers. They are never labelled as board past papers.</p>
        </>}
        {busy && <p role="status" className="text-sm mt-2">{busy}</p>}
        {msg && <p role="status" className="text-sm mt-2 text-green-800">{msg}</p>}
      </Card>

      {chatTopic > 0 && topics.some((t) => t.id === chatTopic) && <ChatBridge key={chatTopic} title={`Free method: questions for ${topics.find((t) => t.id === chatTopic)!.title}`}
        makePrompt={async () => `${QUESTION_SYSTEM}\n\n${await questionPrompt(topics.find((t) => t.id === chatTopic)!)}`} onClose={() => setChatTopic(0)}
        onSave={async (a) => `${await saveQuestions(topics.find((t) => t.id === chatTopic)!, a)} questions saved as drafts. Check and approve them below.`} />}

      {edit && (
        <Card title={edit.id ? 'Edit question' : 'New question'} actions={<><Button onClick={save}>Save</Button><Button variant="ghost" onClick={() => setEdit(null)}>Cancel</Button></>}>
          <div className="grid md:grid-cols-4 gap-x-3">
            <Field label="Topic"><Select value={edit.topicId} onChange={(e) => setEdit({ ...edit, topicId: +e.target.value })}>{topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</Select></Field>
            <Field label="Type"><Select value={edit.type} onChange={(e) => { const type = e.target.value as QType; setEdit({ ...edit, type, marks: DEFAULT_MARKS[type], options: type === 'mcq' ? edit.options ?? ['', '', '', ''] : undefined }) }}>
              {Object.entries(QTYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
            <Field label="Difficulty"><Select value={edit.difficulty} onChange={(e) => setEdit({ ...edit, difficulty: e.target.value as Difficulty })}><option>easy</option><option>medium</option><option>hard</option></Select></Field>
            <Field label="Marks"><Input type="number" min={1} value={edit.marks} onChange={(e) => setEdit({ ...edit, marks: Math.max(1, +e.target.value) })} /></Field>
          </div>
          <Field label="Question"><TextArea dir={dir} rows={2} value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} /></Field>
          {edit.type === 'mcq' && <div className="grid md:grid-cols-2 gap-x-3">{[0, 1, 2, 3].map((i) => (
            <Field key={i} label={`Option ${'abcd'[i]}`}><Input dir={dir} value={edit.options?.[i] ?? ''} onChange={(e) => { const o = [...(edit.options ?? ['', '', '', ''])]; o[i] = e.target.value; setEdit({ ...edit, options: o }) }} /></Field>))}</div>}
          <Field label={edit.type === 'mcq' ? 'Correct answer (copy the exact option text)' : 'Answer / marking points'}><TextArea dir={dir} rows={2} value={edit.answer} onChange={(e) => setEdit({ ...edit, answer: e.target.value })} /></Field>
        </Card>)}

      <Card title={`Questions (${questions.length})`} actions={<>
        <Select aria-label="Filter type" value={fType} onChange={(e) => setFType(e.target.value as QType | '')}><option value="">All types</option>{Object.entries(QTYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
        <Button variant="ghost" onClick={() => db.questions.where({ classId: cs.cId, subjectId: cs.sId }).modify({ status: 'approved' })}>Approve all</Button>
      </>}>
        {shown.length === 0 ? <Empty>No questions yet.</Empty> : <ol className="space-y-3">{shown.map((q) => (
          <li key={q.id} className="border rounded p-3 text-sm">
            <div className="flex gap-2 flex-wrap mb-1 items-center">
              <Badge>{QTYPE_LABEL[q.type]}</Badge><Badge tone={q.difficulty === 'hard' ? 'red' : q.difficulty === 'easy' ? 'green' : 'amber'}>{q.difficulty}</Badge><Badge>{q.marks} mark(s)</Badge>
              <Badge tone={q.status === 'approved' ? 'green' : 'amber'}>{q.status}</Badge><span className="text-xs text-gray-500">{topicTitle(q.topicId)} · used {q.usedCount}×</span>
              <span className="ms-auto flex gap-2">
                {q.status === 'draft' && <button className="text-green-700 underline" onClick={() => db.questions.update(q.id!, { status: 'approved' })}>Approve</button>}
                <button className="underline" onClick={() => setEdit(q)}>Edit</button>
                <button className="text-red-700 underline" onClick={() => confirm('Delete this question?') && db.questions.delete(q.id!)}>Delete</button>
              </span>
            </div>
            <p dir={dir} className={dir === 'rtl' ? 'font-urdu' : ''}>{q.text}</p>
            {q.options && <p dir={dir} className="text-gray-700">{q.options.map((o, i) => `(${'abcd'[i]}) ${o}`).join('   ')}</p>}
            <p dir={dir} className="text-green-800">Answer: {q.answer}</p>
          </li>))}</ol>}
      </Card>
    </>
  )
}
