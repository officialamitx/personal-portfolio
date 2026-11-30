import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ExternalLink,
  Github,
  Lock,
  Target,
  X,
} from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { projects, projectStatusStyles } from '../data/projects'

function TechChip({ children }) {
  return (
    <span className="border border-olive-400/20 bg-base-950/50 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-olive-300/80">
      {children}
    </span>
  )
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const previousFocus = useRef(null)
  const reduced = useReducedMotion()
  const status = projectStatusStyles[project.status] ?? {
    color: '#8a9a6d',
    label: project.status,
  }

  useEffect(() => {
    previousFocus.current = document.activeElement
    closeRef.current?.focus()
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll(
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
      document.body.style.overflow = original
      window.removeEventListener('keydown', onKey)
      previousFocus.current?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-base-950/80 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mission-modal-title"
        className="hud-panel hud-frame relative max-h-[calc(100dvh-1rem)] w-full max-w-3xl overflow-y-auto overflow-x-hidden overscroll-contain border-t border-signal/25 sm:max-h-[calc(100dvh-3rem)]"
        initial={reduced ? false : { y: 44, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduced ? undefined : { y: 30, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-olive-400/12 bg-base-950/90 px-5 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[9px] uppercase tracking-hud text-signal">{project.id}</span>
            <span className="h-3 w-px bg-olive-400/25" />
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-olive-400/60">MISSION DOSSIER</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center border border-olive-400/25 text-olive-200 transition-colors hover:border-signal/60 hover:text-signal"
            aria-label="Close mission dossier"
          >
            <X size={14} />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-olive-400/12 sm:aspect-[2.9/1]">
          <img
            src={project.image}
            alt={`${project.title} mission artwork`}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-950 via-base-950/80 to-base-950/10" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em]"
                style={{ color: status.color, borderColor: `${status.color}55`, background: `${status.color}12` }}
              >
                <span className="h-1 w-1 rounded-full" style={{ background: status.color }} />
                {status.label}
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-olive-300/60">{project.class}</span>
            </div>
            <h3 id="mission-modal-title" className="mt-3 font-display text-3xl uppercase leading-none tracking-wide text-sand sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-olive-300/60">{project.subtitle}</p>
          </div>
        </div>

        <div className="grid gap-8 p-5 sm:p-7 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-[13px] leading-[1.85] text-olive-300/85">{project.longDescription}</p>

            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-signal">
                <Target size={11} /> OBJECTIVES
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5 text-[12px] leading-relaxed text-olive-300/75">
                    <Check size={12} className="mt-1 shrink-0 text-signal/70" />
                    {objective}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[8px] uppercase tracking-[0.2em] text-olive-400/55">TECH LOADOUT</h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <TechChip key={tech}>{tech}</TechChip>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="border border-olive-400/12 bg-base-950/40 p-4">
              <dl className="space-y-3">
                {[
                  { label: 'MISSION ID', value: project.id },
                  { label: 'ROLE', value: project.role },
                  { label: 'YEAR', value: project.year },
                  { label: 'STATUS', value: project.status },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-3 border-b border-olive-400/10 pb-2 last:border-0 last:pb-0">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/50">{row.label}</dt>
                    <dd className="text-right font-mono text-[9px] uppercase tracking-[0.1em] text-olive-200">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-2">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-primary w-full !py-3 !text-[11px]"
                >
                  <ExternalLink size={12} /> LIVE DEMO
                </a>
              ) : (
                <span className="flex w-full items-center justify-between border border-dashed border-olive-400/20 px-3 py-3 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
                  <span className="flex items-center gap-2"><Lock size={11} /> LIVE DEMO</span>
                  PENDING
                </span>
              )}
              {project.repo ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost w-full !py-3 !text-[11px]"
                >
                  <Github size={12} /> SOURCE REPO
                </a>
              ) : (
                <span className="flex w-full items-center justify-between border border-dashed border-olive-400/20 px-3 py-3 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
                  <span className="flex items-center gap-2"><Lock size={11} /> SOURCE REPO</span>
                  PENDING
                </span>
              )}
            </div>

            <p className="font-mono text-[8px] leading-relaxed tracking-[0.08em] text-olive-400/35">
              Links are published only when a build is publicly available.
            </p>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function MissionSection() {
  const [activeProject, setActiveProject] = useState(null)

  const open = useCallback((project) => setActiveProject(project), [])
  const close = useCallback(() => setActiveProject(null), [])

  return (
    <section id="missions" className="section relative overflow-hidden" aria-labelledby="missions-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(58,74,40,0.22),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-hud-grid bg-hud-grid opacity-[0.05]" />

      <div className="shell relative">
        <SectionHeading
          titleId="missions-title"
          // eyebrow="MISSION BOARD"
          title="ACTIVE"
          accent="PROJECTS"
          // meta="04 OPERATIONS LOGGED"
          // description="Selected builds from the field. Open a dossier for objectives, stack and available deployment links."
        />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-olive-400/12 py-3">
          <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-olive-400/55">
            <Target size={11} className="text-signal/70" />
            MISSION BOARD // SECTOR IN
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
            {Object.entries(projectStatusStyles).map(([key, style]) => {
              const count = projects.filter((p) => p.status === key).length
              if (!count) return null
              return (
                <span key={key} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full" style={{ background: style.color }} />
                  {key} · {String(count).padStart(2, '0')}
                </span>
              )
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => {
            const status = projectStatusStyles[project.status] ?? {
    color: '#8a9a6d',
    label: project.status,
  }
            return (
              <Reveal key={project.id} delay={i * 0.07}>
                <button
                  type="button"
                  tabIndex={0}
                  onClick={(event) => {
                    event.currentTarget.focus({ preventScroll: true })
                    open(project)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      open(project)
                    }
                  }}
                  aria-label={`Open dossier for ${project.title}`}
                  className="hud-panel group relative h-full cursor-pointer overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-signal/35 hover:shadow-[0_30px_60px_-40px_rgba(201,242,75,0.35)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-olive-400/12 bg-base-900">
                    <img
                      src={project.image}
                      alt={`${project.title} mission artwork`}
                      width="1200"
                      height="750"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-base-950 via-base-950/20 to-transparent" />
                    <span className="absolute left-4 top-4 flex items-center gap-2 border border-olive-300/15 bg-base-950/60 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-olive-200/80 backdrop-blur-sm">
                      {project.id}
                    </span>
                    <span
                      className="absolute right-4 top-4 inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] backdrop-blur-sm"
                      style={{ color: status.color, borderColor: `${status.color}55`, background: 'rgba(5,7,5,0.55)' }}
                    >
                      <span className="h-1 w-1 rounded-full" style={{ background: status.color }} />
                      {status.label}
                    </span>
                    <span className="pointer-events-none absolute left-3 top-12 h-4 w-4 border-l border-t border-signal/0 transition-colors duration-500 group-hover:border-signal/50" />
                    <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-signal/0 transition-colors duration-500 group-hover:border-signal/50" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-signal/75">{project.class}</p>
                      <h3 className="mt-1.5 font-display text-2xl uppercase leading-[1.05] tracking-[0.02em] text-sand sm:text-[1.7rem]">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="line-clamp-2 text-[12.5px] leading-relaxed text-olive-300/70">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <TechChip key={tech}>{tech}</TechChip>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-olive-400/10 pt-3">
                      <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
                        <CalendarDays size={10} /> {project.year}
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-300/70 transition-colors group-hover:text-signal">
                        OPEN DOSSIER
                        <ArrowUpRight size={11} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8">
          <p className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/35">
            <Lock size={10} /> ONLY PUBLISHED LINKS ARE SHOWN — PRIVATE BUILDS STAY CLASSIFIED
          </p>
        </Reveal>
      </div>

      {createPortal(
        <AnimatePresence>
          {activeProject && <ProjectModal project={activeProject} onClose={close} />}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  )
}
