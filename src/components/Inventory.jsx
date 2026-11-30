import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight, Layers3, X } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { skillCategories, skills, tierStyles } from '../data/skills'

const averageLevel = Math.round(skills.reduce((sum, s) => sum + s.level, 0) / skills.length)

function SkillDetail({ skill }) {
  const tier = tierStyles[skill.tier]
  const Icon = skill.icon

  return (
    <div className="p-5">
      <div className="flex items-start justify-between pr-10 lg:pr-0">
        <span className="font-mono text-[8px] uppercase tracking-hud text-olive-400/55">LOADOUT ANALYSIS</span>
        <span className="font-mono text-[8px] uppercase tracking-[0.16em]" style={{ color: tier.color }}>
          {tier.label}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span
          className="relative flex h-14 w-14 shrink-0 items-center justify-center border bg-base-950/60"
          style={{ borderColor: `${tier.color}55`, boxShadow: `inset 0 0 24px -12px ${tier.glow}` }}
        >
          <Icon size={23} style={{ color: tier.color }} />
          <span className="absolute -right-px -top-px h-2 w-2 border-r border-t" style={{ borderColor: tier.color }} />
          <span className="absolute -bottom-px -left-px h-2 w-2 border-b border-l" style={{ borderColor: tier.color }} />
        </span>
        <div>
          <h3 className="font-display text-2xl uppercase leading-none tracking-wide text-sand">{skill.name}</h3>
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-olive-400/60">{skill.spec}</p>
        </div>
      </div>

      <div className="mt-5 border border-olive-400/12 bg-base-950/40 p-3">
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/55">
          <span>PROFICIENCY</span>
          <span style={{ color: tier.color }}>{skill.level}%</span>
        </div>
        <div className="mt-2 h-[3px] bg-olive-400/12">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${skill.level}%` }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
            style={{ background: `linear-gradient(90deg, ${tier.color}66, ${tier.color})` }}
          />
        </div>
      </div>

      <p className="mt-4 text-[12px] leading-relaxed text-olive-300/70">{skill.note}</p>

      <dl className="mt-5 space-y-2.5">
        {[
          { label: 'SLOT', value: `INV-${String(skill.slot).padStart(2, '0')}` },
          { label: 'CLASS', value: skill.category },
          { label: 'STATUS', value: 'EQUIPPED' },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between border-b border-olive-400/10 pb-2">
            <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/55">{row.label}</dt>
            <dd className="font-mono text-[9px] uppercase tracking-[0.14em] text-olive-200">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex items-center justify-between border border-signal/15 bg-signal/[0.04] px-3 py-2">
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-signal/80">READY FOR DEPLOYMENT</span>
        <ChevronRight size={12} className="text-signal/70" />
      </div>
    </div>
  )
}

export default function Inventory() {
  const [category, setCategory] = useState('All')
  const [selectedId, setSelectedId] = useState('react')
  const [sheetOpen, setSheetOpen] = useState(false)
  const sheetRef = useRef(null)
  const closeRef = useRef(null)
  const selectedIdRef = useRef(selectedId)

  const filtered = useMemo(
    () => (category === 'All' ? skills : skills.filter((s) => s.category === category)),
    [category],
  )

  const prevFilteredRef = useRef(filtered)
  const selected = filtered.find((s) => s.id === selectedId) || filtered[0]

  useEffect(() => {
    selectedIdRef.current = selectedId
  }, [selectedId])

  useEffect(() => {
    if (prevFilteredRef.current !== filtered && !filtered.some((s) => s.id === selectedIdRef.current) && filtered[0]) {
      setSelectedId(filtered[0].id)
    }
    prevFilteredRef.current = filtered
  }, [filtered])

  const closeSheet = useCallback(() => {
    setSheetOpen(false)
    window.setTimeout(() => {
      document
        .querySelector(`[data-skill-id="${selectedIdRef.current}"]`)
        ?.focus?.({ preventScroll: true })
    }, 60)
  }, [])

  useEffect(() => {
    if (!sheetOpen) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeSheet()
        return
      }
      if (e.key !== 'Tab') return
      const focusable = sheetRef.current?.querySelectorAll(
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
    }
  }, [sheetOpen, closeSheet])

  const pick = (skill, event) => {
    event?.currentTarget?.focus?.({ preventScroll: true })
    setSelectedId(skill.id)
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
      setSheetOpen(true)
    }
  }

  return (
    <section id="inventory" className="section relative overflow-hidden" aria-labelledby="inventory-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(58,74,40,0.2),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-hud-grid bg-hud-grid opacity-[0.05]" />

      <div className="shell relative">
        <SectionHeading
          title="TECHNICAL"
          accent="SKILLS"
          // description="Every technology in the loadout, with the class and proficiency level I'd honestly assign it. Filter the inventory or inspect a slot."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            {/* filters */}
            <div className="flex flex-wrap items-center gap-2">
              {skillCategories.map((cat) => {
                const count = cat === 'All' ? skills.length : skills.filter((s) => s.category === cat).length
                if (!count) return null
                const active = category === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={active}
                    className={`group inline-flex items-center gap-2 border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] transition-all ${
                      active
                        ? 'border-signal/60 bg-signal/10 text-signal'
                        : 'border-olive-400/15 bg-base-900/40 text-olive-300/65 hover:border-olive-400/35 hover:text-olive-100'
                    }`}
                  >
                    {cat}
                    <span className={`text-[8px] ${active ? 'text-signal/70' : 'text-olive-400/40'}`}>
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                )
              })}
              <span className="ml-auto hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/40 sm:flex">
                <Layers3 size={11} /> INVENTORY // {String(filtered.length).padStart(2, '0')} ITEMS
              </span>
            </div>

            {/* grid */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((skill) => {
                  const tier = tierStyles[skill.tier]
                  const Icon = skill.icon
                  const active = selected?.id === skill.id
                  return (
                    <motion.button
                      key={skill.id}
                      layout
                      type="button"
                      onClick={(event) => pick(skill, event)}
                      data-skill-id={skill.id}
                      aria-pressed={active}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                      className={`scan-sweep group relative overflow-hidden border p-3.5 text-left transition-all duration-300 sm:p-4 ${
                        active
                          ? 'border-signal/55 bg-signal/[0.055]'
                          : 'border-olive-400/14 bg-base-900/50 hover:-translate-y-0.5 hover:border-olive-400/35 hover:bg-base-800/60'
                      }`}
                    >
                      <span
                        className="pointer-events-none absolute inset-x-0 top-0 h-px"
                        style={{ background: `linear-gradient(90deg, transparent, ${tier.color}66, transparent)` }}
                      />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
                          SLOT {String(skill.slot).padStart(2, '0')}
                        </span>
                        <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.14em]" style={{ color: tier.color }}>
                          <span className="h-1 w-1 rounded-full" style={{ background: tier.color }} />
                          {tier.label}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-2.5">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center border bg-base-950/50 transition-transform duration-300 group-hover:scale-105"
                          style={{ borderColor: `${tier.color}33` }}
                        >
                          <Icon size={16} style={{ color: tier.color }} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-[15px] uppercase leading-tight tracking-[0.06em] text-sand sm:text-lg">
                            {skill.name}
                          </h3>
                          <p className="mt-0.5 truncate font-mono text-[7px] uppercase tracking-[0.16em] text-olive-400/55">
                            {skill.category}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.14em] text-olive-400/45">
                          <span>PROF.</span>
                          <span className="text-olive-200">{String(skill.level).padStart(2, '0')}%</span>
                        </div>
                        <div className="mt-1.5 h-[3px] bg-olive-400/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.8 }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                            className="h-full"
                            style={{ background: `linear-gradient(90deg, ${tier.color}55, ${tier.color})` }}
                          />
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-olive-400/35">
                          {active ? '▶ INSPECTING' : 'INSPECT'}
                        </span>
                        <ChevronRight
                          size={11}
                          className={`transition-transform ${active ? 'text-signal' : 'text-olive-400/30 group-hover:translate-x-0.5 group-hover:text-signal/70'}`}
                        />
                      </div>
                    </motion.button>
                  )
                })}
              </AnimatePresence>
            </div>

            <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/35 lg:hidden">
              TAP AN ITEM FOR FULL ANALYSIS
            </p>
          </div>

          {/* desktop analysis */}
          <Reveal className="hidden lg:block" delay={0.1}>
            <div className="sticky top-24 space-y-3">
              <div className="hud-panel hud-frame overflow-hidden">
                {selected && <SkillDetail skill={selected} />}
              </div>

              <div className="hud-panel p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-hud text-olive-400/55">LOADOUT SUMMARY</span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-signal">READY</span>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="font-display text-4xl leading-none text-sand">{averageLevel}<span className="text-lg text-signal">%</span></p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/55">
                      AVG. PROFICIENCY
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-4xl leading-none text-sand">{skills.length}<span className="text-lg text-olive-400">/{String(skills.length).padStart(2, '0')}</span></p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/55">SLOTS FILLED</p>
                  </div>
                </div>
                <div className="mt-4 h-[3px] w-full bg-olive-400/10">
                  <div className="h-full bg-gradient-to-r from-olive-500 to-signal" style={{ width: `${(skills.length / 10) * 100}%` }} />
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-olive-400/55">
                  Proficiency values are self-assessed training levels, not certifications.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* mobile sheet */}
      <AnimatePresence>
        {sheetOpen && selected && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center bg-base-950/70 p-0 backdrop-blur-md sm:items-center sm:p-6 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSheet}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} skill details`}
          >
            <motion.div
              ref={sheetRef}
              className="hud-panel hud-frame relative max-h-[85svh] w-full max-w-md overflow-y-auto border-t border-signal/30"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={closeSheet}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center border border-olive-400/25 text-olive-200 hover:border-signal/60 hover:text-signal"
                aria-label="Close skill details"
              >
                <X size={14} />
              </button>
              <SkillDetail skill={selected} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
