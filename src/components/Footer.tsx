import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const socials = [
  {
    label: 'GitHub',
    href:  'https://github.com/yourusername',
    brand: '#ffffff',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href:  'https://linkedin.com/in/yourusername',
    brand: '#0A66C2',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href:  'https://x.com/yourusername',
    brand: '#ffffff',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href:  'mailto:tharunkumar@email.com',
    brand: '#EA4335',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
]

const navLinks = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Contact',    href: '#contact'    },
]

const TILE_SIZE = 80
const SIDE_COLS = 2
const SIDE_ROWS = 6
const BOT_ROWS  = 2
const BOT_COLS  = 30

const plasmaGradients = [
  ['#a855f7', '#06b6d4'],
  ['#06b6d4', '#ec4899'],
  ['#ec4899', '#8b5cf6'],
  ['#8b5cf6', '#a855f7'],
  ['#a855f7', '#ec4899'],
  ['#06b6d4', '#8b5cf6'],
]

// First tile (index 0) on each side is auto-active
const LEFT_AUTO  = [0]
const RIGHT_AUTO = [1]

function PlasmaTile({
  index,
  autoActive = false,
}: {
  index:       number
  autoActive?: boolean
}) {
  const [g1, g2] = plasmaGradients[index % plasmaGradients.length]

  return (
    <div
      className={`plasma-tile ${autoActive ? 'plasma-tile--auto' : ''}`}
      style={{
        width:  TILE_SIZE,
        height: TILE_SIZE,
        ['--g1' as string]: g1,
        ['--g2' as string]: g2,
      } as React.CSSProperties}
    />
  )
}

function SideTileGrid({ side }: { side: 'left' | 'right' }) {
  const autoSet = side === 'left' ? LEFT_AUTO : RIGHT_AUTO
  const total   = SIDE_COLS * SIDE_ROWS

  return (
    <div
      className="hidden lg:grid absolute top-1/2 -translate-y-1/2 z-0 pointer-events-auto"
      style={{
        [side]:              0,
        gridTemplateColumns: `repeat(${SIDE_COLS}, ${TILE_SIZE}px)`,
        gridTemplateRows:    `repeat(${SIDE_ROWS}, ${TILE_SIZE}px)`,
        maskImage:           'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
        WebkitMaskImage:     'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
      }}
    >
      {Array.from({ length: total }, (_, i) => (
        <PlasmaTile
          key={i}
          index={i + (side === 'right' ? 3 : 0)}
          autoActive={autoSet.includes(i)}
        />
      ))}
    </div>
  )
}

