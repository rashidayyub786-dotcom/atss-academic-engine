import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { approveDoc, db, saveDocEdit } from '../lib/db'
import { dirFor, renderMarkdown } from '../lib/markdown'
import { KIND_LABEL } from '../lib/prompts'
import { Badge, Button, Card, Empty, TextArea } from '../components/ui'
import { statusTone } from './TopicView'

export default function DocView() {
  const id = Number(useParams().id)
  const nav = useNavigate()
  const doc = useLiveQuery(() => db.docs.get(id), [id])
  const sub = useLiveQuery(async () => { const t = doc && (await db.topics.get(doc.topicId)); return t ? db.subjects.get(t.subjectId) : undefined }, [doc])
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState('')
  useEffect(() => { if (doc && !editing) setText(doc.content) }, [doc, editing])

  if (!doc) return <Empty>Loading…</Empty>
  const lang = sub?.lang ?? 'en'

  const save = async () => {
    const newId = await saveDocEdit(doc, text); setEditing(false)
    if (newId !== doc.id) nav(`/docs/${newId}`)
  }
  const remove = async () => { if (confirm('Delete this draft?')) { await db.docs.delete(id); nav(`/topics/${doc.topicId}`) } }

  return (
    <>
      <Link to={`/topics/${doc.topicId}`} className="text-sm text-brand underline">← Back to topic</Link>
      <Card title={`${KIND_LABEL[doc.kind]}${doc.level ? ` (${doc.level})` : ''} · version ${doc.version}`} actions={editing ? <>
        <Button onClick={save}>Save{doc.status === 'approved' ? ' as new version' : ''}</Button>
        <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
      </> : <>
        <Button variant="ghost" onClick={() => setEditing(true)}>Edit</Button>
        {doc.status === 'draft' && <Button onClick={() => approveDoc(doc)}>Approve</Button>}
        <Button variant="ghost" onClick={() => nav(`/print/doc/${doc.id}`)}>A4 print preview</Button>
        {doc.status !== 'approved' && <Button variant="danger" onClick={remove}>Delete</Button>}
      </>}>
        <div className="flex gap-2 mb-3"><Badge tone={statusTone(doc.status)}>{doc.status}</Badge><Badge>{doc.source.replace('_', ' ')}</Badge></div>
        {doc.status === 'draft' && doc.source === 'ai_proposed' && <p className="text-sm text-amber-800 mb-3">AI-proposed draft. Please read and correct it before approving.</p>}
        {editing
          ? <TextArea dir={dirFor(lang)} rows={28} value={text} onChange={(e) => setText(e.target.value)} className={`font-mono text-sm ${lang !== 'en' ? 'font-urdu' : ''}`} />
          : <article dir={dirFor(lang)} lang={lang} className={`doc-content lang-${lang}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(doc.content) }} />}
      </Card>
    </>
  )
}
