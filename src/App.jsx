import { AnimatePresence } from 'motion/react'
import useQuiz from './hooks/useQuiz'
import Welcome from './components/Welcome'
import Arrival from './components/Arrival/Arrival'
import Quiz from './components/Quiz/Quiz'
import SortingCeremony from './components/SortingHat/SortingCeremony'
import HouseResult from './components/Result/HouseResult'

export default function App() {
  const {
    screen,
    currentQuestion,
    totalQuestions,
    question,
    house,
    houseKey,
    startQuiz,
    enterQuiz,
    answerQuestion,
    showResult,
    restart,
  } = useQuiz()

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {screen === 'welcome' && <Welcome key="welcome" onStart={startQuiz} />}
        {screen === 'arrival' && <Arrival key="arrival" onComplete={enterQuiz} />}
        {screen === 'quiz' && (
          <Quiz
            key="quiz"
            question={question}
            currentQuestion={currentQuestion}
            totalQuestions={totalQuestions}
            onAnswer={answerQuestion}
          />
        )}
        {screen === 'sorting' && <SortingCeremony key="sorting" onComplete={showResult} />}
        {screen === 'result' && (
          <HouseResult key="result" house={house} houseKey={houseKey} onRestart={restart} />
        )}
      </AnimatePresence>
    </div>
  )
}
