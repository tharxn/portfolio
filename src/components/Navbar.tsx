import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]     = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileNavRef            = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive('#' + entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => s && observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Close the mobile dropdown when clicking/tapping anywhere outside it
  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (mobileNavRef.current && !mobileNavRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">

      {/* ---------- Desktop / md and up — bar now spans full browser width;
           inner content stays centered/max-width so links don't stretch
           out to the edges, only the background/border does ---------- */}
      <nav
        className={`hidden md:block w-full transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-md border-b border-white/[0.06]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="justify-self-start font-semibold text-2xl tracking-tight hover:opacity-60 transition-opacity cursor-pointer"
          >
            <span style={{ color: '#DCDCAA' }}>{'t'}</span>
            <span className="text-white/40">{'.'}</span>
          </button>

          {/* Links — centered regardless of logo width */}
          <ul className="justify-self-center flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  label={link.label}
                  href={link.href}
                  isActive={active === link.href}
                  onClick={() => handleNavClick(link.href)}
                />
              </li>
            ))}
          </ul>

          {/* Empty spacer column — mirrors the logo's column so the center
              column (links) stays visually centered in the bar */}
          <div />
        </div>
      </nav>

      {/* ---------- Mobile / below md — floating pill nav, always transparent+glassy,
           deliberately ignores `scrolled` so it never solidifies like the desktop bar ---------- */}
      <div ref={mobileNavRef} className="md:hidden px-4 pt-4">
        <nav
          className="flex items-center justify-between rounded-full pl-5 pr-2 py-2 border border-white/10"
          style={{
            background:     'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-semibold text-xl tracking-tight hover:opacity-60 transition-opacity cursor-pointer"
          >
            <span style={{ color: '#DCDCAA' }}>{'t'}</span>
            <span className="text-white/40">{'.'}</span>
          </button>

          {/* Hamburger — morphs into an X instead of instantly swapping icons */}
          <button
            type="button"
            className="text-white/70 hover:text-white transition-colors rounded-full p-2 cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <HamburgerIcon open={menuOpen} />
          </button>
        </nav>

        {/* Mobile dropdown — floats just below the pill, same glassy treatment */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-white/10 px-6 py-5"
              style={{
                background:     'rgba(10,10,10,0.75)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
            >
              <ul className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.href)}
                      className={`text-sm font-medium transition-colors cursor-pointer ${
                        active === link.href
                          ? 'text-[#DCDCAA]'
                          : 'text-white/40 hover:text-[#DCDCAA]'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </header>
  )
}

interface NavLinkProps {
  label: string
  href: string
  isActive: boolean
  onClick: () => void
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="relative w-5 h-4 flex flex-col justify-between">
      <motion.span
        className="block h-[2px] w-full rounded-full bg-current origin-center"
        animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      />
      <motion.span
        className="block h-[2px] w-full rounded-full bg-current"
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
      />
      <motion.span
        className="block h-[2px] w-full rounded-full bg-current origin-center"
        animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      />
    </div>
  )
}

function NavLink({ label, isActive, onClick }: NavLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative group text-sm font-medium tracking-wide py-1 cursor-pointer"
    >
      <span
        className={`transition-colors duration-200 ${
          isActive ? 'text-[#DCDCAA]' : 'text-white/40 group-hover:text-[#DCDCAA]'
        }`}
      >
        {label}
      </span>

      {/* Hover underline — tan-yellow instead of white */}
      <span
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] w-0 group-hover:w-full transition-all duration-300 ease-out"
        style={{
          background: 'linear-gradient(90deg, transparent, #DCDCAA 30%, #DCDCAA 70%, transparent)',
        }}
      />
      {isActive && (
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] w-full"
          style={{
            background: 'linear-gradient(90deg, transparent, #DCDCAA 30%, #DCDCAA 70%, transparent)',
          }}
        />
      )}
    </button>
  )
}