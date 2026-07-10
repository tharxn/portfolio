import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skillsData, toolsData } from '../data'

gsap.registerPlugin(ScrollTrigger)

const categoryColors: Record<string, { border: string; text: string; bg: string; glow: string }> = {
  'Languages':              { border: 'rgba(139,92,246,0.5)', text: 'rgba(196,181,253,0.9)', bg: 'rgba(139,92,246,0.08)', glow: 'rgba(139,92,246,0.4)' },
  'Frameworks & Libraries': { border: 'rgba(34,197,94,0.5)',  text: 'rgba(134,239,172,0.9)', bg: 'rgba(34,197,94,0.08)',  glow: 'rgba(34,197,94,0.4)'  },
  'Database':               { border: 'rgba(251,146,60,0.5)', text: 'rgba(253,186,116,0.9)', bg: 'rgba(251,146,60,0.08)', glow: 'rgba(251,146,60,0.4)' },
  'Tools & Platforms':      { border: 'rgba(56,189,248,0.5)', text: 'rgba(125,211,252,0.9)', bg: 'rgba(56,189,248,0.08)', glow: 'rgba(56,189,248,0.4)' },
}

// Fallback used if a category name in the data ever doesn't match one of
// the keys above, so a future rename in index.ts can never crash this
// component again (this is what threw "Cannot read properties of
// undefined (reading 'border')" before).
const FALLBACK_COLORS = { border: 'rgba(255,255,255,0.5)', text: 'rgba(255,255,255,0.9)', bg: 'rgba(255,255,255,0.08)', glow: 'rgba(255,255,255,0.4)' }

function getCategoryColors(category: string) {
  return categoryColors[category] ?? FALLBACK_COLORS
}

interface BubbleState {
  x: number
  y: number
  vx: number
  vy: number
  width: number
}

function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

function getInitialStates(total: number, cw: number, ch: number): BubbleState[] {
  return Array.from({ length: total }, (_, i) => ({
    x:     seededRandom(i * 3)       * (cw - 160) + 20,
    y:     seededRandom(i * 3 + 1)   * (ch - 60)  + 20,
    vx:    (seededRandom(i * 3 + 2)  - 0.5) * 1.4,
    vy:    (seededRandom(i * 3 + 3)  - 0.5) * 1.4,
    width: 100,
  }))
}

