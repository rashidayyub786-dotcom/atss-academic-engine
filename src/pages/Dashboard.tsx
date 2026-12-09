import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Sparkles } from 'lucide-react'
import { db } from '../lib/db'
import { progressRows } from '../lib/teaching'
import { NAV } from '../components/nav'
import { Card, Empty } from '../components/ui'
import logo from '../assets/branding/atss-logo.jpg'

export default function Dashboard() {
  const today = new Date().toISOString().slice(0, 10)
  const s = useLiveQuery(async () => ({
    topics: await db.topics.count(), drafts: await db.docs.where('status').equals('draft').count(),
    approved: await db.docs.where('status').equals('approved').count(), teachers: await db.teachers.count(),
    questions: await db.questions.count(), hasKey: !!(await db.settings.get('apiKey'))?.value,
    school: (await db.settings.get('schoolName'))?.value || 'Al-Tarbiyyah School System, Haripur',
    todays: await db.topics.where('plannedDate').equals(today).toArray(),
  }), [today])
  const rows = useLiveQuery(() => progressRows(), [], [])
  if (!s) return null
  const steps: [boolean, string, string][] = [
    [s.hasKey, 'Connect Claude (API key)', '/settings'],
    [s.teachers > 0, 'Add teachers with WhatsApp numbers', '/teachers'],
    [s.topics > 0, 'Pick topics for a class', '/topics'],
    [s.approved > 0, 'Approve a lesson plan', '/topics'],
  ]
  const hour = new Date().getHours()
  const stats: [string, number][] = [['Topics', s.topics], ['Drafts to review', s.drafts], ['Approved documents', s.approved], ['Questions in bank', s.questions]]

  return (
    <>
      <section className="hero-3d rounded-3xl text-white p-6 md:p-8 mb-6 relative overflow-hidden">
        <div className="grid-glow absolute inset-0 opacity-60" aria-hidden />
        <div className="relative flex items-center gap-5 flex-wrap">
          {/* Official ATSS logo, used unchanged */}
          <img src={logo} alt="ATSS logo" className="h-20 w-20 object-contain bg-white rounded-2xl p-1 shadow-2xl shadow-black/40 hidden sm:block" />
          <div className="flex-1 min-w-[14rem]">
            <p className="text-sm text-red-100 flex items-center gap-1"><Sparkles size={14} /> {hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'}</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{s.school}</h2>
            <p className="text-sm text-gray-200 mt-1">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · {s.todays.length} topic(s) planned today</p>
          </div>
          <Link to="/topics" className="btn-3d bg-white text-brand font-semibold px-5 py-3 rounded-2xl">Prepare a lesson →</Link>
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(([k, v]) => (
          <div key={k} className="glass-card tile3d p-4 border-t-4 border-t-brand">
            <div className="text-3xl font-extrabold bg-gradient-to-br from-ink to-brand bg-clip-text text-transparent">{v}</div>
            <div className="text-sm text-gray-600">{k}</div>
          </div>))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
        {NAV.filter((n) => n.to !== '/').map(({ to, label, desc, icon: Icon }) => (
          <Link key={to} to={to} className="glass-card tile3d p-4 flex flex-col gap-2">
            <span className="h-11 w-11 rounded-xl grid place-items-center text-white bg-gradient-to-br from-brand to-ink shadow-lg shadow-brand/30"><Icon size={22} /></span>
            <span className="font-semibold text-sm">{label}</span><span className="text-xs text-gray-500">{desc}</span>
          </Link>))}
      </div>

      {steps.some(([done]) => !done) && (
        <Card title="Getting started">
          <ol className="space-y-1 text-sm">{steps.map(([done, label, to], i) => <li key={i}>{done ? '✅' : '⬜'} <Link to={to} className="text-brand underline">{label}</Link></li>)}</ol>
        </Card>)}

      <Card title="Syllabus progress by class and subject">
        {rows.length === 0 ? <Empty>Progress appears here once topics are added and teachers send reports.</Empty> : (
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead><tr className="text-left border-b"><th className="py-2">Class</th><th>Subject</th><th>Teacher</th><th>Topics</th><th>Sent</th><th>Completed</th><th>Partly</th><th>Not taught</th><th>Last report</th><th className="w-40">Progress</th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.key} className="border-b">
                <td className="py-2">{r.cls}</td><td>{r.subject}</td><td>{r.teacher}</td><td>{r.topics}</td><td>{r.sent}</td>
                <td className="text-green-700">{r.completed}</td><td className="text-amber-700">{r.partial}</td><td className="text-red-700">{r.notTaught}</td><td>{r.lastReport || '—'}</td>
                <td><div className="h-2.5 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-brand-dark to-brand rounded-full" style={{ width: `${r.percent}%` }} /></div><span className="text-xs">{r.percent}%</span></td>
              </tr>))}</tbody>
          </table></div>)}
      </Card>

      <Card title="Today's topics">
        {s.todays.length === 0 ? <Empty>No topics planned for today.</Empty> : (
          <ul className="list-disc ps-5 text-sm">{s.todays.map((t) => <li key={t.id}><Link className="text-brand underline" to={`/topics/${t.id}`}>{t.title}</Link></li>)}</ul>)}
      </Card>
    </>
  )
}
