import { AnimatePresence } from 'motion/react'
import { motion } from 'motion/react'
import ProgressBar from './ProgressBar'
import QuestionCard from './QuestionCard'
import './Quiz.css'

export default function Quiz({ question, currentQuestion, totalQuestions, onAnswer }) {
  return (
    <motion.div
      className="quiz"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <ProgressBar current={currentQuestion + 1} total={totalQuestions} />

      <AnimatePresence mode="wait">
        <QuestionCard
          key={question.id}
          question={question}
          onAnswer={onAnswer}
        />
      </AnimatePresence>
    </motion.div>
  )
}
