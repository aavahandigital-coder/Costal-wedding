import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './WeddingWeekend.css'

const HEADING = "Wedding Weekend"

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

const EVENTS = [
  { img: '/assets/images/weekend/weekend-1.jpg', name: 'WELCOME DINNER', day: 'FRIDAY', date: '19 JUNE' },
  { img: '/assets/images/weekend/weekend-2.jpg', name: 'SUNSET CRUISE', day: 'SATURDAY', date: '20 JUNE' },
  { img: '/assets/images/weekend/weekend-3.jpg', name: 'WEDDING CEREMONY', day: 'SUNDAY', date: '21 JUNE' },
  { img: '/assets/images/weekend/weekend-4.jpg', name: 'BEACH RECEPTION', day: 'SUNDAY', date: '21 JUNE' },
  { img: '/assets/images/weekend/weekend-5.jpg', name: 'FAREWELL BRUNCH', day: 'MONDAY', date: '22 JUNE' },
]

function EventCard({ event, index, inView }) {
  return (
    <motion.div
      className="weekend-card"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 + index * 0.25, ease: 'easeOut' }}
      whileHover={{ y: -10 }}
    >
      <div className="weekend-card-image-wrapper">
        <img src={event.img} alt={event.name} className="weekend-card-image" />
        <div className="weekend-card-glow" />
      </div>

      <motion.div
        className="weekend-card-text"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.6 + index * 0.25 }}
      >
        <h3 className="weekend-card-name">{event.name}</h3>
        <p className="weekend-card-day">{event.day}</p>
        <p className="weekend-card-date">{event.date}</p>
      </motion.div>
    </motion.div>
  )
}

function WeddingWeekend() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section className="wedding-weekend" ref={sectionRef}>
      <motion.h2
        className="weekend-heading"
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

      <div className="weekend-cards">
        {EVENTS.map((event, i) => (
          <EventCard key={event.name} event={event} index={i} inView={inView} />
        ))}
      </div>

      <motion.img
        src="/assets/icons/lemon-branch.png"
        alt=""
        className="weekend-lemon"
        initial={{ opacity: 0, scale: 0 }}
        animate={
          inView
            ? {
                opacity: 1,
                scale: 1,
                rotate: [0, -8, 8, -4, 0],
              }
            : {}
        }
        transition={{
          opacity: { duration: 0.6, delay: 2.1 },
          scale: { duration: 0.6, delay: 2.1, ease: 'backOut' },
          rotate: {
            duration: 4,
            delay: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
      />
    </section>
  )
}

export default WeddingWeekend