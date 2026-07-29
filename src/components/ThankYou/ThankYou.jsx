import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { InstagramIcon, WebsiteIcon, FormIcon, PhoneIcon, MailIcon, PinIcon } from './icons.jsx'
import './ThankYou.css'

const HEADING = "Thank You!"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.4 },
  },
}

const letter = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

const LINKS = [
  {
    Icon: InstagramIcon,
    label: 'Instagram',
    href: 'https://www.instagram.com/aavahan.digital',
  },
  {
    Icon: WebsiteIcon,
    label: 'Website',
    href: 'https://aavahan-main-website.vercel.app',
  },
  {
    Icon: FormIcon,
    label: 'RSVP Form',
    href: 'https://forms.gle/SAVYXZSJpYfXqt3i7',
  },
]

function ThankYou() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section className="thankyou" ref={sectionRef}>
      {/* Background */}
      <motion.div
        className="thankyou-bg"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1.8 }}
      >
        <div className="thankyou-bg-image" />
        <div className="thankyou-overlay" />
      </motion.div>

      {/* Breathing vignette */}
      <motion.div
        className="thankyou-vignette"
        animate={{
          opacity: [0.5, 0.75, 0.5],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Golden light-ray sweep, once on load */}
      <motion.div
        className="light-ray"
        initial={{ opacity: 0, x: '-120%', rotate: -20 }}
        animate={inView ? { opacity: [0, 0.5, 0], x: '120%' } : {}}
        transition={{ duration: 2.6, delay: 0.4, ease: 'easeInOut' }}
      />

      {/* Floating light particles */}
      <div className="thankyou-particles">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="thankyou-particle"
            style={{
              left: `${(i * 5.5) % 100}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${9 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      <div className="thankyou-content">
        <motion.h2
          className="thankyou-heading"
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

        <motion.span
          className="thankyou-heart"
          initial={{ opacity: 0, scale: 0 }}
          animate={
            inView
              ? { opacity: 1, scale: [1, 1.3, 1] }
              : {}
          }
          transition={{
            opacity: { duration: 0.6, delay: 1.6 },
            scale: { duration: 1.6, delay: 1.6, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          ♥
        </motion.span>

        <motion.p
          className="thankyou-subheading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 2 }}
        >
          SEE YOU IN ITALY
        </motion.p>

        <div className="thankyou-footer">
          <motion.div
            className="footer-col"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 2.6 }}
          >
            <h4 className="footer-title">FOLLOW US</h4>
            <div className="footer-icons">
              {LINKS.map((link, i) => {
                const Icon = link.Icon
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-icon-btn"
                    aria-label={link.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 2.9 + i * 0.15, ease: 'backOut' }}
                    whileHover={{ y: -6, rotate: -8, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            className="footer-col"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 2.9 }}
          >
            <h4 className="footer-title">CONTACT</h4>
            <p className="footer-line">
              <PhoneIcon /> <span></span>
            </p>
            <p className="footer-line">
              <MailIcon /> <span>aavahan.digital@gmail.com</span>
            </p>
          </motion.div>

          <motion.div
            className="footer-col"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 3.2 }}
          >
            <h4 className="footer-title">LOCATION</h4>
            <p className="footer-line">
              <PinIcon /> <span>Amalfi Coast, Italy</span>
            </p>
            
            <a
              href="https://www.google.com/maps/search/Amalfi+Coast+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-map-link"
            >
              View on Map
            </a>
          </motion.div>
        </div>

        <motion.p
          className="thankyou-signature"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 4 }}
        >
          WITH LOVE, ANANYA &amp; RISHABH
        </motion.p>
      </div>
    </section>
  )
}

export default ThankYou