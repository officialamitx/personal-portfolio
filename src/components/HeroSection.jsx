import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Bell,
  Boxes,
  Crosshair,
  GraduationCap,
  MapPin,
  Play,
  Radio,
  ShoppingBag,
  UserRound,
} from 'lucide-react'
import { site } from '../data/site'
import { skills } from '../data/skills'
import { projects } from '../data/projects'
import { scrollToSection } from '../hooks/useMediaQuery'
import { gsap } from '../lib/gsap'

const Scene3D = lazy(() => import('./Scene3D'))

const DEPLOYMENT_ROWS = [
  { label: 'LOADOUT', value: `${skills.length.toString().padStart(2, '0')}/${skills.length.toString().padStart(2, '0')}` },
  { label: 'MISSIONS', value: projects.length.toString().padStart(2, '0') },
  { label: 'EXPERIENCE', value: site.education },
]

const QUICK_LINKS = [
  { id: 'inventory', label: 'WORKSHOP', icon: Boxes },
  { id: 'missions', label: 'MISSIONS', icon: Crosshair },
  { id: 'experience', label: 'EXPERIENCE', icon: GraduationCap },
  { id: 'contact', label: 'CONTACT', icon: Radio },
]

export default function HeroSection({ quality, reducedMotion, onSceneReady }) {
  const sectionRef = useRef(null)
  const flashRef = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.02,
    })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  const deploy = () => {
    if (reducedMotion) {
      scrollToSection('profile')
      return
    }
    gsap
      .timeline()
      .to(flashRef.current, { opacity: 0.22, duration: 0.16, ease: 'power1.out' })
      .to(flashRef.current, { opacity: 0, duration: 0.6, ease: 'power2.inOut' })
      .add(() => scrollToSection('profile'), 0.12)
  }

  return (
    <section
      id="lobby"
      ref={sectionRef}
      className="lobby-screen relative min-h-[100svh] w-full overflow-hidden"
      aria-label="Lobby — introduction"
    >
      <div className="lobby-scene absolute inset-0 z-0" aria-hidden="true">
        <div className="lobby-photo">
          <img
            src="/images/lobby/lobby-bg.webp"
            alt=""
            width="1920"
            height="1080"
            fetchPriority="high"
            decoding="async"
            draggable="false"
          />
        </div>
        <Suspense fallback={null}>
          <Scene3D
            onReady={onSceneReady}
            quality={quality}
            reducedMotion={reducedMotion}
            active={inView}
          />
        </Suspense>
      </div>
      <div className="lobby-atmosphere pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="lobby-ground-glow pointer-events-none absolute inset-x-0 bottom-0 z-[1]" aria-hidden="true" />

      <div className="lobby-grid relative z-10 mx-auto w-full max-w-[1600px] px-3 sm:px-5 lg:px-8">
        <div className="lobby-stage">
          <aside className="lobby-player" aria-label="Player profile">
            <div className="lobby-player-kicker"><span className="lobby-kicker-line" /> PLAYER</div>
            <h1 className="lobby-player-name">{site.name}<span>.</span></h1>
            <p className="lobby-player-role">{site.role}</p>
            <p className="lobby-player-copy">
              Building high-performance websites and interactive digital experiences with React, WordPress, PHP, Python and Django. Bringing 1 year of SEO experience and a developer&apos;s mindset to every project.
            </p>
            <div className="lobby-player-status">
              <span className="lobby-live-dot" /> {site.status}
            </div>
            <div className="lobby-player-facts">
              <span><MapPin size={13} /> {site.location}</span>
              <span><UserRound size={13} /> {site.experience} </span>
            </div>
          </aside>

          <div className="lobby-center" aria-hidden="true" />

          <aside className="lobby-stats" aria-label="Lobby events and loadout">
            <button type="button" onClick={() => scrollToSection('experience')} className="lobby-promo-card">
              <span className="lobby-promo-icon"><GraduationCap size={18} /></span>
              <span><span className="lobby-card-eyebrow">CAREER FILE</span><strong>EDUCATION &amp; EXPERIENCE</strong></span>
              <ArrowUpRight size={15} />
            </button>
            <div className="lobby-loadout-card">
              <div className="lobby-loadout-heading"><span><ShoppingBag size={14} /> LOADOUT</span><span className="lobby-ready"><i /> READY</span></div>
              {DEPLOYMENT_ROWS.map((row) => (
                <div className="lobby-loadout-row" key={row.label}><span>{row.label}</span><strong>{row.value}</strong></div>
              ))}
              <button type="button" onClick={() => scrollToSection('missions')} className="lobby-card-link">OPEN MISSION BOARD <ArrowUpRight size={13} /></button>
            </div>
          </aside>
        </div>

        <footer className="lobby-bottom">
          <div className="lobby-start-group">
            <button type="button" onClick={deploy} className="lobby-start-button">
              <Play size={18} fill="currentColor" /><span>START</span>
            </button>
          </div>
          <nav className="lobby-quick-nav" aria-label="Lobby sections">
            {QUICK_LINKS.map((item) => (
              <button key={item.id} type="button" onClick={() => scrollToSection(item.id)}>
                <item.icon size={16} aria-hidden="true" /><span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className="lobby-bottom-status"><Bell size={14} /><span>COMMS OPEN</span><span className="lobby-live-dot" /></div>
        </footer>
      </div>

      <div ref={flashRef} className="pointer-events-none fixed inset-0 z-[65] bg-amber opacity-0" aria-hidden="true" />
    </section>
  )
}
