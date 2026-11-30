import Reveal from './Reveal'

export default function SectionHeading({ titleId, eyebrow, title, accent, description, meta }) {
  const hasKicker = Boolean(eyebrow || meta)

  return (
    <header className="relative mb-12 md:mb-16">
      <Reveal>
        {hasKicker && (
          <div className="flex items-center gap-3">
            {eyebrow && <span className="hud-label text-olive-300">{eyebrow}</span>}
            {meta && (
              <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-hud text-olive-400/50 md:block">
                {meta}
              </span>
            )}
          </div>
        )}

        <div className={`${hasKicker ? 'mt-5 ' : ''}grid gap-5 md:grid-cols-[1.45fr_1fr] md:items-end`}>
          <h2 id={titleId} className="display-title text-[clamp(2.2rem,5.4vw,4.2rem)]">
            {title}
            {accent && <span className="text-signal"> {accent}</span>}
          </h2>
          {description && (
            <p className="max-w-md text-[13px] leading-relaxed text-olive-300/70 md:justify-self-end md:text-right">
              {description}
            </p>
          )}
        </div>
      </Reveal>
      <div className="mt-6 h-px w-full bg-gradient-to-r from-olive-400/25 via-olive-400/10 to-transparent" />
    </header>
  )
}
