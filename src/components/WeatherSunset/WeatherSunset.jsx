import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  TemperatureIcon,
  SunsetIcon,
  SeaBreezeIcon,
  CameraSpotIcon,
} from './icons.jsx'
import './WeatherSunset.css'

const HEADING = "What to Expect"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.3 },
  },
}

const letter = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const petalPositions = [
  { top: '4%', right: '3%', size: 60, delay: 1.4 },
  { top: '16%', right: '12%', size: 44, delay: 1.7 },
  { bottom: '10%', right: '2%', size: 52, delay: 2 },
  { bottom: '30%', right: '18%', size: 36, delay: 2.3 },
]

const ITEMS = [
  {
    Icon: TemperatureIcon,
    title: 'TEMPERATURE',
    value: '24°C – 28°C',
    desc: 'Perfect weather',
    long: 'June brings warm, sunny days along the Amalfi Coast with comfortable evenings — pack light, breathable fabrics for daytime and a light layer for the sea breeze after sunset.',
  },
  {
    Icon: SunsetIcon,
    title: 'SUNSET TIME',
    value: '8:45 PM',
    desc: 'Golden hour magic',
    long: 'Sunsets stretch late into the evening in June, painting the cliffs and water in gold and pink — a perfect time for photos on any terrace facing west.',
  },
  {
    Icon: SeaBreezeIcon,
    title: 'SEA BREEZE',
    value: 'Light & refreshing',
    desc: 'Throughout the day',
    long: 'A gentle breeze rolls in off the water most afternoons, keeping the coast comfortable even at peak sun — a light scarf or shawl is a nice touch for evening events.',
  },
  {
    Icon: CameraSpotIcon,
    title: 'BEST PHOTO SPOTS',
    value: 'Sunset terrace, Cliffs, Beach & Streets',
    desc: 'Where to shoot',
    long: 'The sunset terrace offers the classic coastline shot, the cliffside paths give dramatic backdrops, and the narrow lemon-lined streets are perfect for candid, colorful photos any time of day.',
  },
]

const AUTOPLAY_DELAY = 4500

