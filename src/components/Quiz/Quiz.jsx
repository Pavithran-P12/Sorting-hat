import { useCallback, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import QuestionCard from './QuestionCard'
import Wand from '../Wand/Wand'
import { PALETTES } from './plates'
import './Quiz.css'

// Each chapter is a full screen. A new chapter opens over the last one
// with an iris, which starts where the wand touched the chosen answer.
export default function Quiz({ question, currentQuestion, totalQuestions, onAnswer }) {
  const wand = useRef(null)
  const [hasWand, setHasWand] = useState(false)
  const [irisAt, setIrisAt] = useState('50% 50%')
  const wandReady = useCallback(() => setHasWand(true), [])
  const { paper, ink } = PALETTES[question.scene]

  const answer = (choice, point) => {
    setIrisAt(`${point.x}px ${point.y}px`)
    onAnswer(choice)
  }

  return (
    <div className={`quiz${hasWand ? ' has-wand' : ''}`}>
      <AnimatePresence>
        <QuestionCard
          key={question.id}
          question={question}
          index={currentQuestion}
          total={totalQuestions}
          irisAt={irisAt}
          onCast={() => wand.current?.cast()}
          onAnswer={answer}
        />
      </AnimatePresence>
      <Wand ref={wand} paper={paper} ink={ink} onReady={wandReady} />
    </div>
  )
}
