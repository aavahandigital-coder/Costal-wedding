import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Gallery.css'

const HEADING = "Memories in the Making"

const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.045, delayChildren: 0.3 },
  },
}

const letter = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const petalPositions = [
  { top: '6%', right: '3%', size: 60, rotate: 30, delay: 1.8 },
  { top: '14%', right: '13%', size: 42, rotate: -10, delay: 2.1 },
  { top: '2%', right: '20%', size: 34, rotate: 60, delay: 2.4 },
  { bottom: '6%', right: '4%', size: 50, rotate: 200, delay: 2.7 },
]

const POLAROIDS = [
  {
    img: '/assets/images/gallery/gallery-1.jpg',
    className: 'polaroid-1',
    finalRotate: -6,
    delay: 1,
  },
  {
    img: '/assets/images/gallery/gallery-2.jpg',
    className: 'polaroid-2',
    finalRotate: 3,
    delay: 1.5,
  },
  {
    img: '/assets/images/gallery/gallery-3.jpg',
    className: 'polaroid-3',
    finalRotate: 10,
    delay: 2,
  },
]

function Polaroid({ data, inView }) {
  return (
    <motion.div
      className={`polaroid ${data.className}`}
      initial={{ opacity: 0, y: -120, rotate: 0, scale: 0.85 }}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
              rotate: [0, data.finalRotate * 1.4, data.finalRotate],
              scale: 1,
            }
          : {}
      }
      transition={{
        duration: 1.1,
        delay: data.delay,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      whileHover={{ y: -12, rotate: 0, scale: 1.04, zIndex: 10 }}
    >
      <motion.div
        className="polaroid-shadow"
        initial={{ opacity: 0, scaleX: 0.6 }}
        animate={inView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: data.delay + 0.4 }}
      />
      <img src={data.img} alt="" className="polaroid-photo" />
      <motion.div
        className="polaroid-tape"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: data.delay + 0.7 }}
      />
    </motion.div>
  )
}

function Gallery() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section className="gallery" ref={sectionRef}>
      {/* Corner petals */}
      <div className="gallery-petals">
        {petalPositions.map((p, i) => (
          <motion.img
            key={i}
            src="/assets/images/welcome/petal.png"
            alt=""
            className="gallery-petal"
            style={{
              top: p.top,
              bottom: p.bottom,
              right: p.right,
              width: p.size,
            }}
            initial={{ opacity: 0, scale: 0, rotate: p.rotate }}
            animate={
              inView
                ? {
                    opacity: 1,
                    scale: 1,
                    rotate: p.rotate,
                    y: [0, -8, 0],
                  }
                : {}
            }
            transition={{
              opacity: { duration: 0.8, delay: p.delay },
              scale: { duration: 0.8, delay: p.delay, ease: 'backOut' },
              y: {
                duration: 4 + i,
                delay: p.delay + 1,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
          />
        ))}
      </div>

      <motion.img
        src="/assets/images/gallery/stamp.png"
        alt=""
        className="gallery-stamp"
        initial={{ opacity: 0, scale: 0, rotate: -15 }}
        animate={
          inView
            ? { opacity: 1, scale: [0, 1.2, 1], rotate: -8 }
            : {}
        }
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      />

      <div className="gallery-heading-row">
        <motion.h2
          className="gallery-heading"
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
          className="gallery-heart"
          initial={{ opacity: 0, scale: 0 }}
          animate={
            inView
              ? { opacity: 1, scale: [1, 1.25, 1] }
              : {}
          }
          transition={{
            opacity: { duration: 0.5, delay: 1.2 },
            scale: {
              duration: 1.4,
              delay: 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          ♥
        </motion.span>
      </div>

      <div className="polaroid-stage">
        {POLAROIDS.map((p) => (
          <Polaroid key={p.className} data={p} inView={inView} />
        ))}
      </div>

      <motion.img
        src="/assets/images/gallery/leaf-branch.png"
        alt=""
        className="gallery-leaf"
        initial={{ opacity: 0, x: -40 }}
        animate={
          inView
            ? { opacity: 1, x: 0, rotate: [0, 4, -2, 0] }
            : {}
        }
        transition={{
          opacity: { duration: 1, delay: 0.5 },
          x: { duration: 1, delay: 0.5 },
          rotate: {
            duration: 6,
            delay: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
      />
    </section>
  )
}

export default Gallery