function WeatherSunset() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  const [cardsPerView, setCardsPerView] = useState(3)
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [expandedIndex, setExpandedIndex] = useState(null)

  const totalPages = Math.max(1, ITEMS.length - cardsPerView + 1)

  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 700) setCardsPerView(1)
      else if (window.innerWidth < 1000) setCardsPerView(2)
      else setCardsPerView(3)
    }
    updateCards()
    window.addEventListener('resize', updateCards)
    return () => window.removeEventListener('resize', updateCards)
  }, [])

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % totalPages)
  }, [totalPages])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + totalPages) % totalPages)
  }, [totalPages])

  const goTo = (i) => setIndex(Math.max(0, Math.min(i, totalPages - 1)))

  useEffect(() => {
    if (isPaused || !inView || expandedIndex !== null) return
    const timer = setInterval(next, AUTOPLAY_DELAY)
    return () => clearInterval(timer)
  }, [isPaused, inView, next, expandedIndex])

  const handleDragEnd = (e, info) => {
    const threshold = 60
    if (info.offset.x < -threshold) next()
    else if (info.offset.x > threshold) prev()
  }

  const cardWidthPercent = 100 / cardsPerView

  // Lock background scroll while a card is expanded
  useEffect(() => {
    document.body.style.overflow = expandedIndex !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [expandedIndex])

  return (
    <section className="weather-sunset" ref={sectionRef}>
      <div className="weather-bg">
        <img
          src="/assets/images/weather/weather-bg.jpg"
          alt=""
          className="weather-bg-image"
        />
        <div className="weather-overlay" />
      </div>

      <div className="weather-petals">
        {petalPositions.map((p, i) => (
          <motion.img
            key={i}
            src="/assets/images/welcome/petal.png"
            alt=""
            className="weather-petal"
            style={{ top: p.top, bottom: p.bottom, right: p.right, width: p.size }}
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1, y: [0, -10, 0] } : {}}
            transition={{
              opacity: { duration: 0.8, delay: p.delay },
              scale: { duration: 0.8, delay: p.delay, ease: 'backOut' },
              y: { duration: 5 + i, delay: p.delay + 1, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        ))}
      </div>

      <div className="weather-content">
        <motion.h2
          className="weather-heading"
          variants={letterContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {HEADING.split('').map((char, i) => (
            <motion.span key={i} variants={letter}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h2>

        <motion.img
          src="/assets/icons/lemon-branch.png"
          alt=""
          className="weather-lemon"
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 1, ease: 'backOut' }}
        />

        <div
          className="weather-carousel-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button className="weather-arrow weather-arrow--left" onClick={prev} aria-label="Previous">
            <ArrowIcon direction="left" />
          </button>

          <div className="weather-carousel-viewport">
            <motion.div
              className="weather-carousel-track"
              animate={{ x: `-${index * cardWidthPercent}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
            >
              {ITEMS.map((item, i) => (
                <WeatherCard
                  key={item.title}
                  item={item}
                  index={i}
                  inView={inView}
                  widthPercent={cardWidthPercent}
                  onExpand={() => setExpandedIndex(i)}
                  isExpanded={expandedIndex === i}
                />
              ))}
            </motion.div>
          </div>

          <button className="weather-arrow weather-arrow--right" onClick={next} aria-label="Next">
            <ArrowIcon direction="right" />
          </button>
        </div>

        <div className="weather-dots">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} className="weather-dot-btn" onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`}>
              <motion.span
                className="weather-dot"
                animate={{
                  width: i === index ? 22 : 8,
                  backgroundColor: i === index ? '#fff' : 'rgba(255,255,255,0.5)',
                  boxShadow: i === index ? '0 0 8px rgba(255,255,255,0.7)' : '0 0 0px rgba(255,255,255,0)',
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Full-screen expanded overlay */}
      <AnimatePresence>
        {expandedIndex !== null && (
          <motion.div
            className="weather-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setExpandedIndex(null)}
          >
            <motion.div
              layoutId={`weather-card-${expandedIndex}`}
              className="weather-expanded-card"
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
            >
              <motion.button
                className="weather-close-btn"
                onClick={() => setExpandedIndex(null)}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
              >
                ✕
              </motion.button>

              <motion.div
                className="weather-expanded-icon"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.35, ease: 'backOut' }}
              >
                {React.createElement(ITEMS[expandedIndex].Icon)}
              </motion.div>

              <motion.h3
                className="weather-expanded-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
              >
                {ITEMS[expandedIndex].title}
              </motion.h3>

              <motion.p
                className="weather-expanded-value"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
              >
                {ITEMS[expandedIndex].value}
              </motion.p>

              <motion.p
                className="weather-expanded-desc"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.65 }}
              >
                {ITEMS[expandedIndex].long}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function WeatherCard({ item, index, inView, widthPercent, onExpand, isExpanded }) {
  const Icon = item.Icon
  return (
    <motion.div
      className="weather-card-outer"
      style={{ width: `${widthPercent}%` }}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 + index * 0.2, ease: 'easeOut' }}
    >
      <motion.div
        layoutId={`weather-card-${index}`}
        className="weather-card"
        onClick={onExpand}
        whileHover={{ y: -12, scale: 1.06, zIndex: 5, boxShadow: '0 22px 40px rgba(0,0,0,0.25)' }}
        style={{ opacity: isExpanded ? 0 : 1 }}
      >
        <motion.div
          className="weather-card-icon"
          initial={{ scale: 0 }}
          animate={inView ? { scale: [0, 1.2, 1] } : {}}
          transition={{ duration: 0.6, delay: 0.55 + index * 0.2, ease: 'easeOut' }}
        >
          <Icon />
        </motion.div>
        <h3 className="weather-card-value">{item.value}</h3>
        <p className="weather-card-title">{item.title}</p>
        <p className="weather-card-desc">{item.desc}</p>
        <span className="weather-expand-hint">Click to expand ⤢</span>
      </motion.div>
    </motion.div>
  )
}

function ArrowIcon({ direction }) {
  const rotate = direction === 'left' ? 180 : 0
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1e3a5f" strokeWidth="2" style={{ transform: `rotate(${rotate}deg)` }}>
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default WeatherSunset