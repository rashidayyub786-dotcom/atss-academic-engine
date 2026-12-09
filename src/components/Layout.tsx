import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Menu, X } from 'lucide-react'
import logo from '../assets/branding/atss-logo.jpg'
import { db } from '../lib/db'
import { MOBILE_MAIN, NAV } from './nav'

export default function Layout() {
  const school = useLiveQuery(() => db.settings.get('schoolName'))?.value || 'Al-Tarbiyyah School System, Haripur'
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const current = NAV.find((n) => (n.to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(n.to)))

  return (
    <div className="app-bg min-h-screen md:flex">
      {/* Sidebar: computer */}
      <aside className="hidden md:flex md:flex-col w-64 shrink-0 sticky top-0 h-screen bg-ink text-white sidebar-glow print:hidden">
        <div className="flex items-center gap-3 p-5 border-b border-white/10">
          {/* Official ATSS logo, used unchanged */}
          <img src={logo} alt="Al-Tarbiyyah School System logo" className="h-12 w-12 object-contain bg-white rounded-xl p-0.5 shadow-lg shadow-brand/30" />
          <div><h1 className="font-bold leading-tight">ATSS AI Academic Engine</h1><p className="text-[11px] text-gray-400 leading-tight">{school}</p></div>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-item ${isActive ? 'nav-active' : ''}`}><Icon size={18} />{label}</NavLink>))}
        </nav>
        <p className="p-4 text-[11px] text-gray-500">Powered by Claude · data stays on this computer</p>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar: mobile */}
        <header className="md:hidden sticky top-0 z-20 bg-ink/95 backdrop-blur text-white flex items-center gap-3 px-4 py-3 border-b-2 border-brand print:hidden">
          <img src={logo} alt="Al-Tarbiyyah School System logo" className="h-9 w-9 object-contain bg-white rounded-lg" />
          <div className="flex-1 min-w-0"><h1 className="font-bold text-sm truncate">ATSS AI Academic Engine</h1><p className="text-[11px] text-gray-400 truncate">{current?.label ?? school}</p></div>
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="p-2 rounded-lg bg-white/10"><Menu size={20} /></button>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-8 pb-24 md:pb-8"><Outlet /></main>
        <footer className="hidden md:block text-center text-xs text-gray-500 p-4 print:hidden">Data is saved on this computer only. Use Settings & Backup to keep a copy.</footer>
      </div>

      {/* Bottom bar: mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-white/90 backdrop-blur border-t border-gray-200 grid grid-cols-5 print:hidden">
        {NAV.filter((n) => MOBILE_MAIN.includes(n.to)).map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex flex-col items-center gap-0.5 py-2 text-[10px] ${isActive ? 'text-brand font-semibold' : 'text-gray-600'}`}><Icon size={20} />{label.split(' ')[0]}</NavLink>))}
        <button onClick={() => setOpen(true)} className="flex flex-col items-center gap-0.5 py-2 text-[10px] text-gray-600"><Menu size={20} />Menu</button>
      </nav>

      {/* Full menu sheet: mobile */}
      {open && (
        <div className="md:hidden fixed inset-0 z-30 bg-ink/70 backdrop-blur-sm flex items-end" onClick={() => setOpen(false)}>
          <div className="w-full bg-white rounded-t-3xl p-5 pb-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h2 className="font-bold text-lg">Menu</h2><button aria-label="Close menu" onClick={() => setOpen(false)} className="p-2 rounded-lg bg-gray-100"><X size={18} /></button></div>
            <div className="grid grid-cols-3 gap-3">
              {NAV.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `tile3d flex flex-col items-center text-center gap-2 p-3 rounded-2xl text-xs font-medium ${isActive ? 'bg-brand text-white' : 'bg-gray-50 text-ink'}`}>
                  <Icon size={24} />{label}</NavLink>))}
            </div>
          </div>
        </div>)}
    </div>
  )
}