function ToolsSlider() {
  const [paused, setPaused]   = useState(false)
  const [tooltip, setTooltip] = useState<{ name: string } | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const trackRef              = useRef<HTMLDivElement>(null)
  const posRef                = useRef(0)
  const rafRef2               = useRef<number>(0)
  const pausedRef             = useRef(false)
  const speed                 = 0.6

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  // Track mouse position globally — always accurate regardless of scroll
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const loop = () => {
      if (!pausedRef.current) {
        posRef.current -= speed
        const half = track.scrollWidth / 2
        if (Math.abs(posRef.current) >= half) posRef.current = 0
        track.style.transform = `translateX(${posRef.current}px)`
      }
      rafRef2.current = requestAnimationFrame(loop)
    }
    rafRef2.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef2.current)
  }, [])

  const doubled = [...toolsData, ...toolsData]

  return (
    <div className="mt-10 sm:mt-12 md:mt-16 border-t border-white/[0.04] pt-6 sm:pt-8 md:pt-10">
      <p className="text-white/20 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase mb-4 sm:mb-6">
        {'Tools & Technologies'}
      </p>

      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => { setPaused(false); setTooltip(null) }}
      >
        <div
          className="absolute left-0 top-0 bottom-0 w-10 sm:w-16 md:w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #000 0%, transparent 100%)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-10 sm:w-16 md:w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #000 0%, transparent 100%)' }}
        />

        <div
          ref={trackRef}
          className="flex items-center gap-4 sm:gap-5 md:gap-6 py-4 sm:py-5 md:py-6"
          style={{ width: 'max-content', willChange: 'transform' }}
        >
          {doubled.map((tool, i) => {
            const needsInvert = (tool as { invert?: boolean }).invert
            return (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center w-[100px] sm:w-[130px] md:w-[145px]"
                onMouseEnter={() => setTooltip({ name: tool.name })}
                onMouseLeave={() => setTooltip(null)}
              >
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className="transition-all duration-200 hover:scale-115 w-16 h-16 sm:w-20 sm:h-20 md:w-[88px] md:h-[88px]"
                  style={{
                    objectFit:     'contain',
                    display:       'block',
                    pointerEvents: 'none',
                    filter:        needsInvert
                      ? 'invert(1) brightness(0.85) opacity(0.8)'
                      : 'brightness(0.75) saturate(0.85)',
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Tooltip follows mouse cursor directly — always accurate */}
      {tooltip && (
        <div
          className="fixed pointer-events-none z-[9999]"
          style={{
            left:      `${mousePos.x}px`,
            top:       `${mousePos.y - 16}px`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-white whitespace-nowrap relative"
            style={{
              background:     'rgba(15,15,15,0.97)',
              border:         '1px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(12px)',
              boxShadow:      '0 4px 16px rgba(0,0,0,0.6)',
            }}
          >
            {tooltip.name}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-full"
              style={{
                width:       0,
                height:      0,
                borderLeft:  '5px solid transparent',
                borderRight: '5px solid transparent',
                borderTop:   '5px solid rgba(255,255,255,0.15)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default function Skills() {
  const containerRef  = useRef<HTMLDivElement>(null)
  const statesRef     = useRef<BubbleState[]>([])
  const bubblesRef    = useRef<(HTMLDivElement | null)[]>([])
  const draggingRef   = useRef<number | null>(null)
  const dragOffsetRef = useRef({ x: 0, y: 0 })
  const lastPosRef    = useRef<{ x: number; y: number } | null>(null)
  const rafRef        = useRef<number>(0)
  const headerRef     = useRef<HTMLDivElement>(null)
  const arenaRef      = useRef<HTMLDivElement>(null)
  const sliderRef     = useRef<HTMLDivElement>(null)

  const [ready,     setReady]     = useState(false)
  const [physicsOn, setPhysicsOn] = useState(false)

  const allSkills = skillsData.flatMap(cat =>
    cat.skills.map(s => ({ ...s, category: cat.category }))
  )
  const total = allSkills.length

  // Scroll-triggered physics init
  useEffect(() => {
    if (!containerRef.current) return
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start:   'top 80%',
      once:    true,
      onEnter: () => {
        const { clientWidth: cw, clientHeight: ch } = containerRef.current!
        statesRef.current = getInitialStates(total, cw, ch)
        setReady(true)
        setPhysicsOn(true)
      },
    })
    return () => trigger.kill()
  }, [total])

  // Measure bubble widths after render
  useEffect(() => {
    if (!ready) return
    bubblesRef.current.forEach((el, i) => {
      if (!el) return
      statesRef.current[i].width = el.offsetWidth
    })
  }, [ready])

  // Physics loop
  useEffect(() => {
    if (!physicsOn) return

    const loop = () => {
      const container = containerRef.current
      if (!container) { rafRef.current = requestAnimationFrame(loop); return }
      const cw = container.clientWidth
      const ch = container.clientHeight

      statesRef.current.forEach((s, i) => {
        if (draggingRef.current === i) return

        s.x += s.vx
        s.y += s.vy

        const bw = s.width
        const bh = 40

        if (s.x <= 0)             { s.x = 0;       s.vx =  Math.abs(s.vx) * 0.85 }
        else if (s.x + bw >= cw)  { s.x = cw - bw; s.vx = -Math.abs(s.vx) * 0.85 }
        if (s.y <= 0)             { s.y = 0;       s.vy =  Math.abs(s.vy) * 0.85 }
        else if (s.y + bh >= ch)  { s.y = ch - bh; s.vy = -Math.abs(s.vy) * 0.85 }

        s.vx *= 0.999
        s.vy *= 0.999

        const spd = Math.sqrt(s.vx * s.vx + s.vy * s.vy)
        if (spd < 0.3 && spd > 0) {
          s.vx = (s.vx / spd) * 0.3
          s.vy = (s.vy / spd) * 0.3
        }

        const el = bubblesRef.current[i]
        if (el) el.style.transform = `translate(${s.x}px, ${s.y}px)`
      })

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [physicsOn])

  // Scroll reveal
  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%' } }
    )
    gsap.fromTo(arenaRef.current,
      { opacity: 0, y: 40, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: arenaRef.current, start: 'top 85%' } }
    )
  }, [])

  // Drag handlers
  const onPointerDown = (e: React.PointerEvent, i: number) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    draggingRef.current   = i
    lastPosRef.current    = { x: e.clientX, y: e.clientY }
    const container       = containerRef.current
    if (!container) return
    const rect            = container.getBoundingClientRect()
    dragOffsetRef.current = {
      x: e.clientX - rect.left - statesRef.current[i].x,
      y: e.clientY - rect.top  - statesRef.current[i].y,
    }
    statesRef.current[i].vx = 0
    statesRef.current[i].vy = 0
    const el = bubblesRef.current[i]
    if (el) el.style.zIndex = '50'
  }

  const onPointerMove = (e: React.PointerEvent, i: number) => {
    if (draggingRef.current !== i) return
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const newX = e.clientX - rect.left - dragOffsetRef.current.x
    const newY = e.clientY - rect.top  - dragOffsetRef.current.y

    if (lastPosRef.current) {
      statesRef.current[i].vx = (e.clientX - lastPosRef.current.x) * 0.4
      statesRef.current[i].vy = (e.clientY - lastPosRef.current.y) * 0.4
    }
    lastPosRef.current = { x: e.clientX, y: e.clientY }

    const cw = container.clientWidth
    const ch = container.clientHeight
    const bw = statesRef.current[i].width

    statesRef.current[i].x = Math.max(0, Math.min(newX, cw - bw))
    statesRef.current[i].y = Math.max(0, Math.min(newY, ch - 40))

    const el = bubblesRef.current[i]
    if (el) el.style.transform = `translate(${statesRef.current[i].x}px, ${statesRef.current[i].y}px)`
  }

  const onPointerUp = (i: number) => {
    draggingRef.current = null
    lastPosRef.current  = null
    const el = bubblesRef.current[i]
    if (el) el.style.zIndex = '1'
  }

  return (
    <section id="skills" className="bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 relative overflow-hidden">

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
        {'Skills'}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div ref={headerRef} className="mb-5 sm:mb-6 opacity-0">
          <p className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-3">
            {'Expertise'}
          </p>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-4 sm:mb-5">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#DCDCAA' }}
            >
              {'Skills & Tools'}
            </h2>
          </div>

          {/* Animated divider — same treatment as Projects section */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeInOut', delay: 0.3 }}
            className="mb-6 sm:mb-8 h-px"
            style={{
              transformOrigin: 'left',
              background:      'linear-gradient(to right, rgba(220,220,170,0.8), rgba(220,220,170,0.2), transparent)',
            }}
          />

          {/* Legend */}
          <div className="flex flex-wrap gap-3 sm:gap-5 mb-6 sm:mb-8">
            {skillsData.map(cat => (
              <div key={cat.category} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: getCategoryColors(cat.category).border }}
                />
                <span className="text-[11px] sm:text-xs text-white/30">{cat.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Arena */}
        <div ref={arenaRef} className="opacity-0">
          <div
            ref={containerRef}
            className="relative w-full h-[340px] sm:h-[420px] md:h-[520px] rounded-2xl sm:rounded-3xl border border-white/[0.05] overflow-hidden"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.012) 0%, transparent 70%)',
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize:  '24px 24px',
              }}
            />
            <div className="absolute top-3 left-4 sm:top-4 sm:left-5 text-white/10 text-[9px] sm:text-[10px] tracking-widest pointer-events-none select-none uppercase">
              {'Drag'}
            </div>
            <div className="absolute bottom-3 right-4 sm:bottom-4 sm:right-5 text-white/10 text-[9px] sm:text-[10px] tracking-widest pointer-events-none select-none uppercase">
              {`${total} skills`}
            </div>

            {physicsOn && allSkills.map((skill, i) => {
              const colors = getCategoryColors(skill.category)
              return (
                <div
                  key={`${skill.category}-${skill.name}`}
                  ref={(el) => { bubblesRef.current[i] = el }}
                  onPointerDown={(e) => onPointerDown(e, i)}
                  onPointerMove={(e) => onPointerMove(e, i)}
                  onPointerUp={() => onPointerUp(i)}
                  className="absolute top-0 left-0 select-none"
                  style={{
                    cursor:      'grab',
                    zIndex:      1,
                    transform:   `translate(${statesRef.current[i]?.x ?? 0}px, ${statesRef.current[i]?.y ?? 0}px)`,
                    willChange:  'transform',
                    touchAction: 'none',
                  }}
                >
                  <div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap"
                    style={{
                      background: colors.bg,
                      border:     `1px solid ${colors.border}`,
                      color:      colors.text,
                    }}
                  >
                    {skill.name}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tools slider */}
        <div ref={sliderRef}>
          <ToolsSlider />
        </div>

      </div>
    </section>
  )
}