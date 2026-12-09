import Library from './pages/Library'
import Users from './pages/Users'
import AuthGate, { RequireStaff } from './components/AuthGate'
import ContentProgress from './pages/ContentProgress'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Setup from './pages/Setup'
import Settings from './pages/Settings'
import Topics from './pages/Topics'
import TopicView from './pages/TopicView'
import DocView from './pages/DocView'
import Diary from './pages/Diary'
import PrintDoc from './pages/PrintDoc'
import PrintDiary from './pages/PrintDiary'
import Teachers from './pages/Teachers'
import TeacherView from './pages/TeacherView'
import ReportImport from './pages/ReportImport'
import QuestionBank from './pages/QuestionBank'
import Papers from './pages/Papers'
import PrintPaper from './pages/PrintPaper'
import Academy from './pages/Academy'
import BoardPrep from './pages/BoardPrep'
import PrintCertificate from './pages/PrintCertificate'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AuthGate><Layout /></AuthGate>}>
          <Route index element={<Dashboard />} />
          <Route path="setup" element={<RequireStaff><Setup /></RequireStaff>} />
          <Route path="settings" element={<RequireStaff><Settings /></RequireStaff>} />
          <Route path="users" element={<RequireStaff><Users /></RequireStaff>} />
          <Route path="library" element={<Library />} />
          <Route path="progress" element={<RequireStaff><ContentProgress /></RequireStaff>} />
          <Route path="topics" element={<Topics />} />
          <Route path="topics/:id" element={<TopicView />} />
          <Route path="docs/:id" element={<DocView />} />
          <Route path="diary" element={<Diary />} />
          <Route path="teachers" element={<RequireStaff><Teachers /></RequireStaff>} />
          <Route path="questions" element={<QuestionBank />} />
          <Route path="papers" element={<Papers />} />
          <Route path="academy" element={<Academy />} />
          <Route path="board" element={<BoardPrep />} />
          <Route path="report/:data" element={<RequireStaff><ReportImport /></RequireStaff>} />
        </Route>
        <Route path="print/doc/:id" element={<PrintDoc />} />
        <Route path="print/diary" element={<PrintDiary />} />
        <Route path="t/:data" element={<TeacherView />} />
        <Route path="print/paper/:id" element={<PrintPaper />} />
        <Route path="print/certificate/:id" element={<PrintCertificate />} />
      </Routes>
    </HashRouter>
  )
}
