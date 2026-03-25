import React, { useEffect, useState } from 'react'
import assets from '../assets/assets'
import { Link } from 'react-router-dom';

const Hero = () => {
  const [shouldPlayVideo, setShouldPlayVideo] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncHeroMedia = () => {
      const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData
      setShouldPlayVideo(desktopQuery.matches && !reducedMotionQuery.matches && !saveData)
    }

    syncHeroMedia()
    desktopQuery.addEventListener('change', syncHeroMedia)
    reducedMotionQuery.addEventListener('change', syncHeroMedia)

    return () => {
      desktopQuery.removeEventListener('change', syncHeroMedia)
      reducedMotionQuery.removeEventListener('change', syncHeroMedia)
    }
  }, [])

  return (
    <section id="hero" className="hero-overlap relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black dark:bg-gray-900">
      {/* Background Video */}
      <div className="absolute inset-0">
        {shouldPlayVideo ? (
          <video
            key={assets.hero_video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={assets.hero_img}
            className="absolute inset-0 w-full h-full object-cover brightness-75"
          >
            <source src={assets.hero_video} type="video/mp4" />
          </video>
        ) : (
          <img
            src={assets.hero_img}
            alt="Hero background"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover brightness-75"
          />
        )}
      </div>

      {/* Gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-transparent" />

      {/* Main Content - Left Aligned for Modern UI */}
      <div className="relative z-20 w-full px-8 md:px-16 lg:px-24">
        <div className="max-w-5xl">
          {/* Headline - Large, Bold, Impactful */}
          <h1
            className="mb-8 font-bold tracking-tight text-white"
            style={{ 
              fontSize: 'clamp(2.75rem, 6vw, 5.5rem)', 
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
              textShadow: '0 2px 20px rgba(0, 0, 0, 0.5)'
            }}
          >
            Enterprise Knowledge.
            <br />
            <span className="text-blue-400">Delivered Intelligently.</span>
          </h1>

          {/* Subheadline - Elegant spacing and size */}
          <p
            className="mb-12 text-xl md:text-2xl leading-relaxed text-gray-100 max-w-2xl"
            style={{ 
              textShadow: '0 1px 10px rgba(0, 0, 0, 0.5)',
              fontWeight: '400'
            }}
          >
            Access premium business insights, reports, and executive webinars — instantly.
          </p>

          {/* CTA Button */}
          <div>
            <Link 
              to="/explore" 
              className="btn btn-primary btn-xl inline-flex items-center gap-3 shadow-2xl hover:shadow-blue-500/50 transition-all duration-300"
              style={{
                fontSize: '1.125rem',
                padding: '1.25rem 3rem',
                borderRadius: '0.75rem'
              }}
            >
              Explore Resources
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Element - Subtle, professional */}
      <img
        src={assets.bgImage1} 
        alt="" 
        loading="lazy"
        decoding="async"
        className="absolute z-10 right-0 bottom-0 w-64 lg:w-80 pointer-events-none opacity-10 dark:opacity-5" 
      />
    </section>
  )
}

export default Hero
