import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import './ThingsToExplore.css'

const HEADING = "Things to Explore"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.3 },
  },
}

const letter = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const ITEMS = [
  { img: '/assets/images/explore/explore-1.jpg', title: 'BEACH', desc: 'Relax & unwind' },
  { img: '/assets/images/explore/explore-2.jpg', title: 'LEMON GARDENS', desc: 'A slice of paradise' },
  { img: '/assets/images/explore/explore-3.jpg', title: 'CAFÉS', desc: 'Local flavors' },
  { img: '/assets/images/explore/explore-4.jpg', title: 'BOAT RIDES', desc: 'Sail the coast' },
  { img: '/assets/images/explore/explore-5.jpg', title: 'SHOPPING STREETS', desc: 'Boutiques & more' },
]

const AUTOPLAY_DELAY = 4000

function ThingsToExplore() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  const [cardsPerView, setCardsPerView] = useState(3)
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  const totalPages = ITEMS.length - cardsPerView + 1

  // Responsive cards-per-view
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

  const goTo = useCallback(
    (newIndex) => {
      setDirection(newIndex > index ? 1 : -1)
      const clamped = Math.max(0, Math.min(newIndex, totalPages - 1))
      setIndex(clamped)
    },
    [index, totalPages]
  )

  const next = useCallback(() => {
    setDirection(1)
    setIndex((i) => (i + 1) % totalPages)
  }, [totalPages])

  const prev = useCallback(() => {
    setDirection(-1)
    setIndex((i) => (i - 1 + totalPages) % totalPages)
  }, [totalPages])

  // Autoplay
  useEffect(() => {
    if (isPaused || !inView) return
    const timer = setInterval(next, AUTOPLAY_DELAY)
    return () => clearInterval(timer)
  }, [isPaused, inView, next])

  const handleDragEnd = (e, info) => {
    const threshold = 60
    if (info.offset.x < -threshold) next()
    else if (info.offset.x > threshold) prev()
  }

  const cardWidthPercent = 100 / cardsPerView

  return (
    <section className="explore" ref={sectionRef}>
      <motion.h2
        className="explore-heading"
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
        className="explore-lemon"
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 1, ease: 'backOut' }}
      />

      <div
        className="carousel-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button className="carousel-arrow carousel-arrow--left" onClick={prev} aria-label="Previous">
          <ArrowIcon direction="left" />
        </button>

        <div className="carousel-viewport">
          <motion.div
            className="carousel-track"
            animate={{ x: `-${index * cardWidthPercent}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
          >
            {ITEMS.map((item, i) => (
              <ExploreCard
                key={item.title}
                item={item}
                index={i}
                inView={inView}
                widthPercent={cardWidthPercent}
              />
            ))}
          </motion.div>
        </div>

        <button className="carousel-arrow carousel-arrow--right" onClick={next} aria-label="Next">
          <ArrowIcon direction="right" />
        </button>
      </div>

      <motion.div
        className="carousel-dots"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 2.2 }}
      >
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            className="dot-btn"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          >
            <motion.span
              className="dot"
              animate={{
                width: i === index ? 22 : 8,
                backgroundColor: i === index ? '#1e3a5f' : '#c9c2b6',
                boxShadow:
                  i === index
                    ? '0 0 8px rgba(30,58,95,0.5)'
                    : '0 0 0px rgba(30,58,95,0)',
              }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </button>
        ))}
      </motion.div>
    </section>
  )
}

function ExploreCard({ item, index, inView, widthPercent }) {
  return (
    <motion.div
      className="explore-card"
      style={{ width: `${widthPercent}%` }}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 + index * 0.2, ease: 'easeOut' }}
      whileHover={{ y: -10 }}
    >
      <div className="explore-card-inner">
        <div className="explore-image-wrapper">
          <img src={item.img} alt={item.title} className="explore-image" draggable={false} />
          <div className="explore-card-glow" />
        </div>
        <motion.h3
          className="explore-title"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 + index * 0.2 }}
        >
          {item.title}
        </motion.h3>
        <motion.p
          className="explore-desc"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.95 + index * 0.2 }}
        >
          {item.desc}
        </motion.p>
      </div>
    </motion.div>
  )
}

function ArrowIcon({ direction }) {
  const rotate = direction === 'left' ? 180 : 0
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="#1e3a5f"
      strokeWidth="2"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default ThingsToExplore