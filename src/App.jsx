import React, { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Statistics from './components/Statistics'
import ContactUs from './components/ContactUs'
import About from './components/About'
import Login from './components/Login'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ExplorePage from './components/ExplorePage'
import ExploreAll from './components/ExploreAll'
import AssetsPage from './components/AssetsPage'
import ResourceDetail from './components/ResourceDetail'
import AddBlog from './components/AddBlog'
import PrivacyPolicy from './components/PrivacyPolicy'
import PublishWhitepaper from './components/publish/PublishWhitepaper'
import PublishWebinar from './components/publish/PublishWebinar'
import PublishReport from './components/publish/PublishReport'
import PublishEbook from './components/publish/PublishEbook'
import ProtectedRoutes from './utils/ProtectedRoutes'
import LatestResources from './components/LatestResources'
import Unsubscribe from './components/Unsubscribe'
import DoNotSellMyData from './components/DoNotSellMyData'
import ViewerInbox from './components/ViewerInbox'

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme')
  if (saved === 'dark' || saved === 'light') return saved
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

const AppLayout = () => {
  const [theme, setTheme] = useState(getInitialTheme)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const location = useLocation()
  const isResourceDetailPage = location.pathname.startsWith('/resource/')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname, location.search])

  useEffect(() => {
    const isResourceRoute = location.pathname.startsWith('/resource/')
    const href = isResourceRoute ? '/resource-favicon.ico?v=resource' : '/favicon-b2breports.svg?v=main'
    const type = isResourceRoute ? 'image/x-icon' : 'image/svg+xml'

    const iconLink = document.getElementById('app-favicon')
    const shortcutIconLink = document.getElementById('app-shortcut-favicon')

    if (iconLink) {
      iconLink.setAttribute('href', href)
      iconLink.setAttribute('type', type)
    }

    if (shortcutIconLink) {
      shortcutIconLink.setAttribute('href', href)
      shortcutIconLink.setAttribute('type', type)
    }
  }, [location.pathname])

  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  // Refs for custom cursor position tracking 
  const mouse = useRef({x: 0, y: 0})
  const position = useRef({x: 0, y: 0})

  useEffect(() => {
    const handelMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    document.addEventListener('mousemove', handelMouseMove)

    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1
      position.current.y += (mouse.current.y - position.current.y) * 0.1

      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3D(${mouse.current.x -6}px, ${mouse.current.y -6}px, 0)`
        outlineRef.current.style.transform = `translate3D(${position.current.x -20}px, ${position.current.y -20}px, 0)`
      }
      requestAnimationFrame(animate)
    }
    animate()

    return() => {
      document.removeEventListener('mousemove', handelMouseMove)
    }
  },[])

  return (
    <div className={`relative bg-gray-50 dark:bg-gray-950 transition-colors overflow-hidden${!isResourceDetailPage ? ' site-content' : ''}`}>
        <Toaster />
        {!isResourceDetailPage && (
          <Navbar theme={theme} setTheme={setTheme} onContactClick={() => setIsContactModalOpen(true)} />
        )}
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              {/* <TrustedBy />
              <Services />
              <Reviews />
              <Statistics /> */}
              <LatestResources />
              <ExplorePage />
            </>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="add-blog" element={<ProtectedRoutes><AddBlog /></ProtectedRoutes>} />
          <Route path="/publish/whitepaper" element={<ProtectedRoutes><PublishWhitepaper /></ProtectedRoutes>} />
          <Route path="/publish/webinar" element={<ProtectedRoutes><PublishWebinar /></ProtectedRoutes>} />
          <Route path="/publish/report" element={<ProtectedRoutes><PublishReport /></ProtectedRoutes>} />
          <Route path="/publish/ebook" element={<ProtectedRoutes><PublishEbook /></ProtectedRoutes>} />
          <Route path="/explore" element={<ExploreAll />} />
          <Route path="/assets/:assetType" element={<AssetsPage />} />
          <Route path="/resource/:resourceId" element={<ResourceDetail />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/do-not-sell-my-data" element={<DoNotSellMyData />} />
          <Route path="/viewer-inbox" element={<ProtectedRoutes><ViewerInbox /></ProtectedRoutes>} />
        </Routes>
        {!isResourceDetailPage && (
          <Footer />
        )}
        <ScrollToTop />
        
        {/* Contact Modal */}
        <ContactUs isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />

        {/* Custom Cursor Ring */}
        <div ref={outlineRef} className="fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999" 
        style={{transition: 'transform 0.1s ease-out'}}>
        </div>
        {/* Custom Cursor Dot */}
        <div ref={dotRef}  className="fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-[9999]"></div>
      </div>
    )
  }

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
