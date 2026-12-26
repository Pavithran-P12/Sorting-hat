import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { playDeliberation } from '../../utils/sounds'
import './SortingCeremony.css'

// The hat thinks out loud, shown like film subtitles on a dark screen.
// When it has decided, the screen cuts to the reveal.
const LINES = [
  'Ah. Now this is interesting.',
  'A spark of daring, I think.',
  'A quick mind, and a hungry one.',
  'Loyal, when it matters most.',
  'Yes. I know where you belong.',
]
const LINE_MS = 1300

export default function SortingCeremony({ onComplete }) {
  const [line, setLine] = useState(0)

  useEffect(() => {
    const stopHum = playDeliberation()
    const timers = LINES.map((_, i) => setTimeout(() => setLine(i), i * LINE_MS))
    const done = setTimeout(onComplete, LINES.length * LINE_MS + 400)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(done)
      if (stopHum) stopHum()
    }
  }, [onComplete])

  return (
    <motion.main
      className="ceremony"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <svg className="ceremony-hat" viewBox="0 0 220 200" aria-hidden="true">
        <path d="M34 160 Q44 104 80 86 Q92 46 104 8 Q114 36 124 56 Q128 62 124 70 Q160 80 178 160"
          fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="106" cy="162" rx="100" ry="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path className="ceremony-mouth" d="M92 140 q18 10 36 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <div className="ceremony-subtitle" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={line}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {LINES[line]}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.main>
  )
}
