import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Background from './Background.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import BanquetHall from './pages/BanquetHall.jsx'
import CulturalDance from './pages/CulturalDance.jsx'
import EventEntertainment from './pages/EventEntertainment.jsx'
import GraphicDesign from './pages/GraphicDesign.jsx'
import PhotoFramingPrinting from './pages/PhotoFramingPrinting.jsx'
import Photography from './pages/Photography.jsx'
import TentHouseEventServices from './pages/TentHouseEventServices.jsx'
import VehicleServices from './pages/VehicleServices.jsx'
import Blogs from './pages/Blogs.jsx'
import WeddingShoot from './pages/WeddingShoot.jsx'
import WeddingVideoEdit from './pages/WeddingVideoEdit.jsx'

const pages = [
  ['/', Home, 'SVMGroWin'],
  ['/banquet-hall', BanquetHall, 'Banquet Hall Booking Service'],
  ['/cultural-dance', CulturalDance, 'Cultural Dance & Entertainment Services'],
  ['/event-entertainment', EventEntertainment, 'Event Entertainment Services'],
  ['/graphic-design', GraphicDesign, 'Graphic Design'],
  ['/photo-framing-printing', PhotoFramingPrinting, 'SVM Photo Framing & Printing EOffice'],
  ['/photography', Photography, 'SVM Photography EOffice'],
  ['/tent-house-event-services', TentHouseEventServices, 'Premium Wedding & Event Management'],
  ['/vehicle-services', VehicleServices, 'Vehicle Services'],
  ['/blogs', Blogs, 'Blogs'],
  ['/wedding-shoot', WeddingShoot, 'SVM Wedding Shoot EOffice'],
  ['/wedding-video-edit', WeddingVideoEdit, 'SVM Wedding Video Edit EOffice'],
]

function PageEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    document.title = pages.find(([path]) => path === pathname)?.[2] ?? 'SVMGroWin'
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <Background />
      <Layout>
      <Routes>
        {pages.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<Home />} />
      </Routes>
      </Layout>
      <PageEffects />
    </BrowserRouter>
  )
}
