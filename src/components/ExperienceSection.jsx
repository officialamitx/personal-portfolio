
import { MapPin, Calendar, Briefcase } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { experience } from '../data/education'

// Experience Card
function ExperienceCard({ item, index }) {
  const Icon = item.icon || Briefcase

  return (
    <Reveal delay={0.05 + index * 0.06} className="h-full">
      <article className="experience-card hud-panel hud-frame flex h-full flex-col p-6 sm:p-7 transition-all duration-300 hover:border-signal/30 hover:shadow-[0_0_30px_-10px_rgba(201,242,75,0.2)]">

        {/* Header: Icon + Period + Location */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center border border-signal/25 bg-signal/[0.05] text-signal shrink-0">
              <Icon size={18} />
            </span>

            <div className="min-w-0">
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-olive-400/50 truncate">
                {item.company}
              </p>

              <div className="mt-1 flex items-center gap-2">
                <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.14em] text-signal">
                  <Calendar size={9} />
                  {item.period}
                </span>
              </div>
            </div>
          </div>

          <span className="hidden shrink-0 items-center gap-1 font-mono text-[8px] uppercase tracking-[0.14em] text-olive-400/45 lg:flex">
            <MapPin size={9} className="text-signal/60" />
            {item.location}
          </span>
        </div>

        {/* Role Title */}
        <h3 className="mt-5 font-display text-xl uppercase leading-tight tracking-[0.05em] text-sand">
          {item.role}
        </h3>

        {/* Summary */}
        <p className="mt-3 flex-1 text-[12.5px] leading-relaxed text-olive-300/70">
          {item.summary}
        </p>

        {/* Highlights */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-olive-400/10 pt-4">
          {item.highlights?.map((highlight, index) => (
            <span key={`${item.id}-${index}`} className="chip group">
              <span className="h-1 w-1 bg-signal/70 transition-transform group-hover:scale-125" />
              {highlight}
            </span>
          ))}
        </div>

      </article>
    </Reveal>
  )
}

// Main Experience Section
export default function ExperienceSection() {

  // Filter only company experiences
  const companyExperiences = experience.filter((item) =>
    item.id.startsWith('company-')
  )

  return (
    <section
      id="experience"
      className="section relative overflow-hidden"
      aria-labelledby="experience-title"
    >

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(58,74,40,0.2),transparent_55%)]" />

      <div className="pointer-events-none absolute inset-0 bg-hud-grid bg-hud-grid opacity-[0.05]" />

      <div className="shell relative">

        {/* Section Heading */}
        <SectionHeading
          title="SERVICE &"
          accent="EXPERIENCE"
        />

        {/* Experience Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {companyExperiences.length > 0 ? (
            companyExperiences.map((item, index) => (
              <ExperienceCard
                key={item.id}
                item={item}
                index={index}
              />
            ))
          ) : (
            <p className="font-mono text-xs text-olive-400">
              NO EXPERIENCE RECORDS FOUND.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
