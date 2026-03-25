import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Toaster } from 'react-hot-toast'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoutes from './utils/ProtectedRoutes'

const ExplorePage = lazy(() => import('./components/ExplorePage'))
const ContactUs = lazy(() => import('./components/ContactUs'))
const Footer = lazy(() => import('./components/Footer'))
const ExploreAll = lazy(() => import('./components/ExploreAll'))
const AssetsPage = lazy(() => import('./components/AssetsPage'))
const ResourceDetail = lazy(() => import('./components/ResourceDetail'))
const AddBlog = lazy(() => import('./components/AddBlog'))
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'))
const PublishWhitepaper = lazy(() => import('./components/publish/PublishWhitepaper'))
const PublishWebinar = lazy(() => import('./components/publish/PublishWebinar'))
const PublishReport = lazy(() => import('./components/publish/PublishReport'))
const PublishEbook = lazy(() => import('./components/publish/PublishEbook'))
const LatestResources = lazy(() => import('./components/LatestResources'))
const Unsubscribe = lazy(() => import('./components/Unsubscribe'))
const DoNotSellMyData = lazy(() => import('./components/DoNotSellMyData'))
const ViewerInbox = lazy(() => import('./components/ViewerInbox'))
const About = lazy(() => import('./components/About'))
const Login = lazy(() => import('./components/Login'))

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme')
  if (saved === 'dark' || saved === 'light') return saved
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

const setFaviconLinks = (href) => {
  const head = document.head

  head
    .querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]')
    .forEach((node) => node.remove())

  const iconLink = document.createElement('link')
  iconLink.id = 'app-favicon'
  iconLink.rel = 'icon'
  iconLink.type = 'image/x-icon'
  iconLink.href = href

  const shortcutIconLink = document.createElement('link')
  shortcutIconLink.id = 'app-shortcut-favicon'
  shortcutIconLink.rel = 'shortcut icon'
  shortcutIconLink.type = 'image/x-icon'
  shortcutIconLink.href = href

  const appleTouchIconLink = document.createElement('link')
  appleTouchIconLink.id = 'app-apple-touch-icon'
  appleTouchIconLink.rel = 'apple-touch-icon'
  appleTouchIconLink.href = href

  head.appendChild(iconLink)
  head.appendChild(shortcutIconLink)
  head.appendChild(appleTouchIconLink)
}

const AppLayout = () => {
  const [theme, setTheme] = useState(getInitialTheme)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [showCustomCursor, setShowCustomCursor] = useState(false)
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
    const href = isResourceRoute ? '/resource-favicon.ico?v=resource' : '/favicon.ico?v=main'
    setFaviconLinks(href)
  }, [location.pathname])

  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  // Refs for custom cursor position tracking 
  const mouse = useRef({x: 0, y: 0})
  const position = useRef({x: 0, y: 0})

  useEffect(() => {
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncCursorMode = () => {
      setShowCustomCursor(mediaQuery.matches && !prefersReducedMotion.matches)
    }

    syncCursorMode()
    mediaQuery.addEventListener('change', syncCursorMode)
    prefersReducedMotion.addEventListener('change', syncCursorMode)

    return () => {
      mediaQuery.removeEventListener('change', syncCursorMode)
      prefersReducedMotion.removeEventListener('change', syncCursorMode)
    }
  }, [])

  useEffect(() => {
    if (!showCustomCursor) return undefined

    const handelMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    document.addEventListener('mousemove', handelMouseMove)

    let rafId

    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1
      position.current.y += (mouse.current.y - position.current.y) * 0.1

      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3D(${mouse.current.x -6}px, ${mouse.current.y -6}px, 0)`
        outlineRef.current.style.transform = `translate3D(${position.current.x -20}px, ${position.current.y -20}px, 0)`
      }
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    return() => {
      document.removeEventListener('mousemove', handelMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [showCustomCursor])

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
              <Suspense fallback={null}>
                <LatestResources />
                <ExplorePage />
              </Suspense>
            </>
          } />
          <Route path="/about" element={<Suspense fallback={null}><About /></Suspense>} />
          <Route path="/login" element={<Suspense fallback={null}><Login /></Suspense>} />
          <Route path="add-blog" element={<Suspense fallback={null}><ProtectedRoutes><AddBlog /></ProtectedRoutes></Suspense>} />
          <Route path="/publish/whitepaper" element={<Suspense fallback={null}><ProtectedRoutes><PublishWhitepaper /></ProtectedRoutes></Suspense>} />
          <Route path="/publish/webinar" element={<Suspense fallback={null}><ProtectedRoutes><PublishWebinar /></ProtectedRoutes></Suspense>} />
          <Route path="/publish/report" element={<Suspense fallback={null}><ProtectedRoutes><PublishReport /></ProtectedRoutes></Suspense>} />
          <Route path="/publish/ebook" element={<Suspense fallback={null}><ProtectedRoutes><PublishEbook /></ProtectedRoutes></Suspense>} />
          <Route path="/explore" element={<Suspense fallback={null}><ExploreAll /></Suspense>} />
          <Route path="/assets/:assetType" element={<Suspense fallback={null}><AssetsPage /></Suspense>} />
          <Route path="/resource/:resourceId" element={<Suspense fallback={null}><ResourceDetail /></Suspense>} />
          <Route path="/privacy-policy" element={<Suspense fallback={null}><PrivacyPolicy /></Suspense>} />
          <Route path="/unsubscribe" element={<Suspense fallback={null}><Unsubscribe /></Suspense>} />
          <Route path="/do-not-sell-my-data" element={<Suspense fallback={null}><DoNotSellMyData /></Suspense>} />
          <Route path="/viewer-inbox" element={<Suspense fallback={null}><ProtectedRoutes><ViewerInbox /></ProtectedRoutes></Suspense>} />
        </Routes>
        {!isResourceDetailPage && (
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        )}
        <ScrollToTop />
        
        {/* Contact Modal */}
        {isContactModalOpen && (
          <Suspense fallback={null}>
            <ContactUs isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
          </Suspense>
        )}

        {/* Custom Cursor Ring */}
        {showCustomCursor && (
          <>
            <div
              ref={outlineRef}
              className="custom-cursor custom-cursor-outline fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999]"
              style={{ transition: 'transform 0.1s ease-out' }}
            />
            {/* Custom Cursor Dot */}
            <div
              ref={dotRef}
              className="custom-cursor custom-cursor-dot fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-[9999]"
            />
          </>
        )}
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
