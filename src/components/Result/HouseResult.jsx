import { useEffect } from 'react'
import { motion, useAnimate, useReducedMotion } from 'motion/react'
import { playRevealFanfare } from '../../utils/sounds'
import ShareButtons from './ShareButtons'
import Stats from './Stats'
import WaxSeal from './WaxSeal'
import Footer from '../Footer'
import './HouseResult.css'

// Each house's colours for the reveal: the field behind the seal, the
// wax, the groove pressed into it, its pale edge, and the type colour.
const HOUSE_LOOK = {
  gryffindor: { field: '#5e120d', wax: '#9b1b12', groove: '#4a0805', edge: '#e27b62', text: '#f1e4c8' },
  slytherin: { field: '#12352a', wax: '#1f5a44', groove: '#0a2219', edge: '#8fc4ab', text: '#e3e8df' },
  ravenclaw: { field: '#16264a', wax: '#2b4a8c', groove: '#0f1a36', edge: '#9bb3e8', text: '#e6e9f2' },
  hufflepuff: { field: '#c9971e', wax: '#e3b632', groove: '#7a5a0c', edge: '#fff0b8', text: '#1c1406' },
}

const EASE = [0.2, 0.7, 0.2, 1]

export default function HouseResult({ house, houseKey, onRestart }) {
  const look = HOUSE_LOOK[houseKey]
  const [scope, animate] = useAnimate()
  const reduced = useReducedMotion()

  // The reveal is one sequence: the seal is pressed, the page takes the
  // blow, then the name and motto come up.
  useEffect(() => {
    if (reduced) {
      // Show the final state straight away
      animate('.seal-wrap', { opacity: 1, rotate: -4 }, { duration: 0 })
      animate('.seal-shadow', { opacity: 0.35 }, { duration: 0 })
      animate('.reveal-kicker, .reveal-name, .reveal-motto, .reveal-more', { opacity: 1 }, { duration: 0 })
      animate('.reveal-rule', { scaleX: 1 }, { duration: 0 })
      playRevealFanfare()
      return
    }
    let cancelled = false
    const run = async () => {
      await animate('.seal-wrap', { opacity: [0, 1], scale: [1.9, 1], rotate: [-14, -4] },
        { duration: 0.34, delay: 0.5, ease: [0.5, 0, 0.75, 0] })
      if (cancelled) return
      playRevealFanfare()
      animate('.reveal', { x: [0, -5, 4, -2, 0] }, { duration: 0.28 })
      animate('.seal-shadow', { opacity: [0, 0.35], scale: [0.7, 1] }, { duration: 0.3 })
      await animate('.reveal-kicker', { opacity: [0, 1] }, { duration: 0.4, delay: 0.25 })
      if (cancelled) return
      await animate('.reveal-name', { opacity: [0, 1], y: [24, 0] }, { duration: 0.7, ease: EASE })
      if (cancelled) return
      animate('.reveal-rule', { scaleX: [0, 1] }, { duration: 0.7, ease: EASE })
      await animate('.reveal-motto', { opacity: [0, 1] }, { duration: 0.6, delay: 0.2 })
      if (cancelled) return
      animate('.reveal-more', { opacity: [0, 1] }, { duration: 0.5, delay: 0.3 })
    }
    run()
    return () => { cancelled = true }
  }, [animate, reduced])

  return (
    <motion.main
      ref={scope}
      className="result"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{ '--field': look.field, '--field-text': look.text }}
    >
      <section className="reveal grain" aria-label={`You are in ${house.name}`}>
        <div className="seal-stage">
          <div className="seal-shadow" style={{ opacity: 0 }} />
          <div className="seal-wrap" style={{ opacity: 0 }}>
            <WaxSeal houseKey={houseKey} wax={look.wax} groove={look.groove} edge={look.edge} />
          </div>
        </div>

        <p className="label reveal-kicker" style={{ opacity: 0 }}>The hat has chosen</p>
        <h1 className="reveal-name" style={{ opacity: 0 }}>{house.name}</h1>
        <span className="reveal-rule" style={{ transform: 'scaleX(0)' }} />
        <p className="reveal-motto" style={{ opacity: 0 }}>{house.motto}</p>
        <button
          type="button"
          className="label reveal-more"
          style={{ opacity: 0 }}
          onClick={() => document.getElementById('house')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Read about your house
        </button>
      </section>

      <article id="house" className="house grain">
        <p className="house-description">{house.description}</p>

        <dl className="house-facts">
          <div><dt className="label">Traits</dt><dd>{house.traits.join(' · ')}</dd></div>
          <div className="half"><dt className="label">Founder</dt><dd>{house.founder}</dd></div>
          <div className="half"><dt className="label">Ghost</dt><dd>{house.ghost}</dd></div>
          <div className="half"><dt className="label">Element</dt><dd>{house.element}</dd></div>
          <div className="half"><dt className="label">Animal</dt><dd>{house.animal}</dd></div>
          <div><dt className="label">Common room</dt><dd>{house.commonRoom}</dd></div>
          <div><dt className="label">Known members</dt><dd>{house.famousMembers.join(', ')}</dd></div>
        </dl>

        <Stats houseKey={houseKey} />
        <ShareButtons houseName={house.name} />

        <div className="house-actions">
          <button type="button" className="btn" onClick={onRestart}>Sort again</button>
        </div>
      </article>
      <div className="result-footer grain"><Footer /></div>
    </motion.main>
  )
}
