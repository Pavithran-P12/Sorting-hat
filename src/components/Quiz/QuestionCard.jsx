import { motion } from 'motion/react'
import { playClick } from '../../utils/sounds'

// Touch screens keep the tapped spot "hovered", which made the next
// question's answer look preselected, so hover effects are for mouse only.
const canHover =
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

export default function QuestionCard({ question, onAnswer }) {
  const handleAnswer = (answer) => {
    playClick()
    onAnswer(answer)
  }

  return (
    <motion.div
      className="question-card"
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.06, y: -12 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="scene-title">
        <span className="scene-chapter">Chapter {question.chapter}</span>
        <span className="scene-film">{question.film}</span>
        <span className="scene-place">{question.place}</span>
      </div>

      <div className="question-panel">
        <h2 className="question-text">{question.question}</h2>

        <div className="answers">
          {question.answers.map((answer, index) => (
            <motion.button
              key={index}
              className="answer-btn"
              onClick={() => handleAnswer(answer)}
              whileHover={canHover ? { scale: 1.02, x: 5 } : undefined}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + index * 0.08 }}
            >
              <span className="answer-icon">✦</span>
              <span className="answer-text">{answer.text}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
