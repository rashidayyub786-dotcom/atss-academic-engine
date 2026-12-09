import logo from './assets/branding/atss-logo.jpg'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-ink text-white border-b-4 border-brand">
        <div className="mx-auto max-w-6xl flex items-center gap-4 p-4">
          {/* Official ATSS logo, used unchanged */}
          <img src={logo} alt="Al-Tarbiyyah School System logo" className="h-14 w-auto bg-white rounded" />
          <div>
            <h1 className="text-xl font-bold">ATSS AI Academic Engine</h1>
            <p className="text-sm text-gray-300">Al-Tarbiyyah School System, Haripur</p>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl flex-1 p-6">
        <h2 className="text-2xl font-semibold text-brand">Welcome</h2>
        <p className="mt-2">Phase 0 foundation is in place. Login, school setup and topic-based lesson generation arrive in the next phases.</p>
      </main>
      <footer className="text-center text-xs text-gray-500 p-4">© ATSS AI Academic Engine</footer>
    </div>
  )
}
