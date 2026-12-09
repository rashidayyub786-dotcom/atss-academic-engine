import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../lib/db'
import { Card, Empty } from '../components/ui'

export default function Dashboard() {
  const today = new Date().toISOString().slice(0, 10)
  const s = useLiveQuery(async () => ({
    classes: await db.classes.count(), subjects: await db.subjects.count(), topics: await db.topics.count(),
    drafts: await db.docs.where('status').equals('draft').count(), approved: await db.docs.where('status').equals('approved').count(),
    hasKey: !!(await db.settings.get('apiKey'))?.value,
    todays: await db.topics.where('plannedDate').equals(today).toArray(),
  }), [today])
  if (!s) return null
  const steps: [boolean, string, string][] = [
    [s.classes > 0 && s.subjects > 0, 'Add classes and subjects', '/setup'],
    [s.hasKey, 'Connect Claude (API key)', '/settings'],
    [s.topics > 0, 'Add your topics', '/topics'],
    [s.approved > 0, 'Generate and approve a lesson plan', '/topics'],
  ]
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        {[['Topics', s.topics], ['Drafts to review', s.drafts], ['Approved documents', s.approved], ["Today's topics", s.todays.length]].map(([k, v]) => (
          <div key={k as string} className="bg-white border rounded-lg p-4 border-t-4 border-t-brand"><div className="text-2xl font-bold">{v}</div><div className="text-sm text-gray-600">{k}</div></div>))}
      </div>
      {steps.some(([done]) => !done) && (
        <Card title="Getting started">
          <ol className="space-y-1 text-sm">{steps.map(([done, label, to], i) => (
            <li key={i}>{done ? '✅' : '⬜'} <Link to={to} className="text-brand underline">{label}</Link></li>))}</ol>
        </Card>)}
      <Card title="Today's topics">
        {s.todays.length === 0 ? <Empty>No topics planned for today.</Empty> : (
          <ul className="list-disc ps-5 text-sm">{s.todays.map((t) => <li key={t.id}><Link className="text-brand underline" to={`/topics/${t.id}`}>{t.title}</Link></li>)}</ul>)}
      </Card>
    </>
  )
}
