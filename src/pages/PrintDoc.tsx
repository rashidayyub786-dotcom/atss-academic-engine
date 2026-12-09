import { useSearchParams, useParams, useNavigate } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../lib/db'
import { topicContext } from '../lib/context'
import { dirFor, renderMarkdown, splitAnswerKey } from '../lib/markdown'
import { KIND_LABEL } from '../lib/prompts'
import PrintFrame from '../components/PrintFrame'

export default function PrintDoc() {
  const id = Number(useParams().id)
  const [params, setParams] = useSearchParams()
  const nav = useNavigate()
  const copy = params.get('copy') ?? 'teacher'
  const data = useLiveQuery(async () => {
    const doc = await db.docs.get(id); if (!doc) return null
    const topic = await db.topics.get(doc.topicId); if (!topic) return null
    return { doc, topic, ctx: await topicContext(topic) }
  }, [id])
  if (!data) return <p className="p-6">Loading…</p>
  const { doc, topic, ctx } = data
  const parts = splitAnswerKey(doc.content)
  const hasKey = !!parts.key && doc.kind !== 'lesson_plan'
  const body = !hasKey ? doc.content : copy === 'student' ? parts.student : copy === 'key' ? parts.key : doc.content
  const title = `${KIND_LABEL[doc.kind]}${doc.level ? ` (${doc.level[0].toUpperCase()}${doc.level.slice(1)})` : ''}${copy === 'key' ? ' - Answer Key' : ''}`

  return (
    <PrintFrame
      schoolName={ctx.schoolName} title={title}
      meta={[['Class', ctx.classLabel], ['Subject', ctx.subject], ['Chapter', topic.chapter || '-'], ['Topic', topic.title], ['Date', topic.plannedDate]]}
      draft={doc.status !== 'approved'}
      toolbar={<>
        <button className="px-3 py-2 border rounded" onClick={() => nav(`/docs/${id}`)}>← Back</button>
        {hasKey && (['teacher', 'student', 'key'] as const).map((c) => (
          <button key={c} className={`px-3 py-2 border rounded ${copy === c ? 'bg-ink text-white' : ''}`} onClick={() => setParams({ copy: c })}>
            {{ teacher: 'Full (teacher)', student: 'Student copy', key: 'Answer key only' }[c]}
          </button>))}
      </>}>
      <article dir={dirFor(ctx.lang)} lang={ctx.lang} className={`doc-content lang-${ctx.lang}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
    </PrintFrame>
  )
}
