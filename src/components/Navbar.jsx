import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, Radio, X } from 'lucide-react'
import { site } from '../data/site'
import { useNavigation, shouldHandleRouteClick } from '../navigation'

function Logo({ compact = false }) {
  return (
    <span className="flex items-center gap-3">
      <span className="relative flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">
          <path d="M32 3 57 17v30L32 61 7 47V17Z" fill="rgba(201,242,75,0.06)" stroke="rgba(201,242,75,0.55)" strokeWidth="1.6" />
          <path d="M22 45 32 18l10 27M25.5 36h13" fill="none" stroke="#c9f24b" strokeWidth="2.4" strokeLinecap="square" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-1 w-1 rounded-full bg-signal" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl font-semibold uppercase tracking-[0.16em] text-sand">
          AMIT<span className="text-signal">.</span>
        </span>
        {!compact && (
          <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.3em] text-olive-400/70">
            PORTFOLIO
          </span>
        )}
      </span>
    </span>
  )
}

export default function Navbar({ booted }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)
  const menuCloseRef = useRef(null)
  const menuButtonRef = useRef(null)
  const previousFocus = useRef(null)
  const { route, navigate } = useNavigation()
  const active = route
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    previousFocus.current = menuButtonRef.current
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => menuCloseRef.current?.focus(), 40)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const focusable = menuRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = original
      window.removeEventListener('keydown', onKey)
      previousFocus.current?.focus?.()
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    navigate(id)
  }

  const onRouteClick = (event, id) => {
    if (!shouldHandleRouteClick(event)) return
    event.preventDefault()
    go(id)
  }

  return (
    <motion.header
      initial={false}
      animate={{ opacity: booted ? 1 : 0, y: booted ? 0 : -12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? 'bg-base-950/85 backdrop-blur-xl'
          : 'bg-gradient-to-b from-base-950/80 to-transparent'
      }`}
      aria-hidden={!booted}
      inert={!booted}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[74px]">
        <a
          href="/"
          onClick={(event) => onRouteClick(event, 'lobby')}
          className="group shrink-0 text-left"
          aria-label="Back to the lobby"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {site.nav.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(event) => onRouteClick(event, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  isActive ? 'text-signal' : 'text-olive-300/70 hover:text-sand'
                }`}
              >
                <span className="mr-1.5 text-[8px] text-olive-400/45">{item.index}</span>
                {item.label}
                <span
                  className={`absolute inset-x-2 -bottom-0.5 h-px origin-left bg-signal transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 border border-signal/20 bg-signal/[0.04] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-signal/90 xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-signal blink" />
            {site.status}
          </span>

          <a
            href="/contact"
            onClick={(event) => onRouteClick(event, 'contact')}
            aria-current={active === 'contact' ? 'page' : undefined}
            className="hidden items-center gap-2 border border-olive-400/25 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-olive-200 transition-colors hover:border-signal/60 hover:text-signal md:inline-flex"
          >
            <Radio size={12} />
            CONTACT
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center border border-olive-400/25 text-olive-200 transition-colors hover:border-signal/60 hover:text-signal lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <Menu size={17} />
          </button>
        </div>
      </div>

      <motion.div className="h-px origin-left bg-signal/70" style={{ scaleX: progress }} />

      {createPortal(
        <AnimatePresence>
          {open && (
          <motion.div
            ref={menuRef}
            id="mobile-nav"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-base-950/97 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_10%,rgba(78,100,50,0.28),transparent_60%)]" />
            <div className="absolute inset-0 bg-hud-grid bg-hud-grid opacity-20" />

            <div className="relative flex h-16 items-center justify-between px-5">
              <Logo compact />
              <button
                ref={menuCloseRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center border border-olive-400/25 text-olive-200 transition-colors hover:border-signal/60 hover:text-signal"
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="relative my-auto flex flex-col px-5 py-6" aria-label="Mobile">
              {site.nav.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={item.path}
                  onClick={(event) => onRouteClick(event, item.id)}
                  aria-current={active === item.id ? 'page' : undefined}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.045, duration: 0.35 }}
                  className="group flex items-center gap-4 border-b border-olive-400/10 py-4 text-left"
                >
                  <span className="font-mono text-[9px] tracking-hud text-signal/60">{item.index}</span>
                  <span
                    className={`font-display text-[2rem] font-medium uppercase leading-none tracking-wide transition-colors sm:text-4xl ${
                      active === item.id ? 'text-signal' : 'text-sand group-hover:text-signal'
                    }`}
                  >
                    {item.label}
                  </span>
                  <ArrowUpRight size={17} className="ml-auto text-olive-400/50 transition-all group-hover:translate-x-0.5 group-hover:text-signal" />
                </motion.a>
              ))}
            </nav>

            <div className="relative space-y-3 border-t border-olive-400/10 px-5 py-6">
              <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-signal/90">
                <span className="h-1.5 w-1.5 rounded-full bg-signal blink" />
                {site.status}
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-olive-400/60">
                {site.location} · {site.experience} · {site.education}
              </p>
              <a
                href={site.portfolio}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-olive-200 hover:text-signal"
              >
                PORTFOLIO <ArrowUpRight size={11} />
              </a>
            </div>
          </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </motion.header>
  )
}
