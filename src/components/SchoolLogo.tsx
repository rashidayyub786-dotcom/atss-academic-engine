import { useLiveQuery } from 'dexie-react-hooks'
import atssLogo from '../assets/branding/atss-logo.jpg'
import { db } from '../lib/db'
import { currentSchool } from '../lib/tenancy'

/** The school's own uploaded logo; for ATSS, the official logo is used unchanged. */
export default function SchoolLogo({ className = '', alt }: { className?: string; alt?: string }) {
  const custom = useLiveQuery(() => db.settings.get('schoolLogo'))?.value
  const s = currentSchool()
  if (custom) return <img src={custom} alt={alt ?? `${s.name} logo`} className={className} />
  if (s.official) return <img src={atssLogo} alt={alt ?? 'Al-Tarbiyyah School System logo'} className={className} />
  const initials = s.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase()
  return <div aria-label={`${s.name} logo`} className={`${className} flex items-center justify-center font-bold text-brand`}>{initials}</div>
}
