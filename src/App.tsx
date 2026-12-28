import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import ConsentBar from './components/ConsentBar'
import Home from './pages/Home'
import Orion from './pages/Orion'
import Drifthub from './pages/Drifthub'
import Change from './pages/Change'
import NotFound from './pages/NotFound'
import { lazy, Suspense } from 'react'

// Development only: the page the case-study cover images are captured from
const Covers = import.meta.env.DEV ? lazy(() => import('./pages/Covers')) : null

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/orion" element={<Orion />} />
        <Route path="/drifthub" element={<Drifthub />} />
        <Route path="/change" element={<Change />} />
        {Covers && <Route path="/covers" element={<Suspense fallback={null}><Covers /></Suspense>} />}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ConsentBar />
    </BrowserRouter>
  )
}
