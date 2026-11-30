import { ArrowUp, Github, Globe2, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site'
import { useNavigation, shouldHandleRouteClick } from '../navigation'

export default function Footer() {
  const year = new Date().getFullYear()
  const { route, navigate } = useNavigation()

  const onRouteClick = (event, id) => {
    if (!shouldHandleRouteClick(event)) return
    event.preventDefault()
    navigate(id)
  }

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-olive-400/12 bg-base-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(58,74,40,0.25),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-hud-grid bg-hud-grid opacity-[0.04]" />

      <div className="shell relative py-12">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
                <path d="M32 3 57 17v30L32 61 7 47V17Z" fill="rgba(201,242,75,0.05)" stroke="rgba(201,242,75,0.5)" strokeWidth="1.8" />
                <path d="M22 45 32 18l10 27M25.5 36h13" fill="none" stroke="#c9f24b" strokeWidth="2.4" strokeLinecap="square" />
              </svg>
              <div>
                <p className="font-display text-xl uppercase tracking-[0.16em] text-sand">AMIT<span className="text-signal">.</span></p>
                <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-olive-400/50">
                  FULL STACK WEB DEVELOPER
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-olive-400/60">
              Battle-tested interfaces, clean logic and fast pages. Based in {site.location}, available for work.
            </p>
            <div className="mt-5 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-signal/80">
              <span className="h-1 w-1 rounded-full bg-signal blink" /> {site.status}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-[8px] uppercase tracking-hud text-olive-400/45">NAVIGATION</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(event) => onRouteClick(event, item.id)}
                    aria-current={route === item.id ? 'page' : undefined}
                    className={`group flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors hover:text-signal ${
                      route === item.id ? 'text-signal' : 'text-olive-300/65'
                    }`}
                  >
                    <span className="text-[7px] text-olive-400/35">{item.index}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[8px] uppercase tracking-hud text-olive-400/45">CHANNELS</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail },
                { label: 'Portfolio', value: 'amitnewport.netlify.app', href: site.portfolio, icon: Globe2 },
                { label: 'GitHub', value: 'github.com/amit20070', href: site.github, icon: Github },
                { label: 'LinkedIn', value: 'linkedin.com/in/amit-koli', href: site.linkedin, icon: Linkedin },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.label === 'Email' ? undefined : '_blank'}
                    rel={link.label === 'Email' ? undefined : 'noreferrer noopener'}
                    className="group flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-olive-300/65 transition-colors hover:text-signal"
                  >
                    <link.icon size={11} className="text-olive-400/40 transition-colors group-hover:text-signal/70" />
                    {link.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-olive-400/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[8px] uppercase tracking-[0.14em] text-olive-400/45">
            <span>© {year} AMIT</span>
            <span className="hidden h-2.5 w-px bg-olive-400/20 sm:block" />
            {/* <span className="flex items-center gap-1.5"><Crosshair size={9} /> REACT · THREE.JS · GSAP · TAILWIND</span> */}
          </div>
          <a
            href="/"
            onClick={(event) => onRouteClick(event, 'lobby')}
            className="group inline-flex items-center gap-2 self-start font-mono text-[8px] uppercase tracking-[0.18em] text-olive-300/60 transition-colors hover:text-signal sm:self-auto"
          >
            BACK TO LOBBY
            <span className="flex h-6 w-6 items-center justify-center border border-olive-400/20 transition-colors group-hover:border-signal/50">
              <ArrowUp size={11} />
            </span>
          </a>
        </div>

        {/* <p className="mt-5 max-w-3xl font-mono text-[8px] leading-relaxed tracking-[0.08em] text-olive-400/40">
          Original portfolio concept. Battle-royale-inspired visual language only — not affiliated with, sponsored
          by or endorsed by any game publisher. Rider model by KENNY3D89 (CC BY 4.0). Lobby photograph supplied by
          the site owner.
        </p> */}
      </div>

      {/* <div aria-hidden="true" className="pointer-events-none relative -mb-4 select-none overflow-hidden">
        <p className="text-center font-display text-[22vw] font-bold uppercase leading-[0.7] tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgba(169,183,141,0.07)]">
          AMIT
        </p>
      </div> */}
    </footer>
  )
}
