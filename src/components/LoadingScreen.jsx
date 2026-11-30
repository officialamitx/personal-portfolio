import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Radio } from 'lucide-react'

const BOOT_STEPS = [
  'INITIALISING RENDER PIPELINE',
  'LOADING TERRAIN + ATMOSPHERE',
  'CALIBRATING OPTICS',
  'SYNCING PLAYER LOADOUT',
  'ESTABLISHING COMMS',
]

export default function LoadingScreen({ sceneReady, onEnter }) {
  const [progress, setProgress] = useState(0)
  const [canSkip, setCanSkip] = useState(false)
  const doneRef = useRef(false)
  const sceneReadyRef = useRef(sceneReady)
  const ceiling = sceneReady ? 100 : 94

  useEffect(() => {
    const t = setTimeout(() => setCanSkip(true), 900)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= ceiling) return p
        const step = p < 55 ? 4 + Math.random() * 7 : 1.5 + Math.random() * 4
        return Math.min(ceiling, p + step)
      })
    }, 110)
    return () => clearInterval(id)
  }, [ceiling])

  // Snap to done as soon as the scene reports ready; the interval is only
  // theatre and can be throttled on slow devices.
  useEffect(() => {
    const wasReady = sceneReadyRef.current
    sceneReadyRef.current = sceneReady
    if (!wasReady && sceneReady) {
      setProgress(100)
    }
  }, [sceneReady])

  useEffect(() => {
    if (progress < 100 || doneRef.current) return
    doneRef.current = true
    const t = setTimeout(() => onEnter?.(), 420)
    return () => clearTimeout(t)
  }, [progress, onEnter])

  const stepIndex = useMemo(() => {
    if (progress >= 100) return BOOT_STEPS.length
    return Math.min(BOOT_STEPS.length - 1, Math.floor((progress / 100) * BOOT_STEPS.length))
  }, [progress])

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col overflow-hidden bg-base-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading the battleground portfolio"
    >
      {/* atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(60,78,42,0.34),transparent_62%)]" />
      <div className="absolute inset-0 bg-hud-grid bg-hud-grid opacity-[0.35] grid-fade" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,5,0.2),rgba(5,7,5,0.85))]" />
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-signal/30" />

      {/* top meta */}
      <div className="relative z-10 flex items-center justify-between px-6 py-5 font-mono text-[9px] uppercase tracking-hud text-olive-400/70 sm:px-10">
        <span>AMIT // PORTFOLIO SYSTEM</span>
        <span className="hidden sm:inline">BUILD 1.0.0 · SECURE CHANNEL</span>
        <span className="sm:hidden">V1.0</span>
      </div>

      {/* center */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-signal/15" />
          <span className="absolute inset-2 rounded-full border border-dashed border-olive-400/30 radar-sweep" />
          <span className="absolute inset-0 rounded-full bg-signal/5 blur-xl" />
          <svg viewBox="0 0 64 64" className="relative h-14 w-14" aria-hidden="true">
            <path d="M32 3 57 17v30L32 61 7 47V17Z" fill="none" stroke="rgba(201,242,75,0.55)" strokeWidth="1.4" />
            <path d="M22 45 32 18l10 27M25.5 36h13" fill="none" stroke="#c9f24b" strokeWidth="2.6" strokeLinecap="square" />
            <circle cx="32" cy="32" r="29" fill="none" stroke="rgba(201,242,75,0.1)" strokeDasharray="2 7" />
          </svg>
        </div>

        <div className="text-center">
          <p className="font-mono text-[9px] uppercase tracking-[0.5em] text-signal/80">ENTERING BATTLEGROUND</p>
          <h1 className="mt-3 font-display text-6xl font-semibold uppercase leading-none tracking-tight text-sand sm:text-8xl">
            AMIT<span className="text-signal">.</span>
          </h1>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.38em] text-olive-400">
            FULL STACK WEB DEVELOPER
          </p>
        </div>

        {/* progress */}
        <div className="mt-10 w-full max-w-md">
          <div className="flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="text-olive-300">{BOOT_STEPS[Math.min(stepIndex, BOOT_STEPS.length - 1)]}</span>
            <span className="text-signal">{Math.floor(progress).toString().padStart(3, '0')}%</span>
          </div>
          <div
            className="mt-2 h-[3px] w-full bg-olive-400/15"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.floor(progress)}
          >
            <motion.div
              className="h-full bg-signal"
              style={{ boxShadow: '0 0 14px rgba(201,242,75,0.65)' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.25 }}
            />
          </div>
          <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-olive-400/50">
            <span>TERRAIN / OPTICS / HUD</span>
            <span>{sceneReady ? 'SCENE READY' : 'WARMING UP'}</span>
          </div>
        </div>

        {/* boot log */}
        <ul className="mt-9 hidden w-full max-w-md space-y-1.5 font-mono text-[9px] uppercase tracking-[0.16em] sm:block">
          {BOOT_STEPS.map((step, i) => (
            <li
              key={step}
              className={`flex items-center gap-3 transition-colors duration-300 ${
                i < stepIndex ? 'text-olive-300' : 'text-olive-400/25'
              }`}
            >
              <span className={i < stepIndex ? 'text-signal' : ''}>{i < stepIndex ? '■' : '□'}</span>
              <span>{step}</span>
              <span className="ml-auto">{i < stepIndex ? 'OK' : '···'}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* footer */}
      <div className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-olive-400/60">
          <Radio size={11} className="text-signal/70" />
          <span>CH-01 // COMMS OPEN</span>
        </div>
        <button
          type="button"
          onClick={() => onEnter?.()}
          disabled={!canSkip}
          className="group inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.24em] text-olive-300 transition-colors hover:text-signal disabled:cursor-wait disabled:opacity-30"
        >
          SKIP INTRO
          <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* scanline */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-signal/[0.05] to-transparent" />
      </div>
    </motion.div>
  )
}
