import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import emailjs from '@emailjs/browser'
import { contactData, educationData } from '../data'

gsap.registerPlugin(ScrollTrigger)

const plasmaColors = ['#a855f7', '#06b6d4', '#ec4899', '#8b5cf6']

interface Particle {
  x:  number
  y:  number
  vx: number
  vy: number
  r:  number
  c:  string
}

function ParticleWeb({ side }: { side: 'left' | 'right' }) {
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const mouseRef   = useRef({ x: -999, y: -999, active: false })
  const rafRef     = useRef<number>(0)
  const ptsRef     = useRef<Particle[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx    = canvas.getContext('2d')
    if (!ctx)    return

    const W = canvas.width
    const H = canvas.height

    ptsRef.current = Array.from({ length: 12 }, (_, i) => ({
      x:  8 + Math.random() * (W - 16),
      y:  8 + Math.random() * (H - 16),
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r:  1.5 + Math.random() * 1.5,
      c:  plasmaColors[i % plasmaColors.length],
    }))

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      const pts = ptsRef.current
      const { x: mx, y: my, active } = mouseRef.current

      pts.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < p.r || p.x > W - p.r) p.vx *= -1
        if (p.y < p.r || p.y > H - p.r) p.vy *= -1
      })

      if (active) {
        pts.forEach(p => {
          const dx   = p.x - mx
          const dy   = p.y - my
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxD = 120

          if (dist < maxD) {
            const alpha = (1 - dist / maxD) * 0.8

            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mx, my)
            ctx.strokeStyle = p.c + Math.round(alpha * 255).toString(16).padStart(2, '0')
            ctx.lineWidth   = 0.8
            ctx.stroke()

            pts.forEach(p2 => {
              if (p2 === p) return
              const dx2   = p.x - p2.x
              const dy2   = p.y - p2.y
              const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2)
              if (dist2 < 60) {
                ctx.beginPath()
                ctx.moveTo(p.x, p.y)
                ctx.lineTo(p2.x, p2.y)
                const a2 = (1 - dist2 / 60) * alpha * 0.5
                ctx.strokeStyle = p.c + Math.round(a2 * 255).toString(16).padStart(2, '0')
                ctx.lineWidth   = 0.4
                ctx.stroke()
              }
            })
          }
        })

        ctx.beginPath()
        ctx.arc(mx, my, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255,255,255,0.5)'
        ctx.fill()
      }

      pts.forEach(p => {
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
        grd.addColorStop(0, p.c + (active ? 'cc' : '66'))
        grd.addColorStop(1, p.c + '00')
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.c + (active ? 'ff' : '99')
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseRef.current = {
      x:      e.clientX - rect.left,
      y:      e.clientY - rect.top,
      active: true,
    }
  }, [])

  const onMouseLeave = useCallback(() => {
    mouseRef.current = { x: -999, y: -999, active: false }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      width={220}
      height={260}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="absolute top-1/2 -translate-y-1/2 cursor-crosshair hidden lg:block z-0"
      style={{
        [side === 'left' ? 'left' : 'right']: 0,
        opacity: 0.75,
        maskImage: side === 'left'
          ? 'linear-gradient(to right, black 40%, transparent 100%)'
          : 'linear-gradient(to left, black 40%, transparent 100%)',
        WebkitMaskImage: side === 'left'
          ? 'linear-gradient(to right, black 40%, transparent 100%)'
          : 'linear-gradient(to left, black 40%, transparent 100%)',
      }}
    />
  )
}

// University name pulled from educationData so it stays in sync with the
// Education section rather than being duplicated/hardcoded here.
const universityName = educationData[0]?.institution ?? ''

/* ------------------------------------------------------------------ */
/*  VS Code "Dark+" default theme token colors — used to render the    */
/*  terminal panel as a little syntax-highlighted object literal       */
/*  instead of plain single-color CLI text.                            */
/* ------------------------------------------------------------------ */
const VSC = {
  keyword:  '#569CD6', // const, true
  variable: '#9CDCFE', // property names
  string:   '#CE9178', // "quoted strings"
  comment:  '#6A9955', // // comments
  punct:    '#D4D4D4', // { } : , ;
  func:     '#DCDCAA', // function-ish accents
}

interface Token { text: string; color: string }
interface CodeLine { tokens: Token[]; delay: number }

