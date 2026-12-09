import { useNavigate, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting } from '../lib/db'
import PrintFrame from '../components/PrintFrame'
import { STATUS_LABEL } from './Diary'

export default function PrintDiary() {
  const [p] = useSearchParams(); const nav = useNavigate()
  const from = p.get('from') ?? '', to = p.get('to') ?? ''
  const data = useLiveQuery(async () => {
    const [entries, topics, classes, subjects, school] = await Promise.all([
      db.diary.where('date').between(from, to, true, true).sortBy('date'), db.topics.toArray(), db.classes.toArray(), db.subjects.toArray(), getSetting('schoolName', 'Al-Tarbiyyah School System, Haripur')])
    return { school, rows: entries.map((e) => {
      const t = topics.find((x) => x.id === e.topicId); const c = classes.find((x) => x.id === t?.classId); const s = subjects.find((x) => x.id === t?.subjectId)
      return { e, topic: t?.title ?? '', cls: `${c?.grade ?? ''}${c?.section ? ` - ${c.section}` : ''}`, subject: s?.name ?? '', dir: s && s.lang !== 'en' ? 'rtl' : 'ltr', urdu: s?.lang === 'ur' }
    }) }
  }, [from, to])
  if (!data) return <p className="p-6">Loading…</p>
  return (
    <PrintFrame schoolName={data.school} title="Weekly Teacher Diary" meta={[['From', from], ['To', to], ['Teacher', '____________'], ['Coordinator sign', '____________']]}
      toolbar={<button className="px-3 py-2 border rounded" onClick={() => nav('/diary')}>← Back</button>}>
      <table className="doc-content"><thead><tr><th>Date</th><th>Class / Subject</th><th>Topic and what was taught</th><th>Classwork</th><th>Homework</th><th>Status / Remarks</th></tr></thead>
        <tbody>{data.rows.map(({ e, topic, cls, subject, dir, urdu }) => (
          <tr key={e.id}><td>{e.date}</td><td>{cls}<br />{subject}</td>
            <td dir={dir} className={urdu ? 'lang-ur' : ''}><b>{topic}</b><br /><span style={{ whiteSpace: 'pre-wrap' }}>{e.taught}</span></td>
            <td dir={dir} className={urdu ? 'lang-ur' : ''} style={{ whiteSpace: 'pre-wrap' }}>{e.classwork}</td>
            <td dir={dir} className={urdu ? 'lang-ur' : ''} style={{ whiteSpace: 'pre-wrap' }}>{e.homework}</td>
            <td>{STATUS_LABEL[e.status]}<br />{e.remarks}</td></tr>))}</tbody></table>
    </PrintFrame>
  )
}
