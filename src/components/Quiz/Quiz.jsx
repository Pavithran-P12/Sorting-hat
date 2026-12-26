import { AnimatePresence } from 'motion/react'
import QuestionCard from './QuestionCard'
import './Quiz.css'

// Each chapter is a full screen. A new chapter opens over the last one
// with an iris, the old cinema way of moving between scenes.
export default function Quiz({ question, currentQuestion, totalQuestions, onAnswer }) {
  return (
    <div className="quiz">
      <AnimatePresence initial={false}>
        <QuestionCard
          key={question.id}
          question={question}
          index={currentQuestion}
          total={totalQuestions}
          onAnswer={onAnswer}
        />
      </AnimatePresence>
    </div>
  )
}
