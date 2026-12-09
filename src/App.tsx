import Library from './pages/Library'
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
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="setup" element={<Setup />} />
          <Route path="settings" element={<Settings />} />
          <Route path="library" element={<Library />} />
          <Route path="progress" element={<ContentProgress />} />
          <Route path="topics" element={<Topics />} />
          <Route path="topics/:id" element={<TopicView />} />
          <Route path="docs/:id" element={<DocView />} />
          <Route path="diary" element={<Diary />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="questions" element={<QuestionBank />} />
          <Route path="papers" element={<Papers />} />
          <Route path="academy" element={<Academy />} />
          <Route path="board" element={<BoardPrep />} />
          <Route path="report/:data" element={<ReportImport />} />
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
