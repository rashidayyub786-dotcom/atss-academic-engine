import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting } from '../lib/db'
import { renderPaper } from '../lib/assessment'
import { dirFor, renderMarkdown } from '../lib/markdown'
import PrintFrame from '../components/PrintFrame'

export default function PrintPaper() {
  const id = Number(useParams().id); const [p, setP] = useSearchParams(); const nav = useNavigate()
  const v = p.get('v') ?? 'A'; const key = p.get('key') === '1'
  const data = useLiveQuery(async () => {
    const paper = await db.papers.get(id); if (!paper) return null
    const ids = [...new Set(paper.versions.flatMap((x) => x.questionIds))]
    const qs = new Map((await db.questions.bulkGet(ids)).filter(Boolean).map((q) => [q!.id!, q!]))
    const [cls, sub, school] = await Promise.all([db.classes.get(paper.classId), db.subjects.get(paper.subjectId), getSetting('schoolName', 'Al-Tarbiyyah School System, Haripur')])
    return { paper, qs, cls, sub, school }
  }, [id])
  if (!data) return <p className="p-6">Loading…</p>
  const { paper, qs, cls, sub, school } = data
  const version = paper.versions.find((x) => x.label === v) ?? paper.versions[0]
  const lang = sub?.lang ?? 'en'
  return (
    <PrintFrame schoolName={school} title={`${paper.examType}${key ? ' - Answer Key' : ''}`}
      meta={[['Class', `${cls?.grade ?? ''}${cls?.section ? ` - ${cls.section}` : ''}`], ['Subject', sub?.name ?? ''], ['Version', version.label], ['Time', `${paper.durationMin} min`]]}
      toolbar={<>
        <button className="px-3 py-2 border rounded" onClick={() => nav('/papers')}>← Back</button>
        {paper.versions.map((x) => <button key={x.label} className={`px-3 py-2 border rounded ${x.label === version.label ? 'bg-ink text-white' : ''}`} onClick={() => setP({ v: x.label, ...(key ? { key: '1' } : {}) })}>Version {x.label}</button>)}
        <button className="px-3 py-2 border rounded" onClick={() => setP({ v: version.label, ...(key ? {} : { key: '1' }) })}>{key ? 'Question paper' : 'Answer key'}</button>
      </>}>
      <article dir={dirFor(lang)} lang={lang} className={`doc-content lang-${lang}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(renderPaper(paper, version, qs, paper.marks, key)) }} />
    </PrintFrame>
  )
}
