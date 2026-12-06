import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projectsData } from '../data'

gsap.registerPlugin(ScrollTrigger)

// Same VS Code "Dark+" token colors used for the CLI panel in the
// Contact section, reused here as the card accent cycle instead of
// the old purple/cyan/pink palette.
const accentColors = [
  { border: 'rgba(86,156,214,0.6)',  glow: 'rgba(86,156,214,0.06)'  }, // keyword blue
  { border: 'rgba(206,145,120,0.6)', glow: 'rgba(206,145,120,0.06)' }, // string tan/orange
  { border: 'rgba(106,153,85,0.6)',  glow: 'rgba(106,153,85,0.06)'  }, // comment green
]

const GitHubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    style={{
      transform:  open ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.3s ease',
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

function ProjectCard({
  project,
  index,
}: {
  project: typeof projectsData[0]
  index: number
}) {
  const [open, setOpen] = useState(false)
  const cardRef         = useRef<HTMLDivElement>(null)
  const accent          = accentColors[index % accentColors.length]

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        delay: index * 0.12,
        scrollTrigger: { trigger: cardRef.current, start: 'top 88%' },
      }
    )
  }, [index])

  const accentGradient = `linear-gradient(to right, transparent, ${accent.border}, transparent)`
  const hoverGlow       = `radial-gradient(ellipse at top left, ${accent.glow} 0%, transparent 60%)`

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="opacity-0 group relative rounded-2xl overflow-hidden flex flex-col min-w-0"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border:     '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: accentGradient }}
      />

      {/* Number + links row */}
      <div className="flex items-start justify-between gap-3 px-4 sm:px-6 pt-5 sm:pt-7 pb-2 flex-wrap">
        <span
          className="text-white/[0.06] font-bold leading-none select-none"
          style={{
            fontSize:      'clamp(2.75rem, 9vw, 5rem)',
            fontFamily:    "'Space Grotesk', sans-serif",
            letterSpacing: '-0.04em',
            lineHeight:    1,
          }}
        >
          {project.number}
        </span>

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-white/40 hover:text-[#EAEACC] transition-colors duration-200 border border-white/[0.08] hover:border-white/25 rounded-lg px-2.5 sm:px-3 py-1.5"
            >
              <ExternalIcon />
              Live
            </a>
          )}

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-white/40 hover:text-[#EAEACC] transition-colors duration-200 border border-white/[0.08] hover:border-white/25 rounded-lg px-2.5 sm:px-3 py-1.5"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>
      </div>

      {/* Title + tagline */}
      <div className="px-4 sm:px-6 pb-4">
        <h3
          className="text-xl sm:text-2xl font-bold mb-1.5 leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em', color: '#EAEACC' }}
        >
          {project.title}
        </h3>
        <p className="text-white/35 text-sm leading-relaxed">{project.tagline}</p>
      </div>

      {/* Tech stack */}
      <div className="px-4 sm:px-6 pb-5 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[11px] sm:text-xs text-white/40 border border-white/[0.07] rounded-full px-2.5 sm:px-3 py-1 hover:text-white/70 hover:border-white/20 transition-colors duration-200"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Dropdown */}
      <div className="px-4 sm:px-6 pb-5 mt-auto">
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className="flex items-center gap-2 text-xs text-white/25 hover:text-white/50 transition-colors duration-200 w-full pb-2 cursor-pointer"
        >
          <ChevronIcon open={open} />
          <span>{open ? 'Hide details' : 'About this project'}</span>
          <div className="ml-2 h-px flex-1 bg-white/[0.05]" />
        </button>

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
              <p className="text-white/35 text-sm leading-relaxed pt-3">
                {project.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hover glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{ background: hoverGlow }}
      />
    </motion.div>
  )
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
      }
    )
  }, [])

  return (
    <section
      id="projects"
      className="bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 relative overflow-hidden"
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
        {'Projects'}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div
          ref={headerRef}
          className="opacity-0 mb-10 sm:mb-12 md:mb-16"
        >
          <p className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-3">
            {'Selected Work'}
          </p>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#DCDCAA' }}
            >
              {'Projects'}
            </h2>
          </div>

          {/* Animated divider — same rgb(220,220,170) treatment as About/Experience */}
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

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          {projectsData.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
