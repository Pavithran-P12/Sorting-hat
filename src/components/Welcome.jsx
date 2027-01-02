import { useEffect } from 'react'
import { motion } from 'motion/react'
import { playClick } from '../utils/sounds'
import questions from '../data/questions.json'
import Footer from './Footer'
import './Welcome.css'

const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] },
})

// The title card: a printed poster in black ink on cream paper
export default function Welcome({ onStart }) {
  // Fetch the opening film while the visitor reads the title card
  useEffect(() => { import('../three/arrival').catch(() => {}) }, [])

  const handleStart = () => {
    playClick()
    onStart()
  }

  return (
    <motion.main
      className="welcome grain"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-inner">
        <motion.p className="label welcome-kicker" {...rise(0.1)}>A sorting in {questions.length} chapters</motion.p>

        <motion.h1 className="welcome-title" {...rise(0.2)}>
          <span className="welcome-the">The</span>
          Sorting<br />Hat
        </motion.h1>

        <motion.svg className="welcome-hat" viewBox="0 0 220 200" aria-hidden="true" {...rise(0.35)}>
          <defs>
            <pattern id="hat-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <rect width="8" height="2.2" fill="var(--ink)" />
            </pattern>
          </defs>
          <path d="M34 160 Q44 104 80 86 Q92 46 104 8 Q114 36 124 56 Q128 62 124 70 Q160 80 178 160 Z" fill="url(#hat-hatch)" />
          <path d="M34 160 Q44 104 80 86 Q92 46 104 8 Q114 36 124 56 Q128 62 124 70 Q160 80 178 160" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 118 q10 -8 20 0 M118 116 q10 -8 20 0" fill="none" stroke="var(--paper)" strokeWidth="5" strokeLinecap="round" />
          <path d="M92 140 q18 10 36 0" fill="none" stroke="var(--paper)" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="106" cy="162" rx="100" ry="22" fill="var(--ink)" />
        </motion.svg>

        <motion.p className="welcome-lede" {...rise(0.45)}>
          Walk through a moment from each of the films. Choose what you would do. At the end, the hat decides where you belong.
        </motion.p>

        <motion.div className="welcome-actions" {...rise(0.55)}>
          <button type="button" className="btn" onClick={handleStart}>Begin</button>
          <span className="welcome-time">About two minutes, with sound</span>
        </motion.div>
      </div>
      <Footer />
    </motion.main>
  )
}
