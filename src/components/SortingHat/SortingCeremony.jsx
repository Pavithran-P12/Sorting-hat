import { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { playDeliberation, playRevealFanfare } from '../../utils/sounds'
import './SortingCeremony.css'

const HOUSE_COLORS = {
  gryffindor: '#740001',
  slytherin: '#1A472A',
  ravenclaw: '#0E1A40',
  hufflepuff: '#FFD800',
}

const deliberationPhrases = [
  "Hmm, difficult. Very difficult…",
  "Plenty of courage, I see…",
  "Not a bad mind, either…",
  "There's talent, oh yes…",
  "And a thirst to prove yourself…",
  "But where to put you?",
]

export default function SortingCeremony({ house, houseKey, onComplete }) {
  const [phase, setPhase] = useState('deliberating') // deliberating | revealing | revealed
  const [phraseIndex, setPhraseIndex] = useState(0)
  const stopHumRef = useRef(null)

  useEffect(() => {
    // Start deliberation hum
    stopHumRef.current = playDeliberation()

    // Cycle through phrases
    const phraseTimer = setInterval(() => {
      setPhraseIndex(prev => {
        if (prev >= deliberationPhrases.length - 1) {
          clearInterval(phraseTimer)
          return prev
        }
        return prev + 1
      })
    }, 1200)

    // After deliberation, reveal the house
    const revealTimer = setTimeout(() => {
      if (stopHumRef.current) stopHumRef.current()
      playRevealFanfare()
      setPhase('revealing')
    }, deliberationPhrases.length * 1200 + 500)

    // Fully revealed
    const doneTimer = setTimeout(() => {
      setPhase('revealed')
    }, deliberationPhrases.length * 1200 + 2000)

    return () => {
      clearInterval(phraseTimer)
      clearTimeout(revealTimer)
      clearTimeout(doneTimer)
      if (stopHumRef.current) stopHumRef.current()
    }
  }, [])

  const houseColor = HOUSE_COLORS[houseKey] || '#d4a843'

  return (
    <motion.div
      className="ceremony"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated sorting hat */}
      <div className={`ceremony-hat ${phase === 'deliberating' ? 'wobbling' : ''}`}>
        <svg viewBox="0 0 200 180" className="ceremony-hat-svg" aria-label="Sorting Hat thinking">
          <defs>
            <linearGradient id="hatGradC" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5c3d2e" />
              <stop offset="50%" stopColor="#3e2723" />
              <stop offset="100%" stopColor="#2a1a12" />
            </linearGradient>
            <linearGradient id="bandGradC" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8a6d2b" />
              <stop offset="50%" stopColor="#d4a843" />
              <stop offset="100%" stopColor="#8a6d2b" />
            </linearGradient>
          </defs>
          <path d="M30 150 Q35 90 70 70 Q85 30 100 5 Q110 30 120 55 Q150 65 170 150 Z"
            fill="url(#hatGradC)" stroke="#2a1a12" strokeWidth="2" />
          <ellipse cx="100" cy="150" rx="90" ry="25"
            fill="url(#hatGradC)" stroke="#2a1a12" strokeWidth="2" />
          <path d="M30 145 Q100 125 170 145" fill="none" stroke="url(#bandGradC)" strokeWidth="5" />
          {/* "Mouth" — animated opening */}
          <path
            className="hat-mouth"
            d="M65 130 Q100 140 135 130"
            fill="none"
            stroke="#1a0f08"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Deliberation phrases */}
      <div aria-live="polite" aria-atomic="true">
        {phase === 'deliberating' && (
          <motion.p
            key={phraseIndex}
            className="ceremony-phrase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            "{deliberationPhrases[phraseIndex]}"
          </motion.p>
        )}
      </div>

      {/* House reveal */}
      {(phase === 'revealing' || phase === 'revealed') && (
        <motion.div
          className="ceremony-reveal"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2
            className="ceremony-house-name"
            style={{ color: houseColor, textShadow: `0 0 30px ${houseColor}80, 0 0 60px ${houseColor}40` }}
          >
            {house.name}!
          </h2>
        </motion.div>
      )}

      {/* Glow ring */}
      {phase !== 'deliberating' && (
        <motion.div
          className="ceremony-glow"
          style={{ boxShadow: `0 0 80px 20px ${houseColor}60, 0 0 120px 40px ${houseColor}30` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
      )}

      {/* Continue button */}
      {phase === 'revealed' && (
        <motion.button
          className="btn btn-primary ceremony-continue"
          onClick={onComplete}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          See Your House
        </motion.button>
      )}
    </motion.div>
  )
}
