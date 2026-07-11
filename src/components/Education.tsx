import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { aboutData, educationData } from '../data'

gsap.registerPlugin(ScrollTrigger)

// Width of the rail column that holds the line + dots.
// Both the line (absolute overlay) and each dot (centered inside this
// column via flex) key off this same value, so they can never drift
// out of alignment regardless of card content/height.
// Scales down slightly on narrow screens via clamp() so the card content
// gets a bit more breathing room on mobile, while staying pixel-locked
// with the line/dots at every width.
const RAIL_WIDTH = 'clamp(1.5rem, 6vw, 2rem)'

// Same VS Code "Dark+" token colors used for the CLI panel in the
// Contact section, reused here as the card accent cycle instead of
// the old purple/cyan/pink palette.
const accentColors = [
  { border: 'rgba(86,156,214,0.5)',  bg: 'rgba(86,156,214,0.08)',  dot: '#569CD6', glow: 'rgba(86,156,214,0.15)' },  // keyword blue
  { border: 'rgba(206,145,120,0.5)', bg: 'rgba(206,145,120,0.08)', dot: '#CE9178', glow: 'rgba(206,145,120,0.15)' }, // string tan/orange
  { border: 'rgba(106,153,85,0.5)',  bg: 'rgba(106,153,85,0.08)',  dot: '#6A9955', glow: 'rgba(106,153,85,0.15)' },  // comment green
]

function EducationCard({
  item,
  index,
}: {
  item: typeof educationData[0]
  index: number
}) {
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
      { opacity: 0.3, scale: 0.8, boxShadow: '0 0 0px rgb(220, 220, 170)' },
      {
        opacity: 1, scale: 1, boxShadow: '0 0 10px rgb(220, 220, 170)',
        duration: 0.4, ease: 'power2.out',
        scrollTrigger: { trigger: dotRef.current, start: 'top 78%' },
      }
    )
  }, [index, accent.dot])

  return (
    <div className="grid group" style={{ gridTemplateColumns: `${RAIL_WIDTH} 1fr` }}>

      {/* Rail cell — dot centered inside the same column the line runs through */}
      <div className="relative flex justify-center pt-6">
        <div
          ref={dotRef}
          className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-transform duration-300 group-hover:scale-125"
          style={{ background: 'rgb(220, 220, 170)' }}
        />
      </div>

      {/* Card */}
      <div ref={cardRef} className="relative opacity-0 min-w-0">
        <motion.div
          whileHover={{ x: 4 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border:     '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Top accent line — colored, dim by default, brightens on hover
              (same reveal behavior as the navbar's white underline) */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"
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
          <div className="px-4 py-4 sm:px-6 sm:py-5 relative z-10">

            {/* Top row — period (border/bg colored, text stays neutral) */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className="text-xs font-medium tracking-wide border rounded-full px-3 py-0.5 text-white/70"
                style={{ borderColor: 'rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)' }}
              >
                {item.period}
              </span>
            </div>

            {/* Degree + institution + location */}
            <h4
              className="text-base sm:text-lg font-bold leading-snug mb-1 break-words"
              style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.01em', color: '#DCDCAA' }}
            >
              {item.degree}
            </h4>
            <p className="text-sm text-white/40 mb-1 break-words">
              {item.institution}
            </p>
            <p className="text-sm text-white/30">
              {item.location}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function About() {
  const headerRef   = useRef<HTMLDivElement>(null)
  const introRef    = useRef<HTMLDivElement>(null)
  const eduRef      = useRef<HTMLDivElement>(null)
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
    gsap.fromTo(
      introRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: introRef.current, start: 'top 85%' },
      }
    )
    gsap.fromTo(
      eduRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: eduRef.current, start: 'top 85%' },
      }
    )

    // Flowing colored line — grows downward in sync with scroll, "pouring" past each dot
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
    <section id="about" className="bg-black py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">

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
        {'About'}
      </div>

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Header */}
        <div ref={headerRef} className="opacity-0 mb-10 sm:mb-12">
          <p className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-3">
            {'Who I am'}
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {'About Me'}
          </h2>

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

        {/* Intro */}
        <div ref={introRef} className="opacity-0 mb-14 sm:mb-20">
          <p className="text-white/50 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
            {aboutData.intro}
          </p>
          <ul className="flex flex-col gap-3">
            {aboutData.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                <span className="text-sm text-white/40">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.06] mb-14 sm:mb-20" />

        {/* Education header */}
        <div ref={eduRef} className="opacity-0 mb-8 sm:mb-10">
          <p className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-3">
            {'Background'}
          </p>
          <h3
            className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {'Education'}
          </h3>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Base line — dim, original purple → cyan → pink gradient, always visible.
              Centered in the rail column: left = RAIL_WIDTH / 2 */}
          <div
            className="absolute top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              left: `calc(${RAIL_WIDTH} / 2)`,
              background: 'rgba(220, 220, 170, 0.3)',
            }}
          />

          {/* Flowing fill line — same gradient, full brightness + glow,
              animates downward with scroll. Same left offset as the base line. */}
          <div
            ref={flowLineRef}
            className="absolute top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              left:             `calc(${RAIL_WIDTH} / 2)`,
              transformOrigin:  'top',
              transform:        'scaleY(0)',
              background:       'rgb(220, 220, 170)',
              boxShadow:        '0 0 8px rgba(220, 220, 170, 0.6)',
            }}
          />

          <div className="flex flex-col gap-6 sm:gap-8">
            {educationData.map((item, i) => (
              <EducationCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}