const codeLines: CodeLine[] = [
  { delay: 0.2, tokens: [
      { text: 'const ',    color: VSC.keyword },
      { text: 'developer', color: VSC.variable },
      { text: ' = {',      color: VSC.punct },
  ]},
  { delay: 0.6, tokens: [
      { text: '  name',   color: VSC.variable },
      { text: ': ',       color: VSC.punct },
      { text: `'Tharun Kumar S'`, color: VSC.string },
      { text: ',',        color: VSC.punct },
  ]},
  { delay: 1.0, tokens: [
      { text: '  email',  color: VSC.variable },
      { text: ': ',       color: VSC.punct },
      { text: `'${contactData.email}'`, color: VSC.string },
      { text: ',',        color: VSC.punct },
  ]},
  { delay: 1.4, tokens: [
      { text: '  location', color: VSC.variable },
      { text: ': ',         color: VSC.punct },
      { text: `'${contactData.location}'`, color: VSC.string },
      { text: ',',          color: VSC.punct },
  ]},
  { delay: 1.8, tokens: [
      { text: '  university', color: VSC.variable },
      { text: ': ',            color: VSC.punct },
      { text: `'${universityName}'`, color: VSC.string },
      { text: ',',             color: VSC.punct },
  ]},
  { delay: 2.2, tokens: [
      { text: '  available', color: VSC.variable },
      { text: ': ',          color: VSC.punct },
      { text: 'true',        color: VSC.keyword },
      { text: ', ',          color: VSC.punct },
      { text: "// let's talk ", color: VSC.comment },
  ]},
  { delay: 2.6, tokens: [
      { text: '};', color: VSC.punct },
  ]},
]

