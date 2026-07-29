import React, { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import './RSVP.css'

const HEADING = "Kindly Respond"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.3 },
  },
}

const letter = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const petalPositions = [
  { top: '5%', right: '2%', size: 65, delay: 1.4 },
  { top: '18%', right: '10%', size: 45, delay: 1.7 },
  { top: '35%', right: '1%', size: 55, delay: 2 },
  { bottom: '15%', right: '6%', size: 40, delay: 2.3 },
  { bottom: '2%', right: '15%', size: 50, delay: 2.6 },
]

function RSVP() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  const buttonRef = useRef(null)
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 })

  const [formData, setFormData] = useState({
    attending: '',
    hotel: '',
    dietary: '',
    flight: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleBtnMouseMove = (e) => {
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setBtnOffset({ x: x * 0.2, y: y * 0.2 })
  }
  const resetBtnOffset = () => setBtnOffset({ x: 0, y: 0 })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    // Hook up real submission logic (API call, email service, etc.) here later
  }

  return (
    <section className="rsvp" ref={sectionRef}>
      {/* Background */}
      <div className="rsvp-bg">
        <img
          src="/assets/images/rsvp/rsvp-bg.jpg"
          alt=""
          className="rsvp-bg-image"
        />
        <div className="rsvp-overlay" />
      </div>

      {/* Floating petals */}
      <div className="rsvp-petals">
        {petalPositions.map((p, i) => (
          <motion.img
            key={i}
            src="/assets/images/welcome/petal.png"
            alt=""
            className="rsvp-petal"
            style={{
              top: p.top,
              bottom: p.bottom,
              right: p.right,
              width: p.size,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={
              inView
                ? { opacity: 1, scale: 1, y: [0, -10, 0] }
                : {}
            }
            transition={{
              opacity: { duration: 0.8, delay: p.delay },
              scale: { duration: 0.8, delay: p.delay, ease: 'backOut' },
              y: {
                duration: 5 + i,
                delay: p.delay + 1,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
          />
        ))}
      </div>

      <div className="rsvp-content">
        <motion.h2
          className="rsvp-heading"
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
          className="rsvp-lemon"
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 1, ease: 'backOut' }}
        />

        <motion.p
          className="rsvp-subheading"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.3 }}
        >
          WE CAN'T WAIT TO CELEBRATE WITH YOU
        </motion.p>

        <motion.div
          className="rsvp-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            inView
              ? {
                  opacity: 1,
                  scale: 1,
                  boxShadow: [
                    '0 20px 40px rgba(0,0,0,0.12)',
                    '0 25px 55px rgba(212,175,55,0.18)',
                    '0 20px 40px rgba(0,0,0,0.12)',
                  ],
                }
              : {}
          }
          transition={{
            opacity: { duration: 0.9, delay: 1.6 },
            scale: { duration: 0.9, delay: 1.6, ease: 'easeOut' },
            boxShadow: {
              duration: 4,
              delay: 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="rsvp-form-grid">
                <motion.div
                  className="form-group"
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 2 }}
                >
                  <label className="form-label">WILL YOU BE ATTENDING?</label>
                  <div className="radio-row">
                    <label className="radio-option">
                      <motion.span
                        className={`radio-dot ${formData.attending === 'yes' ? 'radio-dot--active' : ''}`}
                        animate={
                          formData.attending === 'yes'
                            ? { scale: [0.6, 1.3, 1] }
                            : {}
                        }
                        transition={{ duration: 0.35 }}
                      />
                      <input
                        type="radio"
                        name="attending"
                        value="yes"
                        checked={formData.attending === 'yes'}
                        onChange={(e) =>
                          setFormData({ ...formData, attending: e.target.value })
                        }
                        hidden
                      />
                      Yes, can't wait!
                    </label>
                    <label className="radio-option">
                      <motion.span
                        className={`radio-dot ${formData.attending === 'no' ? 'radio-dot--active' : ''}`}
                        animate={
                          formData.attending === 'no'
                            ? { scale: [0.6, 1.3, 1] }
                            : {}
                        }
                        transition={{ duration: 0.35 }}
                      />
                      <input
                        type="radio"
                        name="attending"
                        value="no"
                        checked={formData.attending === 'no'}
                        onChange={(e) =>
                          setFormData({ ...formData, attending: e.target.value })
                        }
                        hidden
                      />
                      Sadly, can't make it
                    </label>
                  </div>
                </motion.div>

                <motion.div
                  className="form-group"
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 2.3 }}
                >
                  <label className="form-label">DIETARY PREFERENCE</label>
                  <select
                    className="form-select"
                    value={formData.dietary}
                    onChange={(e) =>
                      setFormData({ ...formData, dietary: e.target.value })
                    }
                  >
                    <option value="">Select an option</option>
                    <option value="none">No restrictions</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="gluten-free">Gluten-free</option>
                    <option value="other">Other</option>
                  </select>
                </motion.div>

                <motion.div
                  className="form-group"
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 2.6 }}
                >
                  <label className="form-label">HOTEL PREFERENCE</label>
                  <select
                    className="form-select"
                    value={formData.hotel}
                    onChange={(e) =>
                      setFormData({ ...formData, hotel: e.target.value })
                    }
                  >
                    <option value="">Select an option</option>
                    <option value="hotel-a">Hotel Santa Caterina</option>
                    <option value="hotel-b">Belmond Caruso</option>
                    <option value="hotel-c">Le Sirenuse</option>
                    <option value="own">Booking own stay</option>
                  </select>
                </motion.div>

                <motion.div
                  className="form-group"
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 2.9 }}
                >
                  <label className="form-label">FLIGHT DETAILS (OPTIONAL)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Flight Number"
                    value={formData.flight}
                    onChange={(e) =>
                      setFormData({ ...formData, flight: e.target.value })
                    }
                  />
                </motion.div>
              </div>

              <motion.div
                className="submit-wrapper"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 3.2 }}
              >
                <motion.button
                  ref={buttonRef}
                  type="submit"
                  className="submit-btn"
                  onMouseMove={handleBtnMouseMove}
                  onMouseLeave={resetBtnOffset}
                  animate={{
                    x: btnOffset.x,
                    y: btnOffset.y,
                    scale: [1, 1.03, 1],
                  }}
                  transition={{
                    x: { type: 'spring', stiffness: 150, damping: 12 },
                    y: { type: 'spring', stiffness: 150, damping: 12 },
                    scale: {
                      duration: 1.8,
                      delay: 3.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                  }}
                  whileTap={{ scale: 0.92 }}
                >
                  SUBMIT RSVP ♡
                </motion.button>
              </motion.div>
            </form>
          ) : (
            <motion.div
              className="thank-you-message"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'backOut' }}
            >
              <p>Thank you! Your RSVP has been received. 🍋</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default RSVP