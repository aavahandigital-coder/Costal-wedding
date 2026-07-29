import React from 'react'
import { motion } from 'framer-motion'

export function TemperatureIcon() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      width="30"
      height="30"
      fill="none"
      stroke="#1e3a5f"
      strokeWidth="1.6"
      animate={{
        filter: [
          'drop-shadow(0 0 0px rgba(243,217,139,0))',
          'drop-shadow(0 0 6px rgba(243,217,139,0.8))',
          'drop-shadow(0 0 0px rgba(243,217,139,0))',
        ],
      }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="12" cy="12" r="4.2" fill="#f3d98b" stroke="none" />
      <path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" strokeLinecap="round" />
    </motion.svg>
  )
}

export function SunsetIcon() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#1e3a5f" strokeWidth="1.6">
      <path d="M4 15a8 8 0 0 1 16 0" fill="#f3d98b" stroke="none" />
      <path d="M2 15h20" strokeLinecap="round" />
      <path d="M6 18h12M8 21h8" strokeLinecap="round" />
      <path d="M12 3v4M5 8l1.6 1.6M19 8l-1.6 1.6" strokeLinecap="round" />
    </svg>
  )
}

export function SeaBreezeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#1e3a5f" strokeWidth="1.6">
      <motion.path
        d="M2 10c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ d: [
          'M2 10c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0',
          'M2 10c1.5 2 3.5 2 5 0s3.5-2 5 0 3.5 2 5 0 3.5-2 5 0',
          'M2 10c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0',
        ] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M2 15c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      <path d="M2 20c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" />
    </svg>
  )
}

export function CameraSpotIcon() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#1e3a5f" strokeWidth="1.6">
      <path d="M4 8a1 1 0 0 1 1-1h2l1.2-2h7.6L17 7h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="3.2" />
      <circle cx="17.5" cy="9" r="0.6" fill="#1e3a5f" stroke="none" />
    </svg>
  )
}