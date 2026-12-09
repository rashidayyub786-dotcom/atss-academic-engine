import { KeyRound, BarChart3, Library as LibraryIcon, BookOpen, GraduationCap, Trophy, ClipboardList, FileQuestion, FileText, LayoutDashboard, NotebookPen, Settings, School, Users } from 'lucide-react'

export const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, desc: 'Progress at a glance' },
  { to: '/library', label: 'Lesson Library', icon: LibraryIcon, desc: 'Open ready lessons' },
  { to: '/topics', label: 'My Topics', icon: BookOpen, desc: 'Topics in use, dates' },
  { to: '/progress', label: 'Content Progress', icon: BarChart3, desc: 'Ready and verified lessons' },
  { to: '/diary', label: 'Teacher Diary', icon: NotebookPen, desc: 'What was taught' },
  { to: '/questions', label: 'Question Bank', icon: FileQuestion, desc: 'Questions with answers' },
  { to: '/papers', label: 'Exam Papers', icon: FileText, desc: 'Papers A/B/C/D + keys' },
  { to: '/board', label: 'Board Prep (9–10)', icon: Trophy, desc: 'Revision plans, model papers' },
  { to: '/academy', label: 'AI & Skills Academy', icon: GraduationCap, desc: 'AI pathway, digital skills' },
  { to: '/teachers', label: 'Teachers', icon: Users, desc: 'WhatsApp & assignments' },
  { to: '/users', label: 'Users & Roles', icon: KeyRound, desc: 'Staff logins' },
  { to: '/setup', label: 'School Setup', icon: School, desc: 'Profile, years, classes' },
  { to: '/settings', label: 'Settings & Backup', icon: Settings, desc: 'Backup and restore' },
] as const

/** Bottom bar on mobile: the four most used + Menu. */
export const MOBILE_MAIN = ['/', '/library', '/diary', '/papers']
export { ClipboardList }
