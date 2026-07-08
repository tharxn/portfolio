import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { gsap } from 'gsap'
import { heroData } from '../data'
import SideRays from './SideRays'

function TypewriterRole({ roles }: { roles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [cursorOn, setCursorOn] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => setCursorOn((p) => !p), 530)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const current = roles[currentIndex]
    let t: ReturnType<typeof setTimeout>
    if (!isDeleting && displayed.length < current.length) {
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 110)
    } else if (!isDeleting && displayed.length === current.length) {
      t = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 60)
    } else {
      setIsDeleting(false)
      setCurrentIndex((p) => (p + 1) % roles.length)
    }
    return () => clearTimeout(t)
  }, [displayed, isDeleting, currentIndex, roles])

  return (
    <div
      className="mb-8 md:mb-10 text-center md:text-left"
      style={{ minHeight: '3.2rem' }}
    >
      <span
        style={{
          fontFamily:  "'Press Start 2P', monospace",
          fontSize: 'clamp(0.72rem, 3.4vw, 1.4rem)',
          color:       '#fff',
          opacity:     0.4,
          letterSpacing: '0.03em',
          lineHeight:  2,
          wordBreak:   'break-word',
          overflowWrap: 'break-word',
          display:     'inline',
        }}
      >
        {displayed}
      </span>
      <span
        style={{
          display:        'inline-block',
          width:         '8px',
          height:        'clamp(0.75rem, 3.4vw, 1.3rem)',
          background:     '#fff',
          marginLeft:     '3px',
          opacity:        cursorOn ? 0.4 : 0,
          transition:     'opacity 0.08s',
          verticalAlign:  '0.1em',
          flexShrink:     0,
        }}
      />
    </div>
  )
}

