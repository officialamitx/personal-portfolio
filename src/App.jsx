import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import PlayerProfile from './components/PlayerProfile'
import Inventory from './components/Inventory'
import MissionSection from './components/MissionSection'
import ExperienceSection from './components/ExperienceSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { useMediaQuery, scrollToSection } from './hooks/useMediaQuery'
import { NavigationProvider, useNavigation } from './navigation'
import { site } from './data/site'

const TICKER = [
  'REACT.JS',
  'THREE.JS',
  'JAVASCRIPT',
  'WORDPRESS',
  'PHP',
  'PYTHON',
  'DJANGO',
  'MYSQL',
  'TAILWIND CSS',
  'SEO',
]

const STANDALONE_PAGES = {
  profile: PlayerProfile,
  inventory: Inventory,
  missions: MissionSection,
  experience: ExperienceSection,
  contact: ContactSection,
}

function Ticker() {
  return (
    <div className="marquee relative overflow-hidden border-y border-olive-400/12 bg-base-900/50 py-3.5" aria-hidden="true">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {TICKER.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center gap-6 px-6">
                <span className="font-display text-sm uppercase tracking-[0.22em] text-olive-300/45">{item}</span>
                <span className="h-1 w-1 rotate-45 bg-signal/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-base-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-base-950 to-transparent" />
    </div>
  )
}

function AppShell() {
  const { route } = useNavigation()
  const [sceneReady, setSceneReady] = useState(() => route !== 'lobby')
  const [booted, setBooted] = useState(() => route !== 'lobby')
  const [lowPower] = useState(() => {
    if (typeof navigator === 'undefined') return false
    const cores = navigator.hardwareConcurrency || 8
    const memory = navigator.deviceMemory || 8
    return cores <= 2 || memory <= 2
  })

  const isMobile = useMediaQuery('(max-width: 767px)')
  const prefersReduced = useReducedMotion()
  const reducedMotion = Boolean(prefersReduced)
  const quality = isMobile || lowPower ? 'low' : 'high'
  const Page = STANDALONE_PAGES[route]
  const pageLabel = site.nav.find((item) => item.id === route)?.label ?? 'PAGE'

  const handleSceneReady = useCallback(() => setSceneReady(true), [])
  const handleEnter = useCallback(() => setBooted(true), [])

  // Lock the page while the boot sequence is on screen.
  useEffect(() => {
    document.body.classList.toggle('is-loading', !booted)
    return () => document.body.classList.remove('is-loading')
  }, [booted])

  // Safety valve: never trap the visitor behind the loader if WebGL or the
  // HDRI stalls on a slow connection.
  useEffect(() => {
    const timer = setTimeout(() => setSceneReady(true), 6500)
    return () => clearTimeout(timer)
  }, [])

  // Legacy hash links still work on the home page, which keeps every section.
  useEffect(() => {
    if (!booted || route !== 'lobby') return
    const hash = window.location.hash.replace('#', '')
    if (!hash) return
    const target = hash === 'achievements' ? 'experience' : hash
    const timer = setTimeout(() => scrollToSection(target), 260)
    return () => clearTimeout(timer)
  }, [booted, route])

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-base-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:border focus:border-signal focus:bg-signal focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:uppercase focus:tracking-[0.18em] focus:text-base-950"
      >
        Skip to content
      </a>

      <AnimatePresence>
        {!booted && <LoadingScreen sceneReady={sceneReady} onEnter={handleEnter} />}
      </AnimatePresence>

      <CustomCursor />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <Navbar booted={booted} />

      <main id="main-content" className="flex-1">
        {route === 'lobby' ? (
          <>
            <HeroSection
              quality={quality}
              reducedMotion={reducedMotion}
              onSceneReady={handleSceneReady}
            />
            <PlayerProfile />
            <Inventory />
            <MissionSection />
            <ExperienceSection />
            <Ticker />
            <ContactSection />
          </>
        ) : Page ? (
          <div key={route} className="page-standalone page-enter">
            <h1 className="sr-only">{pageLabel}</h1>
            <Page />
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <NavigationProvider>
      <AppShell />
    </NavigationProvider>
  )
}