import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { dirFor, renderMarkdown, splitAnswerKey } from '../lib/markdown'
import { KIND_LABEL } from '../lib/prompts'
import { decodePacket, reportLink, waLink, type PlanPacket, type ReportPacket } from '../lib/share'
import PrintFrame from '../components/PrintFrame'
import { STATUS_LABEL } from './Diary'

/** What a teacher sees when she opens the WhatsApp link on her phone. Nothing is stored on a server. */
export default function TeacherView() {
  const { data = '' } = useParams()
  const p = useMemo(() => decodePacket<PlanPacket>(data), [data])
  const [i, setI] = useState(0)
  const [copy, setCopy] = useState<'full' | 'student'>('full')
  const [r, setR] = useState({ date: p?.date ?? '', status: 'completed' as ReportPacket['status'], taught: '', classwork: '', homework: '', remarks: '' })
  if (!p) return <p className="p-6">This link is incomplete or damaged. Ask the principal to send it again.</p>
  const doc = p.docs[i]
  const parts = splitAnswerKey(doc.content)
  const body = copy === 'student' && parts.key ? parts.student : doc.content
  const send = () => {
    const report: ReportPacket = { v: 1, token: p.token, topicId: p.topicId, teacher: p.teacher, ...r, at: new Date().toISOString() }
    const text = `Lesson report from ${p.teacher}\n${p.cls} · ${p.subject}\nTopic: ${p.title}\nDate: ${r.date}\nStatus: ${STATUS_LABEL[r.status]}${r.remarks ? `\nRemarks: ${r.remarks}` : ''}\n\nPrincipal: tap to save in the diary:\n${reportLink(report)}`
    window.open(p.principal ? waLink(p.principal, text) : `https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }
  const field = 'w-full border border-gray-300 rounded px-3 py-2 text-sm'

  return (
    <div>
      <PrintFrame schoolName={p.school} title={`${KIND_LABEL[doc.kind]}${doc.level ? ` (${doc.level})` : ''}`}
        meta={[['Teacher', p.teacher], ['Class', p.cls], ['Subject', p.subject], ['Topic', p.title], ['Date', p.date]]}
        toolbar={<>
          {p.docs.map((d, n) => <button key={n} onClick={() => setI(n)} className={`px-3 py-2 border rounded ${n === i ? 'bg-ink text-white' : 'bg-white'}`}>{KIND_LABEL[d.kind]}{d.level ? ` (${d.level[0].toUpperCase()})` : ''}</button>)}
          {parts.key && <button onClick={() => setCopy(copy === 'full' ? 'student' : 'full')} className="px-3 py-2 border rounded bg-white">{copy === 'full' ? 'Student copy (no answers)' : 'Show answers'}</button>}
        </>}>
        <article dir={dirFor(p.lang)} lang={p.lang} className={`doc-content lang-${p.lang}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
      </PrintFrame>

      <section className="print:hidden max-w-xl mx-auto bg-white border rounded-lg p-4 my-6">
        <h2 className="text-lg font-semibold text-brand mb-2">After class: send your report</h2>
        <label className="block text-sm mb-2">Date<input type="date" className={field} value={r.date} onChange={(e) => setR({ ...r, date: e.target.value })} /></label>
        <label className="block text-sm mb-2">Was the lesson completed?
          <select className={field} value={r.status} onChange={(e) => setR({ ...r, status: e.target.value as ReportPacket['status'] })}>
            <option value="completed">{STATUS_LABEL.completed}</option><option value="partial">{STATUS_LABEL.partial}</option><option value="not_taught">{STATUS_LABEL.not_taught}</option>
          </select></label>
        <label className="block text-sm mb-2">What did you teach?<textarea dir="auto" className={field} rows={2} value={r.taught} onChange={(e) => setR({ ...r, taught: e.target.value })} /></label>
        <label className="block text-sm mb-2">Classwork done<textarea dir="auto" className={field} rows={2} value={r.classwork} onChange={(e) => setR({ ...r, classwork: e.target.value })} /></label>
        <label className="block text-sm mb-2">Homework given<textarea dir="auto" className={field} rows={2} value={r.homework} onChange={(e) => setR({ ...r, homework: e.target.value })} /></label>
        <label className="block text-sm mb-3">Remarks / difficulties<textarea dir="auto" className={field} rows={2} value={r.remarks} onChange={(e) => setR({ ...r, remarks: e.target.value })} /></label>
        <button onClick={send} className="w-full py-3 rounded bg-brand text-white font-semibold">Send report on WhatsApp</button>
      </section>
    </div>
  )
}
