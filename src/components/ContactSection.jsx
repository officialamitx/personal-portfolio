import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe2,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Radio,
  Send,
  ShieldCheck,
} from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { site } from '../data/site'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Add a subject (at least 3 characters).'
  if (values.message.trim().length < 20) errors.message = 'Message needs at least 20 characters.'
  return errors
}

const CHANNELS = [
  { id: 'email', label: 'EMAIL', value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { id: 'phone', label: 'PHONE', value: site.phone, href: `tel:${site.phoneHref}`, icon: Phone },
  { id: 'github', label: 'GITHUB', value: 'github.com/amit20070', href: site.github, icon: Github, external: true },
  { id: 'linkedin', label: 'LINKEDIN', value: 'linkedin.com/in/amit-koli', href: site.linkedin, icon: Linkedin, external: true },
  { id: 'portfolio', label: 'PORTFOLIO', value: 'amitnewport.netlify.app', href: site.portfolio, icon: Globe2, external: true },
]

const WAVE_HEIGHTS = Array.from({ length: 34 }, (_, i) => 14 + ((i * 37 + 11) % 58))

function RadioPanel({ sending }) {
  const reduced = useReducedMotion()

  return (
    <div className="hud-panel hud-frame relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-olive-400/12 px-5 py-3">
        <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-hud text-olive-400/60">
          <Radio size={11} className="text-signal/80" /> 
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-signal">
          <span className="h-1 w-1 rounded-full bg-signal blink" />
        </span>
      </div>

      <div className="relative grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(201,242,75,0.07),transparent_55%)]" />

        {/* radar */}
        <div className="relative mx-auto h-28 w-28 shrink-0 sm:h-32 sm:w-32">
          <div className="absolute inset-0 rounded-full border border-signal/25" />
          <div className="absolute inset-3 rounded-full border border-olive-400/20" />
          <div className="absolute inset-[34%] rounded-full border border-signal/20" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-olive-400/15" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-olive-400/15" />
          {!reduced && (
            <div
              className="radar-sweep absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, rgba(201,242,75,0) 0deg, rgba(201,242,75,0.03) 30deg, rgba(201,242,75,0.32) 70deg, rgba(201,242,75,0) 71deg)',
                animationDuration: sending ? '2.2s' : '5.5s',
              }}
            />
          )}
          <span className="absolute left-[62%] top-[38%] h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_8px_2px_rgba(201,242,75,0.5)]" />
          <span className="absolute left-[34%] top-[66%] h-1 w-1 rounded-full bg-amber shadow-[0_0_6px_1px_rgba(235,169,75,0.4)]" />
          <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
          <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal/30 pulse-ring" />
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 font-mono text-[6px] text-olive-400/40">N</span>
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 font-mono text-[6px] text-olive-400/40">S</span>
        </div>

        {/* waveform */}
        <div>
          <div className="flex h-16 items-center gap-[3px] overflow-hidden sm:h-20">
            {WAVE_HEIGHTS.map((height, i) => (
              <span
                key={i}
                className={`wave-bar w-[3px] shrink-0 ${i % 7 === 0 ? 'bg-amber/70' : 'bg-signal/60'}`}
                style={{
                  height: `${height}%`,
                  animationDelay: `${(i % 9) * 0.09}s`,
                  animationDuration: sending ? '0.55s' : `${1.1 + (i % 5) * 0.14}s`,
                  animationPlayState: reduced ? 'paused' : 'running',
                }}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-olive-400/10 pt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
            <span>FREQ // 144.800</span>
            <span className={sending ? 'text-signal' : ''}>{sending ? 'TRANSMITTING…' : 'ENCRYPTED'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-olive-400/12 px-5 py-3 font-mono text-[8px] uppercase tracking-[0.14em] text-olive-400/45 sm:grid-cols-4">
        <span>LOC // {site.location}</span>
        <span>ROLE // DEV</span>
        <span className="flex items-center gap-1"><ShieldCheck size={9} className="text-signal/60" /> SECURE</span>
        <span className="text-signal/70">OPEN TO WORK</span>
      </div>
    </div>
  )
}

export default function ContactSection() {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')
  const [sentName, setSentName] = useState('')
  const formRef = useRef(null)

  const setField = (field) => (e) => {
    const value = e.target.value
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
    if (status === 'error') setStatus('idle')
  }

  const onBlur = (field) => () => {
    const fieldErrors = validate(values)
    setErrors((prev) => {
      const next = { ...prev }
      if (fieldErrors[field]) next[field] = fieldErrors[field]
      else delete next[field]
      return next
    })
  }

  const reset = () => {
    setValues(EMPTY_FORM)
    setErrors({})
    setStatus('idle')
    setServerError('')
    setSentName('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    // Honeypot: real visitors never see or fill this field. If it has a value,
    // pretend the send succeeded and drop the submission silently.
    const honey = e.currentTarget.elements.namedItem('_honey')?.value
    if (honey) {
      setSentName('')
      setStatus('success')
      return
    }
    const fieldErrors = validate(values)
    setErrors(fieldErrors)
    if (Object.keys(fieldErrors).length) {
      const first = Object.keys(fieldErrors)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    setStatus('sending')
    setServerError('')

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)

    try {
      if (!site.contactEndpoint) throw new Error('No delivery endpoint configured.')
      const response = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `[PORTFOLIO] ${values.subject.trim()}`,
          _replyto: values.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
      })

      let payload = {}
      try {
        payload = await response.json()
      } catch {
        payload = {}
      }

      if (!response.ok) {
        throw new Error(payload?.error || payload?.message || `Delivery failed (${response.status}).`)
      }

      setSentName(values.name.trim().split(' ')[0])
      setStatus('success')
      setValues(EMPTY_FORM)
    } catch (error) {
      setStatus('error')
      setServerError(
        error?.name === 'AbortError'
          ? 'The relay timed out. Check your connection and try again.'
          : error?.message || 'Transmission failed. Please try again.',
      )
    } finally {
      clearTimeout(timeout)
    }
  }

  const sending = status === 'sending'

  return (
    <section id="contact" className="section relative overflow-hidden" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(58,74,40,0.24),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-hud-grid bg-hud-grid opacity-[0.05]" />

      <div className="shell relative">
        <SectionHeading
          // titleId="contact-title"
          // eyebrow="COMMUNICATION CENTER"
          title="COMMUNICATION"
          accent="CENTER"
          // meta="SECURE CHANNEL // CH-01"
          // description="Hiring, freelance work or a technical question — send a transmission. Direct channels are listed beside the form."
        />

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-4">
            <Reveal>
              <RadioPanel sending={sending} />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="hud-panel p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-hud text-olive-400/55">DIRECT CHANNELS</span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/40">
                    {String(CHANNELS.length).padStart(2, '0')} LINKS
                  </span>
                </div>
                <div className="mt-4 divide-y divide-olive-400/10">
                  {CHANNELS.map((channel) => {
                    const Icon = channel.icon
                    return (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noreferrer noopener' : undefined}
                        className="group flex items-center gap-3 py-3 transition-colors"
                      >
                        <span className="flex h-8 w-8 items-center justify-center border border-olive-400/20 text-olive-300/70 transition-colors group-hover:border-signal/50 group-hover:text-signal">
                          <Icon size={13} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[8px] uppercase tracking-[0.18em] text-olive-400/50">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block truncate font-mono text-[10px] tracking-[0.06em] text-olive-200 group-hover:text-sand">
                            {channel.value}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={13}
                          className="shrink-0 text-olive-400/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                        />
                      </a>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <div className="hud-panel hud-frame relative h-full p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-olive-400/12 pb-4">
                <div>
                  <h3 className="font-display text-xl uppercase tracking-[0.12em] text-sand">Send Transmission</h3>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
                    ALL FIELDS REQUIRED // ENCRYPTED RELAY
                  </p>
                </div>
                <Mail size={16} className="text-signal/70" />
              </div>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex min-h-[420px] flex-col items-center justify-center py-10 text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-signal/40 bg-signal/[0.07] text-signal">
                      <CheckCircle2 size={26} />
                      <span className="absolute inset-0 rounded-full border border-signal/25 pulse-ring" />
                    </span>
                    <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.3em] text-signal/80">
                      TRANSMISSION RECEIVED
                    </p>
                    <h4 className="mt-2 font-display text-3xl uppercase tracking-[0.06em] text-sand">
                      Copy that{sentName ? `, ${sentName}` : ''}.
                    </h4>
                    <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-olive-300/70">
                      Your message is in the pipeline. I&apos;ll get back to you at the address you provided as soon as
                      possible.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-olive-400/45">
                      <span className="h-1 w-1 rounded-full bg-signal blink" /> CHANNEL SECURED // MESSAGE LOGGED
                    </div>
                    <button
                      type="button"
                      onClick={reset}
                      className="btn btn-ghost mt-8 !py-3 !text-[10px]"
                    >
                      SEND ANOTHER TRANSMISSION
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1.5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-olive-400/60">
                          <span>NAME <span className="text-signal/60">*</span></span>
                          <span className="text-olive-400/25">01</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your callsign"
                          value={values.name}
                          onChange={setField('name')}
                          onBlur={onBlur('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className="hud-input"
                        />
                        {errors.name && (
                          <p id="contact-name-error" className="mt-1.5 font-mono text-[9px] text-blood">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="mb-1.5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-olive-400/60">
                          <span>EMAIL <span className="text-signal/60">*</span></span>
                          <span className="text-olive-400/25">02</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@domain.com"
                          value={values.email}
                          onChange={setField('email')}
                          onBlur={onBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className="hud-input"
                        />
                        {errors.email && (
                          <p id="contact-email-error" className="mt-1.5 font-mono text-[9px] text-blood">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="mb-1.5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-olive-400/60">
                        <span>SUBJECT <span className="text-signal/60">*</span></span>
                        <span className="text-olive-400/25">03</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        placeholder="Mission briefing / role / project"
                        value={values.subject}
                        onChange={setField('subject')}
                        onBlur={onBlur('subject')}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        className="hud-input"
                      />
                      {errors.subject && (
                        <p id="contact-subject-error" className="mt-1.5 font-mono text-[9px] text-blood">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-olive-400/60">
                        <span>MESSAGE <span className="text-signal/60">*</span></span>
                        <span className="text-olive-400/25">04</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={6}
                        maxLength={2000}
                        placeholder="Describe the mission. What are we building?"
                        value={values.message}
                        onChange={setField('message')}
                        onBlur={onBlur('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                        className="hud-input resize-none"
                      />
                      <div className="mt-1.5 flex items-start justify-between gap-4">
                        {errors.message ? (
                          <p id="contact-message-error" className="font-mono text-[9px] text-blood">
                            {errors.message}
                          </p>
                        ) : (
                          <p id="contact-message-hint" className="font-mono text-[8px] uppercase tracking-[0.12em] text-olive-400/30">
                            MIN 20 CHARACTERS
                          </p>
                        )}
                        <span className="shrink-0 font-mono text-[8px] tracking-[0.1em] text-olive-400/35">
                          {values.message.length}/2000
                        </span>
                      </div>
                    </div>

                    {/* honeypot */}
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-0 w-0 opacity-0"
                    />

                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                          role="alert"
                        >
                          <div className="flex items-start gap-2.5 border border-blood/40 bg-blood/[0.07] px-3.5 py-3">
                            <AlertTriangle size={14} className="mt-0.5 shrink-0 text-blood" />
                            <div>
                              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-blood/90">
                                TRANSMISSION FAILED
                              </p>
                              <p className="mt-1 text-[11px] leading-relaxed text-olive-300/75">{serverError}</p>
                              <a
                                href={`mailto:${site.email}?subject=${encodeURIComponent(values.subject || 'Portfolio enquiry')}`}
                                className="mt-1.5 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-signal hover:underline"
                              >
                                SEND VIA EMAIL INSTEAD <ArrowUpRight size={10} />
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={sending}
                      className="btn btn-primary group w-full disabled:cursor-wait disabled:opacity-70"
                    >
                      {sending ? (
                        <>
                          <Loader2 size={14} className="animate-spin" /> TRANSMITTING…
                        </>
                      ) : (
                        <>
                          SEND TRANSMISSION
                          <Send size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>

                    <p className="flex items-center gap-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-olive-400/30">
                      <ShieldCheck size={10} className="shrink-0 text-signal/40" />
                      DETAILS ARE ONLY USED TO REPLY. DELIVERY VIA SECURE EMAIL RELAY.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
