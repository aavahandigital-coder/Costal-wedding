import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  AirportIcon,
  HotelIcon,
  AttractionsIcon,
  WeatherIcon,
  DressIcon,
  BoatIcon,
} from './icons.jsx'
import './TravelGuide.css'

const INFO_ROWS = [
  {
    Icon: AirportIcon,
    label: 'AIRPORT',
    desc: 'Naples International Airport (NAP) — 1.5 hrs drive to Amalfi Coast',
  },
  {
    Icon: HotelIcon,
    label: 'HOTEL',
    desc: 'Recommended Hotels & Stay Options',
  },
  {
    Icon: AttractionsIcon,
    label: 'LOCAL ATTRACTIONS',
    desc: 'Top places to visit nearby',
  },
  {
    Icon: WeatherIcon,
    label: 'WEATHER',
    desc: 'June average: 24°C – 28°C, Sunny & pleasant',
  },
  {
    Icon: DressIcon,
    label: 'DRESS SUGGESTIONS',
    desc: 'Light, Comfortable & Elegant',
  },
]

// Pin positions as % of the map area
const PINS = [
  { name: 'RAVELLO', top: '18%', left: '58%', delay: 1.4 },
  { name: 'POSITANO', top: '38%', left: '30%', delay: 1.8 },
  { name: 'AMALFI', top: '52%', left: '60%', delay: 2.2 },
  { name: 'PRAIANO', top: '68%', left: '78%', delay: 2.6 },
]

function InfoRow({ row, index, inView }) {
  const Icon = row.Icon
  return (
    <motion.div
      className="info-row"
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.3 + index * 0.35, ease: 'easeOut' }}
    >
      <motion.div
        className="info-icon"
        initial={{ scale: 0 }}
        animate={inView ? { scale: [0, 1.3, 1] } : {}}
        transition={{ duration: 0.6, delay: 0.5 + index * 0.35, ease: 'easeOut' }}
      >
        <Icon />
      </motion.div>
      <div className="info-text">
        <h4 className="info-label">{row.label}</h4>
        <p className="info-desc">{row.desc}</p>
      </div>
    </motion.div>
  )
}

function MapPin({ pin, inView }) {
  return (
    <motion.div
      className="map-pin-wrapper"
      style={{ top: pin.top, left: pin.left }}
      initial={{ opacity: 0, y: -30, scale: 0 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: pin.delay, ease: 'backOut' }}
    >
      <motion.span
        className="pin-ripple"
        initial={{ scale: 0.4, opacity: 0.6 }}
        animate={inView ? { scale: [0.4, 2.2], opacity: [0.6, 0] } : {}}
        transition={{ duration: 1.4, delay: pin.delay + 0.3, ease: 'easeOut' }}
      />
      <div className="map-pin">
        <span className="map-pin-dot" />
      </div>
      <span className="map-pin-label">{pin.name}</span>
    </motion.div>
  )
}

function TravelGuide() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section className="travel-guide" ref={sectionRef}>
      <div className="travel-inner">
        {/* Left info panel */}
        <div className="info-panel">
          {INFO_ROWS.map((row, i) => (
            <InfoRow key={row.label} row={row} index={i} inView={inView} />
          ))}
        </div>

        {/* Right map */}
        <motion.div
          className="map-panel"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
        >
          <img
            src="/assets/images/travel/map-bg.jpg"
            alt="Amalfi Coast map"
            className="map-image"
          />

          {/* Dashed route lines drawing between pins */}
          <svg className="route-svg" viewBox="0 0 400 400" preserveAspectRatio="none">
            <motion.path
              d="M 232 72 C 200 120, 150 140, 120 152"
              fill="none"
              stroke="#1e3a5f"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.6 } : {}}
              transition={{ duration: 1.2, delay: 2, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 120 152 C 160 180, 210 190, 240 208"
              fill="none"
              stroke="#1e3a5f"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.6 } : {}}
              transition={{ duration: 1.2, delay: 2.4, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 240 208 C 270 240, 300 260, 312 272"
              fill="none"
              stroke="#1e3a5f"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.6 } : {}}
              transition={{ duration: 1.2, delay: 2.8, ease: 'easeInOut' }}
            />
          </svg>

          {PINS.map((pin) => (
            <MapPin key={pin.name} pin={pin} inView={inView} />
          ))}

          {/* Compass */}
          <motion.img
            src="/assets/images/travel/compass.png"
            alt="Compass"
            className="map-compass"
            initial={{ opacity: 0, rotate: -180, scale: 0.5 }}
            animate={
              inView
                ? { opacity: 1, rotate: 0, scale: 1 }
                : {}
            }
            transition={{ duration: 1.6, delay: 0.6, ease: [0.34, 1.2, 0.4, 1] }}
          />

          {/* Coast label */}
          <motion.p
            className="map-coast-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 3 }}
          >
            AMALFI<br />COAST
          </motion.p>

          {/* Boat icon, bobbing loop */}
          <motion.div
            className="map-boat"
            initial={{ opacity: 0 }}
            animate={
              inView
                ? { opacity: 1, y: [0, -6, 0] }
                : {}
            }
            transition={{
              opacity: { duration: 0.6, delay: 3.2 },
              y: {
                duration: 2.4,
                delay: 3.8,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
          >
            <BoatIcon />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default TravelGuide