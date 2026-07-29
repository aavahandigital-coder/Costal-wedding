import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './LoadingScreen.css'

const LINE_ONE = "A Celebration"
const LINE_TWO = "by the Sea"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.3,
    },
  },
}

const letter = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

function LoadingScreen({ onComplete }) {
  const [showCurtain, setShowCurtain] = useState(false)

  useEffect(() => {
    // Hold the full scene for viewing, then play the curtain-wipe exit
    const curtainTimer = setTimeout(() => setShowCurtain(true), 7500)

    // Hand off to the next page once curtain has fully closed
    const completeTimer = setTimeout(() => {
      if (onComplete) onComplete()
    }, 8600)

    return () => {
      clearTimeout(curtainTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <div className="loading-screen">
      <motion.div
        className="loading-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <div className="loading-bg-image" />
      </motion.div>

      <div className="bird-wrapper">
        <img
          src="/assets/images/loading/bird.png"
          alt=""
          className="bird-img"
        />
      </div>

      <div className="loading-content">
        <motion.h1
          className="loading-heading line-one"
          variants={letterContainer}
          initial="hidden"
          animate="visible"
        >
          {LINE_ONE.split('').map((char, i) => (
            <motion.span key={i} variants={letter}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.h1
          className="loading-heading line-two"
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 1.6, ease: 'easeOut' }}
        >
          {LINE_TWO}
        </motion.h1>

        <motion.div
          className="loading-divider"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 2.6, ease: 'easeOut' }}
        >
          <span className="divider-line" />
          <motion.img
            src="/assets/icons/lemon-branch.png"
            alt=""
            className="divider-icon"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 3.1, ease: 'backOut' }}
          />
          <span className="divider-line" />
        </motion.div>

        <motion.p
          className="loading-please-wait"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 1, 1, 0.4, 1], y: 0 }}
          transition={{
            duration: 2.5,
            delay: 3.6,
            times: [0, 0.25, 0.55, 0.75, 1],
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
        >
          PLEASE WAIT...
        </motion.p>
      </div>

      <AnimatePresence>
        {showCurtain && (
          <>
            <motion.div
              className="curtain curtain-top"
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="curtain curtain-bottom"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LoadingScreen