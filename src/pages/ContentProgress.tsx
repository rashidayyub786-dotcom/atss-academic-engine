import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { GRADES } from '../lib/defaults'
import { completionRows } from '../lib/completion'
import { Card, Empty } from '../components/ui'

const pct = (a: number, b: number) => (b ? Math.round((a * 100) / b) : 0)
const Bar = ({ value }: { value: number }) => (
  <div className="h-2.5 w-full bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-green-600" style={{ width: `${value}%` }} /></div>
)

/** Real content completion: ready = lessons written, verified = approved by the school. */
export default function ContentProgress() {
  const rows = useLiveQuery(completionRows, [], undefined)
  if (!rows) return <Empty>Counting…</Empty>
  const total = rows.reduce((s, r) => s + r.topics, 0), ready = rows.reduce((s, r) => s + r.ready, 0), verified = rows.reduce((s, r) => s + r.verified, 0)
  return (
    <>
      <Card title="Content progress">
        <div className="grid sm:grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border p-3"><div className="text-2xl font-bold">{total}</div><div className="text-xs text-gray-500">topics in the library</div></div>
          <div className="rounded-xl border p-3"><div className="text-2xl font-bold text-green-700">{ready} ({pct(ready, total)}%)</div><div className="text-xs text-gray-500">ready lessons written</div></div>
          <div className="rounded-xl border p-3"><div className="text-2xl font-bold text-green-900">{verified}</div><div className="text-xs text-gray-500">approved by the school (verified)</div></div>
        </div>
        <p className="text-xs text-gray-500 mt-2">A subject counts as complete only when every topic has a written lesson. "Verified" means the school has approved the lesson plan.</p>
      </Card>
      {GRADES.map((g) => {
        const rs = rows.filter((r) => r.grade === g); if (!rs.length) return null
        const t = rs.reduce((s, r) => s + r.topics, 0), rd = rs.reduce((s, r) => s + r.ready, 0)
        return (
          <Card key={g} title={`${g} · ${pct(rd, t)}% ready`}>
            <table className="w-full text-sm"><thead><tr className="text-left text-gray-500"><th className="py-1">Subject</th><th>Ready</th><th className="w-2/5">Progress</th><th>Verified</th><th>Status</th></tr></thead>
              <tbody>{rs.map((r) => (
                <tr key={r.subject} className="border-t">
                  <td className="py-1.5"><Link className="text-brand underline" to="/library">{r.subject}</Link></td>
                  <td>{r.ready}/{r.topics}</td><td><Bar value={pct(r.ready, r.topics)} /></td><td>{r.verified}</td>
                  <td>{r.ready === r.topics ? (r.verified === r.topics ? <span className="text-green-900 font-semibold">Verified</span> : <span className="text-green-700 font-semibold">Ready</span>) : r.ready ? <span className="text-amber-700">In progress</span> : <span className="text-gray-500">Not started</span>}</td>
                </tr>))}</tbody></table>
          </Card>)
      })}
    </>
  )
}
