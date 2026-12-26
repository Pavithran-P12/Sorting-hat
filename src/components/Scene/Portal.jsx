import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

// The "teleport" between scenes: a ring of light opens from the centre,
// streaks of light fly outward, and a flash hides the cut.
const STREAKS = Array.from({ length: 14 }, (_, i) => i * (360 / 14))

export default function Portal({ sceneId, color }) {
  const first = useRef(true)
  const [burst, setBurst] = useState(null)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setBurst(sceneId)
    const t = setTimeout(() => setBurst(null), 1300)
    return () => clearTimeout(t)
  }, [sceneId])

  return (
    <AnimatePresence>
      {burst && (
        <motion.div
          key={burst}
          className="portal"
          style={{ '--portal-color': color }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="portal-flash"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.0, times: [0, 0.35, 1], ease: 'easeOut' }}
          />
          <motion.div
            className="portal-ring"
            initial={{ scale: 0.05, opacity: 1 }}
            animate={{ scale: 3.2, opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.2, 0.7, 0.3, 1] }}
          />
          <motion.div
            className="portal-ring inner"
            initial={{ scale: 0.05, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.2, 0.7, 0.3, 1] }}
          />
          {STREAKS.map(angle => (
            <div key={angle} className="portal-streak-wrap" style={{ transform: `rotate(${angle}deg)` }}>
              <motion.div
                className="portal-streak"
                initial={{ x: 0, opacity: 0, scaleX: 0.2 }}
                animate={{ x: '55vmax', opacity: [0, 1, 0], scaleX: 1 }}
                transition={{ duration: 0.9, delay: (angle % 3) * 0.05, ease: 'easeIn' }}
              />
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
