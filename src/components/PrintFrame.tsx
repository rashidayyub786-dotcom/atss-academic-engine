import type { ReactNode } from 'react'
import logo from '../assets/branding/atss-logo.jpg'

/** A4 page frame with school header. Use the browser's Print / Save as PDF. */
export default function PrintFrame({ schoolName, title, meta, draft, toolbar, children }: {
  schoolName: string; title: string; meta: [string, string][]; draft?: boolean; toolbar?: ReactNode; children: ReactNode
}) {
  return (
    <div className="print-root bg-gray-200 min-h-screen py-6 print:bg-white print:py-0">
      <div className="print:hidden mx-auto mb-4 flex gap-2 flex-wrap justify-center text-sm">
        {toolbar}
        <button className="px-3 py-2 rounded bg-brand text-white" onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      {draft && <p className="print:hidden text-center text-sm text-amber-800 mb-2">This is a draft. Approve it before final printing.</p>}
      <div className="a4-sheet">
        <header className="a4-header">
          <img src={logo} alt="School logo" />
          <div>
            <div className="a4-school">{schoolName}</div>
            <div className="a4-title">{title}{draft && <span className="a4-draft"> DRAFT</span>}</div>
          </div>
        </header>
        <table className="a4-meta"><tbody><tr>{meta.map(([k, v]) => <td key={k}><b>{k}:</b> {v}</td>)}</tr></tbody></table>
        {children}
      </div>
    </div>
  )
}
