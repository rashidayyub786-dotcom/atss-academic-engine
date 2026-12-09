import { BookOpen, GraduationCap, Trophy, ClipboardList, FileQuestion, FileText, LayoutDashboard, NotebookPen, Settings, School, Users } from 'lucide-react'

export const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, desc: 'Progress at a glance' },
  { to: '/topics', label: 'Topics', icon: BookOpen, desc: 'Pick topics, prepare lessons' },
  { to: '/diary', label: 'Teacher Diary', icon: NotebookPen, desc: 'What was taught' },
  { to: '/questions', label: 'Question Bank', icon: FileQuestion, desc: 'Questions with answers' },
  { to: '/papers', label: 'Exam Papers', icon: FileText, desc: 'Papers A/B/C/D + keys' },
  { to: '/board', label: 'Board Prep (9–10)', icon: Trophy, desc: 'Revision plans, model papers' },
  { to: '/academy', label: 'AI & Skills Academy', icon: GraduationCap, desc: 'AI pathway, digital skills' },
  { to: '/teachers', label: 'Teachers', icon: Users, desc: 'WhatsApp & assignments' },
  { to: '/setup', label: 'School Setup', icon: School, desc: 'Classes, subjects, period' },
  { to: '/settings', label: 'Settings & Backup', icon: Settings, desc: 'Claude key, backup' },
] as const

/** Bottom bar on mobile: the four most used + Menu. */
export const MOBILE_MAIN = ['/', '/topics', '/diary', '/papers']
export { ClipboardList }
