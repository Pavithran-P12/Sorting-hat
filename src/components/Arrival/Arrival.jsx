import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { playDoor, playFootstep, playCast } from '../../utils/sounds'
import './Arrival.css'

const CAPTIONS = [
  { at: 0.6, text: 'Emberwick, at dusk.' },
  { at: 5.3, text: 'The gates know you are coming.' },
  { at: 10.1, text: 'Eight doors. A choice behind each one.' },
  { at: 14, text: 'Raise your wand.' },
]

// The opening film: a student walks up to the school, in, and through the first door
export default function Arrival({ onComplete }) {
  const holder = useRef(null)
  const [caption, setCaption] = useState(-1)

  useEffect(() => {
    let film = null
    let frame = 0
    let gone = false
    let removeListeners = () => {}

    // No WebGL, or the film failed to load: go straight to the quiz
    const giveUp = () => { if (!gone) onComplete() }

    Promise.all([import('../../three/arrival'), document.fonts?.load("700 100px 'Cormorant Garamond'").catch(() => {})])
      .then(([{ createArrival, DURATION }]) => {
        if (gone) return
        film = createArrival(holder.current)
        film.resize()
        const aim = { x: 0, y: 0 }
        const eased = { x: 0, y: 0 }
        const onMove = (e) => {
          aim.x = (e.clientX / window.innerWidth) * 2 - 1
          aim.y = (e.clientY / window.innerHeight) * 2 - 1
        }
        window.addEventListener('resize', film.resize)
        window.addEventListener('pointermove', onMove)
        removeListeners = () => {
          window.removeEventListener('resize', film.resize)
          window.removeEventListener('pointermove', onMove)
        }

        let t = 0
        let last = performance.now()
        let step = 0
        const cues = [[5.9, playDoor], [14.5, playCast], [14.8, playDoor]]
        const tick = (now) => {
          // A hidden tab pauses the film instead of skipping ahead
          t += Math.min(0.25, Math.max(0, now - last) / 1000)
          last = now
          eased.x += (aim.x - eased.x) * 0.06
          eased.y += (aim.y - eased.y) * 0.06
          film.render(Math.min(t, DURATION), eased)
          setCaption(CAPTIONS.findLastIndex((c) => t >= c.at))
          if (t < 13.9 && Math.floor(t / film.stepEvery) > step) {
            step = Math.floor(t / film.stepEvery)
            playFootstep(t > 10)
          }
          while (cues.length && t >= cues[0][0]) cues.shift()[1]()
          if (t >= DURATION) onComplete()
          else frame = requestAnimationFrame(tick)
        }
        if (import.meta.env.DEV) window.__film = { render: film.render, stop: () => cancelAnimationFrame(frame) }
        frame = requestAnimationFrame(tick)
      })
      .catch(giveUp)

    return () => {
      gone = true
      cancelAnimationFrame(frame)
      removeListeners()
      film?.dispose()
    }
  }, [onComplete])

  return (
    <motion.main
      className="arrival"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="arrival-film" ref={holder} aria-hidden="true" />
      <div className="arrival-bar arrival-bar-top">
        <button type="button" className="label arrival-skip" onClick={onComplete}>Skip</button>
      </div>
      <div className="arrival-bar arrival-bar-bottom" aria-live="polite">
        <AnimatePresence mode="wait">
          {caption >= 0 && (
            <motion.p
              key={caption}
              className="arrival-caption"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {CAPTIONS[caption].text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  )
}
