import { useState, useCallback } from 'react'
import questions from '../data/questions.json'
import houses from '../data/houses.json'
import { calculateHouse } from '../utils/scoring'
import { recordSort } from '../utils/stats'

export default function useQuiz() {
  const [screen, setScreen] = useState('welcome') // welcome | arrival | quiz | sorting | result
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [house, setHouse] = useState(null)

  const startQuiz = useCallback(() => {
    setAnswers([])
    setCurrentQuestion(0)
    setHouse(null)
    // The opening film is all movement, so it is left out for reduced motion
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setScreen(still ? 'quiz' : 'arrival')
  }, [])

  const enterQuiz = useCallback(() => setScreen('quiz'), [])

  const answerQuestion = useCallback((answer) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)

    if (newAnswers.length >= questions.length) {
      // All questions answered — start sorting ceremony
      const result = calculateHouse(newAnswers)
      setHouse(result)
      recordSort(result)
      setScreen('sorting')
    } else {
      setCurrentQuestion(prev => prev + 1)
    }
  }, [answers])

  const showResult = useCallback(() => {
    setScreen('result')
  }, [])

  const restart = useCallback(() => {
    setScreen('welcome')
    setAnswers([])
    setCurrentQuestion(0)
    setHouse(null)
  }, [])

  return {
    screen,
    currentQuestion,
    totalQuestions: questions.length,
    question: questions[currentQuestion] || null,
    house: house ? houses[house] : null,
    houseKey: house,
    startQuiz,
    enterQuiz,
    answerQuestion,
    showResult,
    restart,
  }
}