function BottomTileGrid() {
  const total = BOT_COLS * BOT_ROWS
  return (
    <div
      // Hidden below sm — no tiles or hover/glow effect on small screens.
      // Reappears from sm: up, same as before.
      className="hidden sm:grid absolute left-0 right-0 bottom-0 z-0 pointer-events-auto overflow-hidden"
      style={{
        gridTemplateColumns: `repeat(${BOT_COLS}, ${TILE_SIZE}px)`,
        gridTemplateRows:    `repeat(${BOT_ROWS}, ${TILE_SIZE}px)`,
        maskImage:           'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage:     'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      {Array.from({ length: total }, (_, i) => (
        <PlasmaTile
          key={i}
          index={i}
          autoActive={false}
        />
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- */
/*  Shared bits used by both the mobile and desktop layouts          */
/* ---------------------------------------------------------------- */

function NavColumn({ align }: { align: 'center' | 'left' }) {
  const wrap  = align === 'left' ? 'items-start' : 'items-center'
  const label = align === 'left' ? 'text-left'   : 'text-center'
  return (
    <div className={`flex flex-col ${wrap}`}>
      <p className={`text-white/20 text-[10px] tracking-[0.2em] uppercase mb-5 font-mono ${label}`}>
        {'Navigation'}
      </p>
      <ul className={`flex flex-col ${wrap} gap-3`}>
        {navLinks.map(link => (
          <li key={link.href}>
            <button
              type="button"
              onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm text-white/35 hover:text-[#DCDCAA] transition-colors duration-200 group flex items-center gap-2"
            >
              <span
                className="w-0 group-hover:w-3 h-px transition-all duration-300 inline-block"
                style={{ background: '#DCDCAA' }}
              />
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ConnectColumn({ align }: { align: 'center' | 'left' }) {
  const wrap  = align === 'left' ? 'items-start' : 'items-center'
  const label = align === 'left' ? 'text-left'   : 'text-center'
  return (
    <div className={`flex flex-col ${wrap}`}>
      <p className={`text-white/20 text-[10px] tracking-[0.2em] uppercase mb-5 font-mono ${label}`}>
        {'Connect'}
      </p>
      <ul className={`flex flex-col ${wrap} gap-3`}>
        {socials.map(s => (
          <li key={s.label}>
            {/* "group" is on the whole link, so hovering the name OR the icon
                triggers the brand color via group-hover on the icon span. */}
            <motion.a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="group flex items-center gap-3 text-sm text-white/35 hover:text-white transition-colors duration-200"
              style={{ ['--brand' as any]: s.brand }}
            >
              <span className="text-white/20 transition-colors duration-200 group-hover:[color:var(--brand)]">
                {s.icon}
              </span>
              {s.label}
              <span className="text-white/10 group-hover:text-white/30 transition-colors ml-2 text-xs">
                {'↗'}
              </span>
            </motion.a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const topRef    = useRef<HTMLDivElement>(null)
  const midRef    = useRef<HTMLDivElement>(null)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    gsap.fromTo(topRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: topRef.current, start: 'top 92%' } }
    )
    gsap.fromTo(midRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: midRef.current, start: 'top 94%' } }
    )
  }, [])

  const backToTopButton = (
    <div className="relative">
      <motion.button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ y: -3 }}
        className="transition-colors duration-200 rounded-lg p-2"
        style={{ color: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.08)' }}
        onMouseOver={e => {
          const el = e.currentTarget as HTMLElement
          el.style.borderColor = 'rgba(168,85,247,0.4)'
          el.style.color       = '#a855f7'
        }}
        onMouseOut={e => {
          const el = e.currentTarget as HTMLElement
          el.style.borderColor = 'rgba(255,255,255,0.08)'
          el.style.color       = 'rgba(255,255,255,0.2)'
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none"
          >
            <div
              className="px-2.5 py-1 rounded-md text-[10px] font-medium text-white whitespace-nowrap"
              style={{
                background:     'rgba(168,85,247,0.15)',
                border:         '1px solid rgba(168,85,247,0.25)',
                backdropFilter: 'blur(8px)',
              }}
            >
              {'Back to top'}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0"
                style={{
                  borderLeft:  '4px solid transparent',
                  borderRight: '4px solid transparent',
                  borderTop:   '4px solid rgba(168,85,247,0.25)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <footer className="bg-black relative overflow-hidden">

      {/* Top gradient border */}
      <div
        className="w-full h-px"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(168,85,247,0.5) 30%, rgba(6,182,212,0.5) 70%, transparent)',
        }}
      />

      {/* Tile edges — all hidden below sm (side tiles were already lg-only) */}
      <SideTileGrid side="left"  />
      <SideTileGrid side="right" />
      <BottomTileGrid />

      {/* NOTE: this wrapper is the elevated (z-10) content layer. Nothing
          that needs to sit *over* the bottom tile strip should live in
          here — see the spacer below, which is intentionally rendered
          as a sibling, outside this wrapper, so it can't swallow hover
          events meant for the tiles underneath it. */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">

        <div ref={topRef} className="opacity-0 py-10 sm:py-14 border-b border-white/[0.04]">

          {/* ---------- Mobile / small screens ---------- */}
          <div className="flex sm:hidden flex-col items-center justify-center gap-8">

            {/* Nav + Connect — same level, side by side */}
            <div className="flex flex-row items-start justify-center gap-14">
              <NavColumn align="center" />
              <div className="w-px self-stretch bg-white/[0.05]" />
              <ConnectColumn align="center" />
            </div>

            {/* Quote — single line, centered below */}
            <blockquote
              className="relative leading-relaxed text-white/80 text-center px-8"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle:  'italic',
                fontSize:   'clamp(0.7rem, 3.6vw, 1.05rem)',
                whiteSpace: 'nowrap',
                borderLeft: '2px solid rgba(255,255,255,0.15)',
              }}
            >
              <span
                aria-hidden="true"
                className="absolute -top-2 left-2 text-3xl select-none"
                style={{ fontFamily: 'Georgia, serif', color: '#DCDCAA' }}
              >
                {'"'}
              </span>
              {'In a world where you can be anything, be kind.'}
            </blockquote>

          </div>

          {/* ---------- sm and up ---------- */}
          <div className="hidden sm:flex flex-row items-start justify-center gap-6 md:gap-10">

            <div className="flex-1">
              <NavColumn align="left" />
            </div>

            <div className="w-px self-stretch bg-white/[0.05]" />

            <div className="flex-1">
              <ConnectColumn align="left" />
            </div>

            <div className="flex-1 self-stretch flex flex-col items-start justify-center">
              <blockquote
                className="relative leading-relaxed text-white/80 px-6 text-left"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle:  'italic',
                  fontSize:   '1.05rem',
                  borderLeft: '2px solid rgba(255,255,255,0.15)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1 text-3xl sm:text-4xl select-none"
                  style={{ fontFamily: 'Georgia, serif', color: '#DCDCAA' }}
                >
                  {'"'}
                </span>
                {/* Each line is forced not to wrap, so it always renders
                    as exactly two lines regardless of container width. */}
                <span className="block" style={{ whiteSpace: 'nowrap' }}>
                  {'In a world where you can be anything,'}
                </span>
                <span className="block" style={{ whiteSpace: 'nowrap' }}>
                  {'be kind.'}
                </span>
              </blockquote>
            </div>

          </div>

        </div>

        {/* Bottom bar */}
        <div ref={midRef} className="opacity-0 pt-6 pb-4">

          {/* ---------- Mobile / small screens — copyright below "Designed & built by" ---------- */}
          <div className="flex sm:hidden flex-col items-center gap-4">
            <div className="flex flex-col items-center gap-1 text-center">
              <p className="text-xs text-white/35">
                {'Designed & built by Tharun'}
              </p>
              <p className="text-white/15 text-xs font-mono">
                {'© 2026 Tharun Kumar S'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              {backToTopButton}
            </div>
          </div>

          {/* ---------- sm and up — original spread layout, "Designed & built by" back in the middle ---------- */}
          <div className="hidden sm:flex flex-wrap items-center justify-between gap-4">
            <p className="text-white/15 text-xs font-mono">
              {'© 2026 Tharun Kumar S'}
            </p>

            <p className="text-xs text-white/35">
              {'Designed & built by Tharun'}
            </p>

            <div className="flex items-center gap-4">
              {backToTopButton}
            </div>
          </div>

        </div>

      </div>
      {/* ^ elevated (z-10) wrapper closes here — everything after this
          point is NOT inside it, which is what lets hover reach the
          tiles in the strip below. */}

      {/* Spacer reserving room for the bottom tile strip. Zero height on
          small screens (no tiles there to reserve space for), restored
          from sm: up to match BottomTileGrid's actual height. */}
      <div className="h-0 sm:h-[160px]" />

      <style>{`
        @keyframes gradientShift {
          0%   { background-position: 0%   center; }
          100% { background-position: 200% center; }
        }

        @keyframes plasmaFlow {
          0%   { background-position: 0%   50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0%   50%; }
        }

        @keyframes plasmaBreath {
          0%,100% { opacity: 0.45; background-position: 0%   50%; }
          50%      { opacity: 0.75; background-position: 100% 50%; }
        }

        .plasma-tile {
          position:         relative;
          border:           1px solid rgba(255,255,255,0.04);
          background-color: transparent;
          overflow:         hidden;
          transition:       border-color 0.3s ease;
          cursor:           crosshair;
          flex-shrink:      0;
        }

        .plasma-tile::before {
          content:              '';
          position:             absolute;
          inset:                0;
          background:           linear-gradient(135deg, var(--g1), var(--g2), var(--g1));
          background-size:      300% 300%;
          opacity:              0;
          transition:           opacity 0.4s ease;
          animation:            plasmaFlow 3s ease infinite;
          animation-play-state: paused;
        }

        .plasma-tile::after {
          content:    '';
          position:   absolute;
          inset:      0;
          box-shadow: inset 0 0 20px var(--g1), inset 0 0 8px var(--g2);
          opacity:    0;
          transition: opacity 0.4s ease;
        }

        .plasma-tile:hover {
          border-color: rgba(255,255,255,0.15);
          z-index: 2;
        }
        .plasma-tile:hover::before {
          opacity:              0.7;
          animation-play-state: running;
        }
        .plasma-tile:hover::after {
          opacity: 1;
        }

        /* Auto-active — always glowing, breathes slowly */
        .plasma-tile--auto::before {
          opacity:              0.45;
          animation-play-state: running;
          animation-name:       plasmaBreath;
          animation-duration:   2.5s;
        }
        .plasma-tile--auto::after {
          opacity: 0.55;
        }
        .plasma-tile--auto {
          border-color: rgba(255,255,255,0.1);
        }
        .plasma-tile--auto:hover::before {
          opacity:           0.85;
          animation-name:    plasmaFlow;
          animation-duration: 3s;
        }
        .plasma-tile--auto:hover::after {
          opacity: 1;
        }
      `}</style>
    </footer>
  )
}