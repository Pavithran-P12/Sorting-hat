import { useState } from 'react'
import { motion } from 'motion/react'
import { playCast } from '../../utils/sounds'
import Plate, { PALETTES, mix } from './plates'

const LETTERS = ['A', 'B', 'C', 'D']

export default function QuestionCard({ question, index, total, irisAt, onCast, onAnswer }) {
  const [chosen, setChosen] = useState(null)
  const [inkAt, setInkAt] = useState(null)
  const { paper, ink } = PALETTES[question.scene]

  const choose = (answer, i, e) => {
    if (chosen !== null) return
    // A keyboard press has no position, so the ink starts where the wand points
    const box = e.currentTarget.getBoundingClientRect()
    const byKey = e.detail === 0
    const point = {
      x: byKey ? box.left + 20 : e.clientX,
      y: byKey ? box.top + box.height / 2 : e.clientY,
    }
    setInkAt({ left: point.x - box.left, top: point.y - box.top })
    playCast()
    onCast()
    setChosen(i)
    // Let the chosen line fill with ink before the next chapter opens
    setTimeout(() => onAnswer(answer, point), 520)
  }

  return (
    <motion.section
      className="chapter grain"
      style={{
        zIndex: index + 1,
        '--c-paper': paper,
        '--c-ink': ink,
        '--c-mid': mix(paper, ink, 0.55),
      }}
      initial={{ clipPath: `circle(0% at ${irisAt})` }}
      animate={{ clipPath: `circle(150% at ${irisAt})` }}
      // The old chapter stays underneath and dims while the iris opens
      exit={{ opacity: 0.45 }}
      transition={{ duration: 0.8, ease: [0.7, 0, 0.3, 1] }}
      aria-labelledby={`q-${question.id}`}
    >
      <header className="chapter-bar">
        <span className="label">Chapter {question.chapter}</span>
        <span className="label chapter-count">{index + 1} of {total}</span>
        <span className="chapter-progress" style={{ transform: `scaleX(${(index + 1) / total})` }} />
      </header>

      <div className="chapter-body">
        <figure className="plate">
          <Plate scene={question.scene} label={question.place} />
        </figure>

        <div className="chapter-text">
          <motion.div
            className="chapter-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <h2 className="film">{question.film}</h2>
            <p className="label place">{question.place}</p>
          </motion.div>

          <motion.p
            id={`q-${question.id}`}
            className="question-text"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {question.question}
          </motion.p>

          <motion.ol
            className="answers"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.7 }}
          >
            {question.answers.map((answer, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={`answer-btn${chosen === i ? ' is-chosen' : ''}`}
                  onClick={(e) => choose(answer, i, e)}
                  disabled={chosen !== null}
                >
                  {chosen === i && <span className="answer-ink" style={inkAt} aria-hidden="true" />}
                  <span className="answer-letter" aria-hidden="true">{LETTERS[i]}</span>
                  <span className="answer-text">{answer.text}</span>
                </button>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </motion.section>
  )
}
