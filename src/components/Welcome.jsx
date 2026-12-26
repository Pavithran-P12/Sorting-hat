import { motion } from 'motion/react'
import { playClick } from '../utils/sounds'
import questions from '../data/questions.json'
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
        <svg viewBox="0 0 200 180" className="hat-svg" fill="none" aria-label="Sorting Hat">
          {/* Hat body outline */}
          <path d="M30 150 Q35 90 70 70 Q85 30 100 5 Q110 30 120 55 Q150 65 170 150"
            stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Brim */}
          <ellipse cx="100" cy="150" rx="90" ry="25"
            stroke="var(--gold)" strokeWidth="2" fill="none" />
          {/* Band */}
          <path d="M30 145 Q100 125 170 145" stroke="var(--gold-bright)" strokeWidth="3" fill="none" />
          {/* Buckle */}
          <rect x="90" y="130" width="20" height="14" rx="3"
            stroke="var(--gold-bright)" strokeWidth="1.5" fill="none" />
          <line x1="100" y1="132" x2="100" y2="142" stroke="var(--gold-bright)" strokeWidth="1.5" />
          {/* Face wrinkles */}
          <path d="M70 110 Q80 104 90 110" stroke="var(--gold-dim)" strokeWidth="1.5" fill="none" opacity="0.7" />
          <path d="M110 108 Q120 102 130 108" stroke="var(--gold-dim)" strokeWidth="1.5" fill="none" opacity="0.7" />
          {/* Fold lines */}
          <path d="M55 85 Q70 78 85 85" stroke="var(--gold-dim)" strokeWidth="1" fill="none" opacity="0.4" />
          <path d="M115 80 Q130 73 145 80" stroke="var(--gold-dim)" strokeWidth="1" fill="none" opacity="0.4" />
          {/* Stars around hat */}
          <circle cx="25" cy="40" r="1.5" fill="var(--gold)" opacity="0.6" />
          <circle cx="175" cy="35" r="1" fill="var(--gold-bright)" opacity="0.5" />
          <circle cx="160" cy="20" r="1.5" fill="var(--gold)" opacity="0.4" />
          <circle cx="40" cy="25" r="1" fill="var(--gold-bright)" opacity="0.7" />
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
        {questions.length} scenes, one from each film. Step through, and let the hat decide.
      </p>
    </motion.div>
  )
}
