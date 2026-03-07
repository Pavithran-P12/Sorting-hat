import { motion } from 'motion/react'
import { playClick } from '../utils/sounds'
import './Welcome.css'

export default function Welcome({ onStart }) {
  const handleStart = () => {
    playClick()
    onStart()
  }

  return (
    <motion.div
      className="welcome"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <div className="welcome-hat">
        <svg viewBox="0 0 200 180" className="hat-svg" aria-label="Sorting Hat">
          <defs>
            <linearGradient id="hatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5c3d2e" />
              <stop offset="50%" stopColor="#3e2723" />
              <stop offset="100%" stopColor="#2a1a12" />
            </linearGradient>
            <linearGradient id="bandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8a6d2b" />
              <stop offset="50%" stopColor="#d4a843" />
              <stop offset="100%" stopColor="#8a6d2b" />
            </linearGradient>
          </defs>
          {/* Hat body */}
          <path d="M30 150 Q35 90 70 70 Q85 30 100 5 Q110 30 120 55 Q150 65 170 150 Z"
            fill="url(#hatGrad)" stroke="#2a1a12" strokeWidth="2" />
          {/* Hat brim */}
          <ellipse cx="100" cy="150" rx="90" ry="25"
            fill="url(#hatGrad)" stroke="#2a1a12" strokeWidth="2" />
          {/* Band */}
          <path d="M30 145 Q100 125 170 145" fill="none" stroke="url(#bandGrad)" strokeWidth="5" />
          {/* Wrinkles / face suggestion */}
          <path d="M70 110 Q80 105 90 110" fill="none" stroke="#1a0f08" strokeWidth="1.5" opacity="0.6" />
          <path d="M110 108 Q120 103 130 108" fill="none" stroke="#1a0f08" strokeWidth="1.5" opacity="0.6" />
          <path d="M80 125 Q100 120 120 125" fill="none" stroke="#1a0f08" strokeWidth="1.5" opacity="0.5" />
        </svg>
      </div>

      <h1 className="welcome-title">The Sorting Hat</h1>
      <p className="welcome-subtitle">
        Discover which Hogwarts house you truly belong to
      </p>

      <motion.button
        className="btn btn-primary welcome-btn"
        onClick={handleStart}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Begin the Ceremony
      </motion.button>

      <p className="welcome-hint">
        Answer 7 questions and let the hat decide your fate…
      </p>
    </motion.div>
  )
}
