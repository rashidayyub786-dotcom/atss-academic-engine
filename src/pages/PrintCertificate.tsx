import { useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { getSetting } from '../lib/db'
import { DIGITAL_COURSES } from '../data/academy'
import logo from '../assets/branding/atss-logo.jpg'

/** Competency certificate. Name and results are written by hand (no student data is stored). */
export default function PrintCertificate() {
  const course = DIGITAL_COURSES.find((c) => c.id === useParams().id); const nav = useNavigate()
  const school = useLiveQuery(() => getSetting('schoolName', 'Al-Tarbiyyah School System, Haripur'))
  if (!course) return <p className="p-6">Course not found.</p>
  return (
    <div className="bg-gray-200 min-h-screen py-6 print:bg-white print:py-0">
      <div className="print:hidden mb-4 flex gap-2 justify-center text-sm">
        <button className="px-3 py-2 border rounded bg-white" onClick={() => nav('/academy')}>← Back</button>
        <button className="px-3 py-2 rounded bg-brand text-white" onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      <div className="a4-sheet cert">
        <div className="cert-border">
          <img src={logo} alt="School logo" className="mx-auto h-24" />
          <p className="text-center text-lg font-semibold mt-2">{school}</p>
          <h1 className="text-center text-4xl font-bold text-brand mt-6 tracking-wide">Certificate of Competency</h1>
          <p className="text-center mt-8">This certifies that</p>
          <p className="cert-line" />
          <p className="text-center">of Class ____________ has <b>demonstrated</b> the following skills in</p>
          <p className="text-center text-2xl font-bold mt-2">{course.name}</p>
          <table className="w-full mt-6 text-sm border-collapse">
            <thead><tr><th className="border p-2 text-left">Competency</th><th className="border p-2 w-32">Demonstrated (✓)</th><th className="border p-2 w-40">Level</th></tr></thead>
            <tbody>{course.modules.map((m) => <tr key={m}><td className="border p-2">{m}</td><td className="border p-2" /><td className="border p-2 text-xs text-gray-500">Developing / Proficient / Advanced</td></tr>)}</tbody>
          </table>
          <p className="text-xs text-gray-600 mt-3">Issued only for skills shown in assessed projects and portfolio evidence, not for attendance alone.</p>
          <div className="flex justify-between mt-16 text-sm"><span>__________________<br />Teacher</span><span>__________________<br />Date</span><span>__________________<br />Principal</span></div>
        </div>
      </div>
    </div>
  )
}