function TiltedCard() {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springConfig = { stiffness: 150, damping: 20 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onDragStart={(e) => e.preventDefault()}
      style={{ perspective: '800px', userSelect: 'none', WebkitUserSelect: 'none' }}
      className="relative w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-80 lg:w-80 lg:h-96 cursor-default"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full h-full"
      >
        {/* Decorative offset border */}
        <div
          className="absolute -top-3 -right-3 w-full h-full border border-white/10 rounded-2xl"
          style={{ transform: 'translateZ(-8px)' }}
        />

        {/* Main card */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white/5 border border-white/10">

          {/* Shine overlay */}
          <motion.div
            style={{
              background: useTransform(
                [x, y],
                ([lx, ly]) =>
                  `radial-gradient(circle at ${((lx as number) + 0.5) * 100}% ${((ly as number) + 0.5) * 100}%, rgba(255,255,255,0.08) 0%, transparent 60%)`
              ),
            }}
            className="absolute inset-0 z-10 pointer-events-none"
          />

          {/* Photo — dragging/selecting disabled so no browser drag-ghost
              or highlight effect appears when the user clicks and drags it */}
          <img
            src="/Tharun.jpeg"
            alt="Tharun Kumar S"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="w-full h-full object-cover object-top pointer-events-none"
            style={{
              transform:        'translateZ(20px) scale(1.35)',
              transformOrigin:  'top center',
              userSelect:       'none',
              WebkitUserSelect: 'none',
              WebkitUserDrag:   'none',
              WebkitTouchCallout: 'none',
            } as React.CSSProperties}
          />

          {/* Role label */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20"
            style={{
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              background: 'rgba(0,0,0,0.45)',
              borderTop: '0.5px solid rgba(255,255,255,0.1)',
              transform: 'translateZ(30px)',
            }}
          >
            <p
              className="text-white/70 text-center py-2.5 sm:py-3 tracking-widest uppercase w-full"
              style={{
                fontFamily: 'monospace',
                fontSize: '0.7rem',
              }}
            >
              {'Full Stack Developer'}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function LeftAmbient() {
  const orbs = [
    { top: '5%',  left: '20px',  size: 4,  color: '#EAB308', dur: 4,  delay: 0    },
    { top: '10%', left: '80px',  size: 3,  color: '#96c8ff', dur: 5,  delay: 1.2  },
    { top: '15%', left: '140px', size: 5,  color: '#EAB308', dur: 6,  delay: 0.5  },
    { top: '20%', left: '35px',  size: 3,  color: '#96c8ff', dur: 4,  delay: 2.1  },
    { top: '25%', left: '110px', size: 4,  color: '#EAB308', dur: 7,  delay: 3.0  },
    { top: '28%', left: '60px',  size: 2,  color: '#96c8ff', dur: 5,  delay: 1.8  },
    { top: '33%', left: '170px', size: 4,  color: '#EAB308', dur: 4,  delay: 0.3  },
    { top: '38%', left: '25px',  size: 3,  color: '#96c8ff', dur: 6,  delay: 4.5  },
    { top: '42%', left: '95px',  size: 5,  color: '#EAB308', dur: 5,  delay: 2.7  },
    { top: '46%', left: '150px', size: 2,  color: '#96c8ff', dur: 8,  delay: 1.0  },
    { top: '50%', left: '45px',  size: 4,  color: '#EAB308', dur: 4,  delay: 3.8  },
    { top: '54%', left: '120px', size: 3,  color: '#96c8ff', dur: 6,  delay: 0.8  },
    { top: '58%', left: '75px',  size: 5,  color: '#EAB308', dur: 5,  delay: 5.2  },
    { top: '62%', left: '30px',  size: 2,  color: '#96c8ff', dur: 4,  delay: 2.4  },
    { top: '66%', left: '160px', size: 4,  color: '#EAB308', dur: 7,  delay: 1.5  },
    { top: '70%', left: '55px',  size: 3,  color: '#96c8ff', dur: 5,  delay: 3.3  },
    { top: '74%', left: '100px', size: 5,  color: '#EAB308', dur: 4,  delay: 0.7  },
    { top: '78%', left: '180px', size: 2,  color: '#96c8ff', dur: 6,  delay: 6.1  },
    { top: '82%', left: '40px',  size: 4,  color: '#EAB308', dur: 5,  delay: 2.0  },
    { top: '86%', left: '130px', size: 3,  color: '#96c8ff', dur: 4,  delay: 4.0  },
    { top: '90%', left: '70px',  size: 5,  color: '#EAB308', dur: 7,  delay: 1.3  },
    { top: '93%', left: '155px', size: 2,  color: '#96c8ff', dur: 5,  delay: 3.6  },
    { top: '12%', left: '200px', size: 3,  color: '#EAB308', dur: 6,  delay: 5.5  },
    { top: '35%', left: '210px', size: 4,  color: '#96c8ff', dur: 4,  delay: 2.9  },
    { top: '55%', left: '195px', size: 2,  color: '#EAB308', dur: 5,  delay: 0.4  },
    { top: '72%', left: '205px', size: 3,  color: '#96c8ff', dur: 6,  delay: 4.7  },
    { top: '88%', left: '190px', size: 4,  color: '#EAB308', dur: 4,  delay: 1.9  },
    { top: '7%',  left: '230px', size: 2,  color: '#96c8ff', dur: 7,  delay: 3.2  },
    { top: '44%', left: '240px', size: 3,  color: '#EAB308', dur: 5,  delay: 6.4  },
    { top: '67%', left: '225px', size: 4,  color: '#96c8ff', dur: 4,  delay: 2.2  },
  ]

  return (
    <div
      className="hidden sm:block pointer-events-none absolute left-0 top-0 h-full z-0 overflow-hidden"
      style={{ width: '280px' }}
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0, 1, 0],
            scale:   [0.4, 1, 0.4],
          }}
          transition={{
            duration:   orb.dur,
            delay:      orb.delay,
            repeat:     Infinity,
            ease:       'easeInOut',
            repeatDelay: orb.dur * 0.3 + orb.delay * 0.1,
          }}
          style={{
            position:     'absolute',
            top:          orb.top,
            left:         orb.left,
            width:        `${orb.size}px`,
            height:       `${orb.size}px`,
            borderRadius: '50%',
            background:   orb.color,
            filter:       `blur(${orb.size * 0.4}px)`,
            willChange:   'transform, opacity',
          }}
        />
      ))}

      {/* Fade into page */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, transparent 0%, black 100%)',
        }}
      />
    </div>
  )
}

