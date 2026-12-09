import { NavLink, Outlet } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import logo from '../assets/branding/atss-logo.jpg'
import { db } from '../lib/db'

const links = [
  ['/', 'Dashboard'], ['/topics', 'Topics'], ['/diary', 'Teacher Diary'], ['/questions', 'Question Bank'], ['/papers', 'Exam Papers'], ['/teachers', 'Teachers'], ['/setup', 'School Setup'], ['/settings', 'Settings & Backup'],
] as const

export default function Layout() {
  const school = useLiveQuery(() => db.settings.get('schoolName'))?.value || 'Al-Tarbiyyah School System, Haripur'
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-ink text-white border-b-4 border-brand print:hidden">
        <div className="mx-auto max-w-6xl flex items-center gap-4 p-4">
          {/* Official ATSS logo, used unchanged */}
          <img src={logo} alt="Al-Tarbiyyah School System logo" className="h-14 w-auto bg-white rounded" />
          <div>
            <h1 className="text-xl font-bold">ATSS AI Academic Engine</h1>
            <p className="text-sm text-gray-300">{school}</p>
          </div>
        </div>
        <nav className="mx-auto max-w-6xl flex gap-1 px-4 overflow-x-auto">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `px-3 py-2 text-sm rounded-t whitespace-nowrap ${isActive ? 'bg-white text-ink font-semibold' : 'text-gray-200 hover:bg-white/10'}`}>{label}</NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl w-full flex-1 p-4 md:p-6"><Outlet /></main>
      <footer className="text-center text-xs text-gray-500 p-4 print:hidden">Data is saved on this computer only. Use Settings & Backup to keep a copy.</footer>
    </div>
  )
}
