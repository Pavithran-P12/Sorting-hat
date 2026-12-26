import { AnimatePresence } from 'motion/react'
import useQuiz from './hooks/useQuiz'
import Welcome from './components/Welcome'
import Quiz from './components/Quiz/Quiz'
import SortingCeremony from './components/SortingHat/SortingCeremony'
import HouseResult from './components/Result/HouseResult'
import Footer from './components/Footer'
import SceneBackdrop from './components/Scene/SceneBackdrop'

export default function App() {
  const {
    screen,
    currentQuestion,
    totalQuestions,
    question,
    house,
    houseKey,
    startQuiz,
    answerQuestion,
    showResult,
    restart,
  } = useQuiz()

  const sceneId =
    screen === 'quiz' ? question?.scene
    : screen === 'result' ? houseKey
    : 'hall'

  return (
    <>
      <SceneBackdrop sceneId={sceneId} />
      <div className="app-container">
        <AnimatePresence mode="wait">
          {screen === 'welcome' && (
            <Welcome key="welcome" onStart={startQuiz} />
          )}
          {screen === 'quiz' && (
            <Quiz
              key="quiz"
              question={question}
              currentQuestion={currentQuestion}
              totalQuestions={totalQuestions}
              onAnswer={answerQuestion}
            />
          )}
          {screen === 'sorting' && (
            <SortingCeremony
              key="sorting"
              house={house}
              houseKey={houseKey}
              onComplete={showResult}
            />
          )}
          {screen === 'result' && (
            <HouseResult
              key="result"
              house={house}
              houseKey={houseKey}
              onRestart={restart}
            />
          )}
        </AnimatePresence>
        <Footer />
      </div>
    </>
  )
}