function CodeLineRow({ tokens, delay, lineNumber }: CodeLine & { lineNumber: number }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex items-baseline gap-2 sm:gap-3 font-mono text-[11px] xs:text-xs sm:text-sm"
        >
          <span className="text-white/15 text-[10px] sm:text-xs w-4 sm:w-5 flex-shrink-0 text-right select-none">
            {lineNumber}
          </span>
          <span className="whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal min-w-0">
            {tokens.map((tok, i) => (
              <span key={i} style={{ color: tok.color }}>{tok.text}</span>
            ))}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const socialIcons: Record<string, React.ReactNode> = {
  gh: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  ),
  li: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  tw: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef    = useRef<HTMLDivElement>(null)
  const rightRef   = useRef<HTMLDivElement>(null)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sent, setSent]           = useState(false)
  const [sending, setSending]     = useState(false)
  const [error, setError]         = useState<string | null>(null)
  const [started, setStarted]     = useState(false)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start:   'top 70%',
      once:    true,
      onEnter: () => setStarted(true),
    })
    return () => trigger.kill()
  }, [])

  useEffect(() => {
    gsap.fromTo(leftRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: leftRef.current, start: 'top 80%' } }
    )
    gsap.fromTo(rightRef.current,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: rightRef.current, start: 'top 80%' } }
    )
  }, [])

  const handleSubmit = async () => {
    if (!formState.name || !formState.email || !formState.message) return
    setSending(true)
    setError(null)
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name:  formState.name,
          from_email: formState.email,
          message:    formState.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      setSent(true)
    } catch (err) {
      console.error('EmailJS send failed:', err)
      setError("Something went wrong sending that — try again, or email me directly.")
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Ghost watermark — hidden on small screens */}
      <div
        className="pointer-events-none absolute -top-8 left-6 text-white select-none hidden md:block"
        style={{
          fontSize:      'clamp(6rem, 18vw, 14rem)',
          fontFamily:    "'Instrument Serif', serif",
          opacity:       0.018,
          lineHeight:    1,
          letterSpacing: '-0.04em',
        }}
      >
        {'Contact'}
      </div>

      <ParticleWeb side="left" />

      <div className="max-w-6xl mx-auto w-full relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-10 sm:mb-12 md:mb-16"
        >
          <p className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-3">
            {'Get in touch'}
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#DCDCAA' }}
          >
            {"Let's work together"}
          </h2>

          {/* Animated divider — same treatment as Projects/Skills sections */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeInOut', delay: 0.3 }}
            className="mt-6 h-px"
            style={{
              transformOrigin: 'left',
              background:      'linear-gradient(to right, rgba(220,220,170,0.8), rgba(220,220,170,0.2), transparent)',
            }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-start">

          {/* LEFT — code editor panel */}
          <div ref={leftRef} className="opacity-0 w-full min-w-0">
            <div
              className="rounded-2xl overflow-hidden border border-white/[0.06] w-full min-w-0"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              {/* Editor top bar — macOS style dots + filename tab */}
              <div
                className="flex items-center gap-2 px-3 sm:px-4 py-3 border-b border-white/[0.05]"
                style={{ background: 'rgba(255,255,255,0.03)' }}
              >
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: '#ff5f57' }} />
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: '#febc2e' }} />
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: '#28c840' }} />
                <span className="ml-3 text-white/20 text-xs font-mono truncate">
                  {'contact.ts'}
                </span>
              </div>

              {/* Code lines */}
              <div className="p-4 sm:p-5 md:p-6 flex flex-col gap-2 sm:gap-2.5 min-h-[280px] sm:min-h-[300px] md:min-h-[320px] min-w-0">
                {started && codeLines.map((line, i) => (
                  <CodeLineRow key={i} {...line} lineNumber={i + 1} />
                ))}

                {/* Blinking cursor on the next line */}
                {started && (
                  <motion.div
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="flex items-center gap-2 sm:gap-3 font-mono text-sm mt-0.5"
                  >
                    <span className="text-white/15 text-[10px] sm:text-xs w-4 sm:w-5 text-right select-none">
                      {codeLines.length + 1}
                    </span>
                    <span
                      className="inline-block w-2 h-4"
                      style={{ background: VSC.variable, marginTop: '1px' }}
                    />
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT — contact form */}
          <div ref={rightRef} className="opacity-0 w-full min-w-0">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col gap-4 sm:gap-5"
                >
                  {/* Name — mapped to a "keyword" accent, like declaring a variable */}
                  <div className="flex flex-col gap-2">
                    <label className="text-white/30 text-xs font-medium tracking-widest uppercase font-mono flex items-center gap-1.5">
                      <span style={{ color: VSC.keyword }}>{'#'}</span>
                      {'Name'}
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={e => setFormState(p => ({ ...p, name: e.target.value }))}
                      placeholder="Your Name"
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 outline-none transition-all duration-200"
                      onFocus={e => { e.currentTarget.style.borderColor = VSC.keyword + '80' }}
                      onBlur={e  => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
                    />
                  </div>

                  {/* Email — mapped to a "string" accent */}
                  <div className="flex flex-col gap-2">
                    <label className="text-white/30 text-xs font-medium tracking-widest uppercase font-mono flex items-center gap-1.5">
                      <span style={{ color: VSC.string }}>{'@'}</span>
                      {'Email'}
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={e => setFormState(p => ({ ...p, email: e.target.value }))}
                      placeholder="you@email.com"
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 outline-none transition-all duration-200"
                      onFocus={e => { e.currentTarget.style.borderColor = VSC.string + '80' }}
                      onBlur={e  => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
                    />
                  </div>

                  {/* Message — mapped to a "comment" accent */}
                  <div className="flex flex-col gap-2">
                    <label className="text-white/30 text-xs font-medium tracking-widest uppercase font-mono flex items-center gap-1.5">
                      <span style={{ color: VSC.comment }}>{'//'}</span>
                      {'Message'}
                    </label>
                    <textarea
                      rows={5}
                      value={formState.message}
                      onChange={e => setFormState(p => ({ ...p, message: e.target.value }))}
                      placeholder="Hey Tharun, I'd love to work with you on..."
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 outline-none transition-all duration-200 resize-none"
                      onFocus={e => { e.currentTarget.style.borderColor = VSC.comment + '80' }}
                      onBlur={e  => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
                    />
                  </div>

                  {/* Error — only shows if the send actually failed */}
                  {error && (
                    <p className="text-xs text-red-400/80 -mt-2">
                      {error}
                    </p>
                  )}

                  {/* Submit — same flat box style as the fields, "function" accent on hover */}
                  <motion.button
                    type="button"
                    onClick={handleSubmit}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={sending}
                    className="w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-white/[0.03] border border-white/[0.08] transition-all duration-200"
                    onMouseOver={e => { if (!sending) e.currentTarget.style.borderColor = VSC.func + '80' }}
                    onMouseOut={e  => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
                    style={{ opacity: sending ? 0.5 : 1 }}
                  >
                    {sending ? (
                      <span className="flex items-center justify-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="inline-block w-4 h-4 border-2 border-white/20 rounded-full"
                          style={{ borderTopColor: VSC.func }}
                        />
                        {'Sending...'}
                      </span>
                    ) : (
                      <>
                        <span style={{ color: VSC.func }}>{'</> '}</span>
                        {'Send Message'}
                      </>
                    )}
                  </motion.button>

                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-center text-center py-16 sm:py-20 gap-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border:     '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={VSC.func} strokeWidth="2">
                      <motion.path
                        d="M5 13l4 4L19 7"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>

                  <div>
                    <h3
                      className="text-white text-xl font-semibold mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {'Message sent!'}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                      {"Thanks for reaching out. I'll get back to you within 24 hours."}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => { setSent(false); setFormState({ name: '', email: '', message: '' }) }}
                    whileHover={{ scale: 1.03 }}
                    className="text-xs text-white/30 hover:text-white/60 transition-colors duration-200 border border-white/10 rounded-lg px-4 py-2"
                  >
                    {'Send another'}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  )
}