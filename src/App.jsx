// 주소(URL) ↔ 페이지 컴포넌트 연결표
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PracticeListPage from './pages/PracticeListPage'
import PracticeDetailPage from './pages/PracticeDetailPage'
import PracticeNewPage from './pages/PracticeNewPage'
import PracticeEditPage from './pages/PracticeEditPage'
import RepertoirePage from './pages/RepertoirePage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/practices" element={<PracticeListPage />} />
        <Route path="/practices/new" element={<PracticeNewPage />} />
        <Route path="/practices/:id" element={<PracticeDetailPage />} />
        <Route path="/practices/:id/edit" element={<PracticeEditPage />} />
        <Route path="/repertoire" element={<RepertoirePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
