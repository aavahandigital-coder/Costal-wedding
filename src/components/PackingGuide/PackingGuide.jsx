import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  SunglassesIcon,
  HatIcon,
  PassportIcon,
  CameraIcon,
  BeachwearIcon,
  FormalWearIcon,
} from './icons.jsx'
import './PackingGuide.css'

const HEADING = "Pack Your Bags!"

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
  { Icon: SunglassesIcon, label: 'SUNGLASSES' },
  { Icon: HatIcon, label: 'HAT' },
  { Icon: PassportIcon, label: 'PASSPORT' },
  { Icon: CameraIcon, label: 'CAMERA' },
  { Icon: BeachwearIcon, label: 'BEACHWEAR' },
  { Icon: FormalWearIcon, label: 'FORMAL WEAR' },
]

function PackingItem({ item, index, inView }) {
  const Icon = item.Icon
  return (
    <motion.div
      className="packing-item"
      initial={{ opacity: 0, scale: 0 }}
      animate={inView ? { opacity: 1, scale: [0, 1.15, 1] } : {}}
      transition={{ duration: 0.7, delay: 0.4 + index * 0.22, ease: 'easeOut' }}
    >
      <motion.div
        className="packing-circle"
        whileHover={{ y: -8, boxShadow: '0 16px 26px rgba(0,0,0,0.18)' }}
      >
        <motion.div
          className="packing-ring"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />

        <motion.div
          className="packing-gold-sweep"
          initial={{ opacity: 0 }}
          animate={
            inView
              ? {
                  opacity: [0, 1, 0],
                  boxShadow: [
                    '0 0 0px rgba(212,175,55,0)',
                    '0 0 16px rgba(212,175,55,0.55)',
                    '0 0 0px rgba(212,175,55,0)',
                  ],
                }
              : {}
          }
          transition={{ duration: 1, delay: 1.8 + index * 0.25, ease: 'easeInOut' }}
        />

        <motion.div
          className="packing-icon"
          whileHover={{ rotate: [0, -8, 8, -4, 0] }}
          transition={{ duration: 0.6 }}
        >
          <Icon />
        </motion.div>
      </motion.div>

      <motion.span
        className="packing-label"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.75 + index * 0.22 }}
      >
        {item.label}
      </motion.span>
    </motion.div>
  )
}

function PackingGuide() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.3 })

  return (
    <section className="packing-guide" ref={sectionRef}>
      <motion.h2
        className="packing-heading"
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
        className="packing-lemon"
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 1, ease: 'backOut' }}
      />

      <div className="packing-row">
        {ITEMS.map((item, i) => (
          <PackingItem key={item.label} item={item} index={i} inView={inView} />
        ))}
      </div>
    </section>
  )
}

export default PackingGuide