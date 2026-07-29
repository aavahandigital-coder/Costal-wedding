import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './OurJourney.css'

const HEADING = "Our Journey"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
}

const letter = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const STOPS = [
  { img: '/assets/images/journey/journey-1.jpg', title: 'First Meeting', date: '12.05.2019' },
  { img: '/assets/images/journey/journey-2.jpg', title: 'First Trip', date: '22.08.2020' },
  { img: '/assets/images/journey/journey-3.jpg', title: 'Proposal', date: '14.02.2024' },
  { img: '/assets/images/journey/journey-4.jpg', title: 'Amalfi Wedding', date: '20.06.2026' },
]

// Timing (seconds) at which the path animation "reaches" each stop
const STOP_DELAYS = [0.6, 1.6, 2.6, 3.6]
const PATH_DURATION = 4

function JourneyStop({ stop, delay, sectionInView }) {
  return (
    <div className="journey-stop">
      <motion.div
        className="stop-image-wrapper"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={sectionInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay, ease: 'backOut' }}
        whileHover={{ y: -8, boxShadow: '0 20px 30px rgba(0,0,0,0.25)' }}
      >
        <motion.div
          className="stop-shadow"
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={sectionInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: delay + 0.3 }}
        />
        <img src={stop.img} alt={stop.title} className="stop-image" />
      </motion.div>

      <motion.span
        className="stop-dot"
        initial={{ scale: 0, boxShadow: '0 0 0 rgba(30,58,95,0)' }}
        animate={
          sectionInView
            ? {
                scale: [0, 1.4, 1],
                boxShadow: [
                  '0 0 0 rgba(30,58,95,0)',
                  '0 0 16px rgba(30,58,95,0.6)',
                  '0 0 0 rgba(30,58,95,0)',
                ],
              }
            : {}
        }
        transition={{ duration: 0.8, delay: delay + 0.5 }}
      />

      <motion.h3
        className="stop-title"
        initial={{ opacity: 0, y: 16 }}
        animate={sectionInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: delay + 0.7 }}
      >
        {stop.title}
      </motion.h3>

      <motion.p
        className="stop-date"
        initial={{ opacity: 0, y: 16 }}
        animate={sectionInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: delay + 0.85 }}
      >
        {stop.date}
      </motion.p>
    </div>
  )
}

function OurJourney() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.3 })

  return (
    <section className="our-journey" ref={sectionRef}>
      <motion.h2
        className="journey-heading"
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
        className="journey-lemon"
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 1, ease: 'backOut' }}
      />

      {/* Path with plane travelling along it */}
      <div className="path-wrapper">
        <svg
          className="path-svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <motion.path
            id="journeyPath"
            d="M 30 90 C 250 10, 400 150, 600 60 C 800 -10, 950 140, 1170 30"
            fill="none"
            stroke="#8fa9c9"
            strokeWidth="2"
            strokeDasharray="6 8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: PATH_DURATION, delay: 1.3, ease: 'easeInOut' }}
          />
        </svg>

        <motion.div
          className="plane-icon"
          initial={{ offsetDistance: '0%', opacity: 0 }}
          animate={
            inView
              ? {
                  offsetDistance: '100%',
                  opacity: 1,
                }
              : {}
          }
          transition={{
            offsetDistance: { duration: PATH_DURATION, delay: 1.3, ease: 'easeInOut' },
            opacity: { duration: 0.4, delay: 1.3 },
          }}
          style={{
            offsetPath: "path('M 30 90 C 250 10, 400 150, 600 60 C 800 -10, 950 140, 1170 30')",
            offsetRotate: 'auto',
          }}
        >
          <PlaneSVG />
        </motion.div>
      </div>

      <div className="journey-stops">
        {STOPS.map((stop, i) => (
          <JourneyStop
            key={stop.title}
            stop={stop}
            delay={STOP_DELAYS[i]}
            sectionInView={inView}
          />
        ))}
      </div>
    </section>
  )
}

function PlaneSVG() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="#1e3a5f">
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2.5 1.8V22l3.5-1 3.5 1v-1.2L13 19v-5.5z" />
    </svg>
  )
}

export default OurJourney