import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { playCast, playDeliberation, playFootstep } from '../../utils/sounds'
import '../Arrival/Arrival.css'
import './SortingCeremony.css'

// The hat settles on the student's head and thinks out loud, shown like film
// subtitles. When it has decided, the screen cuts to the reveal.
const LINES = [
  'Ah. Now this is interesting.',
  'A spark of daring, I think.',
  'A quick mind, and a hungry one.',
  'Loyal, when it matters most.',
  'Yes. I know where you belong.',
]

// Seconds. The plain version has no hat to wait for.
const PLAIN = { first: 0, last: 5.2, end: 6.9 }

export default function SortingCeremony({ onComplete }) {
  const holder = useRef(null)
  const [line, setLine] = useState(-1)
  const [plain, setPlain] = useState(false)

  useEffect(() => {
    let gone = false
    let film = null
    let frame = 0
    let stopHum = null

    const play = ({ first, last, end }, cues) => {
      let t = 0
      let before = performance.now()
      const waiting = [...cues]
      const starts = LINES.map((_, i) => first + ((last - first) * i) / (LINES.length - 1))
      const tick = (now) => {
        t += Math.min(0.25, Math.max(0, now - before) / 1000)
        before = now
        film?.render(Math.min(t, end))
        setLine(starts.findLastIndex((s) => t >= s))
        while (waiting.length && t >= waiting[0][0]) waiting.shift()[1]()
        if (t >= end) onComplete()
        else frame = requestAnimationFrame(tick)
      }
      if (import.meta.env.DEV) window.__sorting = { render: film?.render, stop: () => cancelAnimationFrame(frame) }
      frame = requestAnimationFrame(tick)
    }

    const hum = () => { stopHum = playDeliberation() }
    const playPlain = () => {
      if (gone) return
      setPlain(true)
      play(PLAIN, [[0, hum]])
    }
    const onResize = () => film?.resize()
    window.addEventListener('resize', onResize)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) playPlain()
    else {
      import('../../three/sorting')
        .then(({ createSorting, LANDS_AT, DECIDES_AT, SORTING_DURATION }) => {
          if (gone) return
          film = createSorting(holder.current)
          film.resize()
          play({ first: LANDS_AT + 0.4, last: DECIDES_AT, end: SORTING_DURATION }, [
            [LANDS_AT, () => { playFootstep(true); hum() }],
            [DECIDES_AT, playCast],
          ])
        })
        // No WebGL: the drawn hat takes over
        .catch(playPlain)
    }

    return () => {
      gone = true
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      stopHum?.()
      film?.dispose()
    }
  }, [onComplete])

  const subtitle = (
    <AnimatePresence mode="wait">
      {line >= 0 && (
        <motion.p
          key={line}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {LINES[line]}
        </motion.p>
      )}
    </AnimatePresence>
  )

  return (
    <motion.main
      className={plain ? 'ceremony' : 'arrival'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {plain ? (
        <>
          <svg className="ceremony-hat" viewBox="0 0 220 200" aria-hidden="true">
            <path d="M34 160 Q44 104 80 86 Q92 46 104 8 Q114 36 124 56 Q128 62 124 70 Q160 80 178 160"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="106" cy="162" rx="100" ry="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path className="ceremony-mouth" d="M92 140 q18 10 36 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div className="ceremony-subtitle" aria-live="polite">{subtitle}</div>
        </>
      ) : (
        <>
          <div className="arrival-film" ref={holder} aria-hidden="true" />
          <div className="arrival-bar arrival-bar-top">
            <button type="button" className="label arrival-skip" onClick={onComplete}>Skip</button>
          </div>
          <div className="arrival-bar arrival-bar-bottom arrival-caption" aria-live="polite">{subtitle}</div>
        </>
      )}
    </motion.main>
  )
}
