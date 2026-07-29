import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Hero.css'

// ⚠️ Update this to your real wedding date/time
const TARGET_DATE = new Date('2026-06-20T00:00:00')

const NAV_LINKS = ['HOME', 'OUR JOURNEY', 'ITINERARY', 'TRAVEL', 'RSVP', 'GALLERY']

function getTimeLeft() {
  const now = new Date()
  const diff = Math.max(0, TARGET_DATE - now)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

function CountdownBox({ value, label }) {
  return (
    <div className="countdown-box">
      <div className="countdown-number-wrapper">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            className="countdown-number"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {String(value).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="countdown-label">{label}</span>
    </div>
  )
}

function Hero() {
  const [time, setTime] = useState(getTimeLeft())
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [curtainOpen, setCurtainOpen] = useState(false)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const buttonRef = useRef(null)
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 })

  // Slide-up transition state for "Begin the Journey"
  const [transitioning, setTransitioning] = useState(false)
  const [overlayPhase, setOverlayPhase] = useState('idle') // idle | in | out

  useEffect(() => {
    const t = setTimeout(() => setCurtainOpen(true), 150)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window
    const x = (e.clientX / innerWidth - 0.5) * 20
    const y = (e.clientY / innerHeight - 0.5) * 20
    setParallax({ x, y })
  }

  const handleBtnMouseMove = (e) => {
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setBtnOffset({ x: x * 0.25, y: y * 0.25 })
  }
  const resetBtnOffset = () => setBtnOffset({ x: 0, y: 0 })

  // "Begin the Journey" — slide-up overlay transition into the Welcome section
  const handleBeginJourney = () => {
    if (transitioning) return
    setTransitioning(true)
    setOverlayPhase('in') // overlay slides up to fully cover the screen
  }

  const handleOverlayInComplete = () => {
    // Screen is fully covered now — jump-scroll instantly while hidden
    const target = document.getElementById('welcome-section')
    if (target) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    setOverlayPhase('out') // overlay continues sliding up and off, revealing Welcome
  }

  const handleOverlayOutComplete = () => {
    setTransitioning(false)
    setOverlayPhase('idle')
  }

  return (
    <div className="hero" onMouseMove={handleMouseMove}>
      <motion.div
        className="hero-bg"
        style={{
          transform: `translate(${parallax.x}px, ${parallax.y}px) scale(1.08)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="hero-bg-image" />
        <div className="hero-overlay" />
      </motion.div>

      <div className="particles">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${(i * 7) % 100}%`,
              animationDelay: `${i * 0.9}s`,
              animationDuration: `${8 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <motion.nav
        className={`hero-nav ${scrolled ? 'hero-nav--scrolled' : ''}`}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link} className="nav-link-item">
              <span className="nav-link">{link}</span>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
          onClick={() => setMenuOpen((m) => !m)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {NAV_LINKS.map((link) => (
              <span key={link} className="mobile-menu-link">
                {link}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hero-content">
        <motion.p
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Save the Date
        </motion.p>

        <motion.h1
          className="hero-names"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3 }}
        >
          <span className="shimmer-text">ANANYA &amp; RISHABH</span>
        </motion.h1>

        <motion.p
          className="hero-date"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          20 &bull; 06 &bull; 2026
        </motion.p>

        <motion.p
          className="hero-location"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          AMALFI COAST, ITALY
        </motion.p>

        <motion.div
          className="countdown-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
        >
          <CountdownBox value={time.days} label="DAYS" />
          <CountdownBox value={time.hours} label="HOURS" />
          <CountdownBox value={time.minutes} label="MINUTES" />
          <CountdownBox value={time.seconds} label="SECONDS" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.4 }}
          className="button-wrapper"
        >
          <motion.button
            ref={buttonRef}
            className="begin-btn"
            onMouseMove={handleBtnMouseMove}
            onMouseLeave={resetBtnOffset}
            onClick={handleBeginJourney}
            animate={{ x: btnOffset.x, y: btnOffset.y }}
            transition={{ type: 'spring', stiffness: 150, damping: 12 }}
            whileTap={{ scale: 0.94 }}
          >
            BEGIN THE JOURNEY
          </motion.button>
          <motion.span
            className="scroll-chevron"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            onClick={handleBeginJourney}
            style={{ cursor: 'pointer' }}
          >
            ⌄
          </motion.span>
        </motion.div>
      </div>

      <AnimatePresence>
        {!curtainOpen && (
          <>
            <motion.div
              className="curtain curtain-top"
              exit={{ y: '-100%' }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="curtain curtain-bottom"
              exit={{ y: '100%' }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Slide-up transition overlay for "Begin the Journey" */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            className="journey-transition-overlay"
            initial={{ y: '100%' }}
            animate={{ y: overlayPhase === 'in' ? '0%' : '-100%' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={() => {
              if (overlayPhase === 'in') handleOverlayInComplete()
              else if (overlayPhase === 'out') handleOverlayOutComplete()
            }}
          >
            <span className="journey-transition-text">Welcome to our story...</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Hero