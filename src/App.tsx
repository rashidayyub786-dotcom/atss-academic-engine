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

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="setup" element={<Setup />} />
          <Route path="settings" element={<Settings />} />
          <Route path="topics" element={<Topics />} />
          <Route path="topics/:id" element={<TopicView />} />
          <Route path="docs/:id" element={<DocView />} />
          <Route path="diary" element={<Diary />} />
        </Route>
        <Route path="print/doc/:id" element={<PrintDoc />} />
        <Route path="print/diary" element={<PrintDiary />} />
      </Routes>
    </HashRouter>
  )
}
