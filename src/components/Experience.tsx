import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { experienceData } from '../data'

gsap.registerPlugin(ScrollTrigger)

// Width of the rail column that holds the line + dots.
// Both the line (absolute overlay) and each dot (centered inside this
// column via flex) key off this same value, so they can never drift
// out of alignment regardless of card content/height.
const RAIL_WIDTH = '2rem' // 32px

const DOT_LINE_COLOR = 'rgb(220, 220, 170)'

// Same VS Code "Dark+" token colors used for the CLI panel in the
// Contact section, reused here as the card accent cycle instead of
// the old purple/cyan/pink palette.
const accentColors = [
  { border: 'rgba(86,156,214,0.5)',  bg: 'rgba(86,156,214,0.08)',  dot: '#569CD6', glow: 'rgba(86,156,214,0.15)' },  // keyword blue
  { border: 'rgba(206,145,120,0.5)', bg: 'rgba(206,145,120,0.08)', dot: '#CE9178', glow: 'rgba(206,145,120,0.15)' }, // string tan/orange
  { border: 'rgba(106,153,85,0.5)',  bg: 'rgba(106,153,85,0.08)',  dot: '#6A9955', glow: 'rgba(106,153,85,0.15)' },  // comment green
]

function ExperienceCard({
  item,
  index,
}: {
  item: typeof experienceData[0]
  index: number
}) {
  const [open, setOpen] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const dotRef  = useRef<HTMLDivElement>(null)
  const accent  = accentColors[index % accentColors.length]

  useEffect(() => {
    // Card entrance
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
        delay: index * 0.12,
        scrollTrigger: { trigger: cardRef.current, start: 'top 88%' },
      }
    )

    // Dot "lights up" as the flowing line reaches it
    gsap.fromTo(
      dotRef.current,
      { opacity: 0.3, scale: 0.8, boxShadow: `0 0 0px ${DOT_LINE_COLOR}` },
      {
        opacity: 1, scale: 1, boxShadow: `0 0 10px ${DOT_LINE_COLOR}`,
        duration: 0.4, ease: 'power2.out',
        scrollTrigger: { trigger: dotRef.current, start: 'top 78%' },
      }
    )
  }, [index])

  return (
    <div className="grid group" style={{ gridTemplateColumns: `${RAIL_WIDTH} 1fr` }}>

      {/* Rail cell — dot centered inside the same column the line runs through */}
      <div className="relative flex justify-center pt-6">
        <div
          ref={dotRef}
          className="w-3 h-3 rounded-full transition-transform duration-300 group-hover:scale-125"
          style={{ background: DOT_LINE_COLOR }}
        />
      </div>

      {/* Card */}
      <div ref={cardRef} className="relative opacity-0">
        <motion.div
          whileHover={{ x: 4 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative rounded-2xl overflow-hidden cursor-pointer"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border:     `1px solid rgba(255,255,255,0.07)`,
          }}
          onClick={() => setOpen(p => !p)}
        >
          {/* Top accent line — dim by default, brightens on hover
              (same reveal behavior as the navbar's underline) */}
          <div
            className="absolute top-0 left-0 right-0 h-px opacity-50 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(to right, transparent, ${accent.border}, transparent)`,
            }}
          />

          {/* Hover glow */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{ background: `radial-gradient(ellipse at top left, ${accent.glow} 0%, transparent 60%)` }}
          />

          {/* Card content */}
          <div className="px-6 py-5 relative z-10">

            {/* Top row — period + type (neutral, no colored border/bg) */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className="text-xs font-medium tracking-wide border rounded-full px-3 py-0.5 text-white/70"
                style={{ borderColor: 'rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)' }}
              >
                {item.period}
              </span>
              <span className="text-xs font-medium text-white/25 border border-white/[0.07] rounded-full px-3 py-0.5">
                {item.type}
              </span>
            </div>

            {/* Role + company row */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  className="text-lg font-bold leading-snug mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.01em', color: '#EAEACC' }}
                >
                  {item.role}
                </h3>
                <p className="text-sm text-white/40">
                  {item.company}
                  <span className="mx-2 text-white/20">{'·'}</span>
                  {item.location}
                </p>
              </div>

              {/* Expand chevron */}
              <div className="flex-shrink-0 mt-1">
                <motion.div
                  animate={{ rotate: open ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-white/20 group-hover:text-white/50 transition-colors duration-200"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </motion.div>
              </div>
            </div>

            {/* Tech tags — always visible */}
            <div className="flex flex-wrap gap-2 mt-4">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs text-white/35 border border-white/[0.07] rounded-full px-2.5 py-0.5 hover:text-white/60 hover:border-white/20 transition-colors duration-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Expandable description */}
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="desc"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <ul className="flex flex-col gap-2.5 mt-5 pt-4 border-t border-white/[0.06]">
                    {item.description.map((point, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.07, duration: 0.3 }}
                        className="flex items-start gap-3"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: DOT_LINE_COLOR }}
                        />
                        <span className="text-sm text-white/45 leading-relaxed">{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Click hint */}
            {!open && (
              <p className="text-white/15 text-xs mt-3">
                {'Click to expand'}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function Experience() {
  const headerRef   = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const flowLineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
      }
    )

    // Flowing line — grows downward in sync with scroll, "pouring" past each dot
    gsap.fromTo(
      flowLineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.6,
        },
      }
    )
  }, [])

  return (
    <section id="experience" className="bg-black py-28 px-6 relative overflow-hidden">

      {/* Ghost watermark */}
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
        {'Experience'}
      </div>

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Header */}
        <div ref={headerRef} className="opacity-0 mb-16">
          <p className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-3">
            {'Work'}
          </p>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#DCDCAA' }}
            >
              {'Experience'}
            </h2>
          </div>

          {/* Animated divider — same rgb(220,220,170) treatment as the dot/line */}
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
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">

          {/* Base line — dim, always fully visible.
              Centered in the rail column: left = RAIL_WIDTH / 2 */}
          <div
            className="absolute top-0 bottom-0 w-px -translate-x-1/2"
            style={{ left: `calc(${RAIL_WIDTH} / 2)`, background: 'rgba(220, 220, 170, 0.3)' }}
          />

          {/* Flowing fill line — animates downward with scroll, glow.
              Same left offset as the base line, guaranteeing overlap. */}
          <div
            ref={flowLineRef}
            className="absolute top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              left:             `calc(${RAIL_WIDTH} / 2)`,
              transformOrigin:  'top',
              transform:        'scaleY(0)',
              background:       DOT_LINE_COLOR,
              boxShadow:        '0 0 8px rgba(220, 220, 170, 0.6)',
            }}
          />

          <div className="flex flex-col gap-8">
            {experienceData.map((item, i) => (
              <ExperienceCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}