export default function Hero() {
  const greetRef = useRef<HTMLParagraphElement>(null)
  const nameRef  = useRef<HTMLHeadingElement>(null)
  const roleRef  = useRef<HTMLDivElement>(null)
  const descRef  = useRef<HTMLParagraphElement>(null)
  const ctaRef   = useRef<HTMLDivElement>(null)
  const imgRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo(greetRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(nameRef.current,  { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
      .fromTo(roleRef.current,  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .fromTo(descRef.current,  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')
      .fromTo(ctaRef.current,   { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')
      .fromTo(imgRef.current,   { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.8')
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-black overflow-hidden py-24 md:py-0"
    >
      {/* Dot grid */}
      {/* SideRays background */}
      <LeftAmbient />
<div className="absolute inset-0 z-0">
  <SideRays
  speed={2.5}
  rayColor1="#EAB308"
  rayColor2="#96c8ff"
  intensity={2}
  spread={2}
  origin="top-right"
  tilt={0}
  saturation={1.5}
  blend={0.75}
  falloff={1.6}
  opacity={1.0}
/>
</div>

{/* Dot grid on top */}
<div
  className="pointer-events-none absolute inset-0 z-[1]"
  style={{
    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
    backgroundSize:  '28px 28px',
  }}
/>

{/* Bottom fade */}
<div
  className="pointer-events-none absolute inset-0 z-[1]"
  style={{ background: 'linear-gradient(to bottom, transparent 50%, black 100%)' }}
/>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, transparent 60%, black 100%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        {/* Stacked (card below text) on mobile/tablet, side-by-side row from md up — same as original desktop layout */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">

          {/* TEXT */}
          <div className="flex-1 max-w-xl text-center md:text-left">

            <p
              ref={greetRef}
              className="text-white/35 text-xs sm:text-sm font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase mb-3 sm:mb-4 opacity-0"
            >
              {heroData.greeting}
            </p>

            <h1
              ref={nameRef}
              className="leading-none mb-4 opacity-0"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontWeight: 400,
                fontSize: 'clamp(2.5rem, 11vw, 4.5rem)',
                letterSpacing: '-0.01em',
                color: '#DCDCAA',
              }}
            >
              {heroData.name}
            </h1>

            <div ref={roleRef} className="opacity-0">
              <TypewriterRole roles={heroData.roles} />
            </div>

            <p
              ref={descRef}
              className="text-white/40 text-sm sm:text-base md:text-lg max-w-md mx-auto md:mx-0 leading-relaxed mb-8 sm:mb-10 opacity-0"
            >
              {heroData.description}
            </p>

            <div ref={ctaRef} className="flex flex-wrap justify-center md:justify-start gap-4 opacity-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  document.querySelector(heroData.cta.primary.href)
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-white hover:bg-white/90 text-black text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                {heroData.cta.primary.label}
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  document.querySelector(heroData.cta.secondary.href)
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg border border-white/20 text-white/60 hover:text-white hover:border-white/50 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer"
              >
                {heroData.cta.secondary.label}
              </motion.button>
            </div>
          </div>

          {/* CARD — its own line below the text on mobile/tablet, beside it from md up */}
          <div ref={imgRef} className="flex flex-shrink-0 opacity-0">
            <TiltedCard />
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-white/20"
        >
          <ArrowDown size={20} />
        </motion.div>
      </div>
    </section>
  )
}