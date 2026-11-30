import {
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { profile } from '../data/profile'
import { site } from '../data/site'

const BARCODE = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1]

export default function PlayerProfile() {
  const bio = profile.bio

  return (
    <section id="profile" className="section relative overflow-hidden" aria-labelledby="profile-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(58,74,40,0.22),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-hud-grid bg-hud-grid opacity-[0.05]" />

      <div className="shell relative">
        <SectionHeading
          title="PLAYER"
          accent="PROFILE"
          // meta="CLEARANCE // PUBLIC"
          // description="Who is behind the callsign. Education, location, focus areas and the stats that matter — no fabricated experience, just the real record."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* ---------------- identity card ---------------- */}
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <article className="hud-panel hud-frame relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-olive-400/12 px-4 py-3">
                  <span className="font-mono text-[9px] uppercase tracking-hud text-olive-400/60">
                    PLAYER ID 
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-signal">
                    <span className="h-1 w-1 rounded-full bg-signal blink" /> ACTIVE
                  </span>
                </div>

                <div className="relative">
                  <div className="relative aspect-square overflow-hidden bg-base-900">
                    <img
                      src="/images/WhatsApp%20Image%202026-11-30%20at%202.55.04%20PM.webp"
                      alt="Tactical operator avatar for AMIT"
                      width="900"
                      height="899"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base-950 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0px,transparent_3px,rgba(0,0,0,0.18)_4px)] opacity-40" />
                    <span className="absolute left-3 top-3 h-5 w-5 border-l border-t border-signal/60" />
                    <span className="absolute right-3 top-3 h-5 w-5 border-r border-t border-signal/60" />
                    <span className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-signal/60" />
                    <span className="absolute bottom-3 right-3 h-5 w-5 border-b border-r border-signal/60" />

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-signal/80">
                        {site.callsign}
                      </p>
                      <div className="mt-1 flex items-end justify-between gap-2">
                        <h3 className="font-display text-4xl font-semibold uppercase leading-none tracking-wide text-sand">
                          {site.name}
                        </h3>
                        <span className="border border-signal/30 bg-base-950/70 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-signal">
                          LVL 01
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-olive-300/80">
                        {profile.designation}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 px-5 py-5">
                  {[
                    { label: 'LOCATION', value: site.location, icon: MapPin },
                    { label: 'EXPERIENCE', value: site.experience, icon: ShieldCheck },
                    { label: 'EDUCATION', value: site.education, icon: GraduationCap },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-3 border-b border-olive-400/10 pb-2.5">
                      <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-olive-400/60">
                        <row.icon size={11} className="text-olive-400/50" />
                        {row.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-olive-200">{row.value}</span>
                    </div>
                  ))}

                  <div className="rounded-none border border-signal/15 bg-signal/[0.04] px-3 py-2.5">
                    <p className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-signal">
                      <Sparkles size={10} /> {profile.availability}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-olive-400/12 px-5 py-4">
                  <div className="flex h-7 items-end gap-[2px]" aria-hidden="true">
                    {BARCODE.map((w, i) => (
                      <span key={i} className="bg-olive-400/40" style={{ width: `${w}px`, height: i % 3 === 0 ? '100%' : '72%' }} />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="GitHub profile"
                      className="flex h-8 w-8 items-center justify-center border border-olive-400/20 text-olive-300 transition-colors hover:border-signal/60 hover:text-signal"
                    >
                      <Github size={13} />
                    </a>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="LinkedIn profile"
                      className="flex h-8 w-8 items-center justify-center border border-olive-400/20 text-olive-300 transition-colors hover:border-signal/60 hover:text-signal"
                    >
                      <Linkedin size={13} />
                    </a>
                    <a
                      href={site.portfolio}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="Portfolio website"
                      className="flex h-8 w-8 items-center justify-center border border-olive-400/20 text-olive-300 transition-colors hover:border-signal/60 hover:text-signal"
                    >
                      <Globe2 size={13} />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>

          {/* ---------------- dossier body ---------------- */}
          <div className="space-y-6 lg:col-span-8">
            <Reveal delay={0.05}>
              <article className="hud-panel corner-marks p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl uppercase tracking-[0.14em] text-sand">Service Record</h3>
                  <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-olive-400/45">DOC-01 // BIO</span>
                </div>
                <div className="mt-4 h-px w-full bg-olive-400/12" />
                <p className="mt-5 text-[13.5px] leading-[1.85] text-olive-300/85">{bio}</p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="border-l border-signal/40 pl-4">
                    <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-olive-400/55">PRIMARY ROLE</p>
                    <p className="mt-1.5 font-display text-base uppercase tracking-[0.1em] text-olive-100">
                      Full Stack Web Developer
                    </p>
                  </div>
                  <div className="border-l border-olive-400/25 pl-4">
                    <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-olive-400/55">AVAILABILITY</p>
                    <p className="mt-1.5 font-display text-base uppercase tracking-[0.1em] text-olive-100">
                      Open to opportunities
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-olive-400/55">INTERESTS</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {profile.interests.map((interest) => (
                      <span key={interest} className="chip">
                        <span className="h-1 w-1 bg-signal/70" />
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.05}>
              <article className="hud-panel p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg uppercase tracking-[0.14em] text-sand">Education</h3>
                  <GraduationCap size={16} className="text-signal/70" />
                </div>

                <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-0">
                  {profile.education.map((entry, index) => (
                    <div
                      key={entry.degree}
                      className={
                        index > 0
                          ? 'border-t border-olive-400/10 pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0'
                          : 'md:pr-7'
                      }
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-signal/25 bg-signal/[0.05] font-display text-lg text-signal">
                          {entry.degree}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-[15px] uppercase leading-snug tracking-[0.06em] text-olive-100">
                            {entry.full}
                          </p>
                          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-signal/80">
                            STATUS // {entry.status}
                          </p>
                          {entry.institution && (
                            <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-olive-400/50">
                              {entry.institution}
                            </p>
                          )}
                        </div>
                      </div>
                      {entry.focus && (
                        <p className="mt-4 text-[12px] leading-relaxed text-olive-300/70">{entry.focus}</p>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
