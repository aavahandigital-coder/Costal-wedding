import React from 'react'
import { motion } from 'framer-motion'
import './Welcome.css'

const HEADING = "You're Invited"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.3,
    },
  },
}

const letter = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

// Larger petals, arranged as a proper cascading cluster
// (matches reference: a dense cluster top-left, thinning as it spills down/right,
// plus a small mirrored cluster bottom-right)
const petalPositions = [
  { top: '-4%', left: '-3%', size: 140, rotate: -15, delay: 0 },
  { top: '2%', left: '9%', size: 100, rotate: 20, delay: 0.25 },
  { top: '14%', left: '-2%', size: 90, rotate: 55, delay: 0.5 },
  { top: '20%', left: '13%', size: 60, rotate: -25, delay: 0.75 },
  { top: '32%', left: '3%', size: 55, rotate: 80, delay: 1 },
  { top: '-2%', left: '22%', size: 50, rotate: 10, delay: 1.25 },

  { bottom: '-4%', right: '-3%', size: 120, rotate: 195, delay: 0.4 },
  { bottom: '4%', right: '10%', size: 80, rotate: 160, delay: 0.65 },
  { bottom: '16%', right: '-2%', size: 65, rotate: 230, delay: 0.9 },
]

function Welcome() {
  return (
    <section className="welcome" id="welcome-section">
      {/* Scattered petals */}
      <div className="petals-layer">
        {petalPositions.map((p, i) => (
          <motion.img
            key={i}
            src="/assets/images/welcome/petal.png"
            alt=""
            className="petal"
            style={{
              top: p.top,
              bottom: p.bottom,
              left: p.left,
              right: p.right,
              width: p.size,
              rotate: `${p.rotate}deg`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: p.delay, ease: 'backOut' }}
          />
        ))}
        {petalPositions.map((p, i) => (
          <motion.div
            key={`float-${i}`}
            className="petal-float-wrapper"
            style={{ top: p.top, bottom: p.bottom, left: p.left, right: p.right }}
            animate={{ y: [0, -10, 0], rotate: [p.rotate, p.rotate + 5, p.rotate] }}
            transition={{
              duration: 5 + (i % 3),
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2 + p.delay,
            }}
          />
        ))}
      </div>

      <div className="welcome-inner">
        {/* Left: text content */}
        <div className="welcome-text">
          <motion.h2
            className="welcome-heading"
            variants={letterContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            {HEADING.split('').map((char, i) => (
              <motion.span key={i} variants={letter}>
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            className="welcome-subheading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: 1.4, ease: 'easeOut' }}
          >
            TO OUR DESTINATION WEDDING
          </motion.p>

          <motion.div
            className="welcome-divider"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: 2, ease: 'easeOut' }}
          />

          <motion.p
            className="welcome-paragraph"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.2, delay: 2.6, ease: 'easeOut' }}
          >
            We're saying "I do" in the most beautiful place on earth,
            and we can't wait to celebrate with you in Italy!
          </motion.p>
        </div>

        {/* Right: envelope + passport + card, centered composition */}
        <div className="welcome-visual">
          <div className="envelope-stage">
            <motion.img
              src="/assets/images/welcome/envelope.png"
              alt=""
              className="envelope-body"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />

            <motion.div
              className="card-shadow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.5, delay: 2.8 }}
            />

            <motion.img
              src="/assets/images/welcome/passport-cover.png"
              alt=""
              className="passport-card"
              initial={{ opacity: 0, y: 100, rotate: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, rotate: -10, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.img
              src="/assets/images/welcome/savethedate-card.png"
              alt=""
              className="savedate-card"
              initial={{ opacity: 0, y: 100, rotate: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, rotate: 9, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, delay: 3, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.img
              src="/assets/images/welcome/envelope-flap.png"
              alt=""
              className="envelope-flap"
              initial={{ opacity: 0, rotateX: 0 }}
              whileInView={{ opacity: 1, rotateX: -150 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, delay: 1, ease: 'easeInOut' }}
            />

            <motion.div
              className="passport-shimmer-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, delay: 4 }}
            >
              <span className="shimmer-gold">PASSPORT TO LOVE &amp; ADVENTURE</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Welcome