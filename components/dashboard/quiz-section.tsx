"use client"

import { useState } from "react"
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy, Target } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

const questions: Question[] = [
  {
    id: "1",
    question: "What is the maximum supply of Bitcoin?",
    options: ["18 million", "21 million", "100 million", "Unlimited"],
    correctAnswer: 1,
  },
  {
    id: "2",
    question: "What consensus mechanism does Bitcoin use?",
    options: ["Proof of Stake", "Proof of Work", "Delegated Proof of Stake", "Proof of Authority"],
    correctAnswer: 1,
  },
  {
    id: "3",
    question: "Who created Bitcoin?",
    options: ["Vitalik Buterin", "Charlie Lee", "Satoshi Nakamoto", "Changpeng Zhao"],
    correctAnswer: 2,
  },
  {
    id: "4",
    question: "What is a Bitcoin halving?",
    options: [
      "When Bitcoin price drops 50%",
      "When block rewards are cut in half",
      "When transaction fees double",
      "When mining difficulty increases",
    ],
    correctAnswer: 1,
  },
]

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer

  const handleAnswerSelect = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return
    setShowResult(true)
    if (isCorrect) {
      setScore(score + 1)
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setQuizComplete(false)
  }

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    const passed = percentage >= 70

    return (
      <Card className="border-slate-200 bg-white shadow-sm max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div
            className={cn(
              "w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center",
              passed ? "bg-success/10" : "bg-red-50"
            )}
          >
            {passed ? (
              <Trophy className="h-10 w-10 text-success" />
            ) : (
              <Target className="h-10 w-10 text-red-500" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {passed ? "Congratulations!" : "Keep Learning!"}
          </h2>
          <p className="text-slate-500 mb-6">
            {passed
              ? "You've passed the quiz with flying colors!"
              : "You need 70% to pass. Review the material and try again."}
          </p>
          <div className="bg-slate-50 rounded-xl p-6 mb-6">
            <div className="text-4xl font-bold text-slate-800 mb-1">
              {score}/{questions.length}
            </div>
            <div className="text-sm text-slate-500">Correct Answers</div>
            <div className="mt-4">
              <Progress value={percentage} className="h-3" />
              <div className="text-sm text-slate-500 mt-2">{percentage}% Score</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <Button variant="outline" onClick={handleRestartQuiz} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </Button>
            {passed && (
              <Button className="gap-2">
                Next Lesson
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-slate-200 bg-white shadow-sm max-w-2xl mx-auto">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-base font-semibold text-slate-800">Bitcoin Basics Quiz</CardTitle>
          <span className="text-sm text-slate-500">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-slate-800 mb-4">{question.question}</h3>
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={cn(
                  "w-full p-4 rounded-lg border text-left transition-all flex items-center gap-3",
                  selectedAnswer === index
                    ? showResult
                      ? isCorrect
                        ? "border-success bg-success/5"
                        : "border-red-400 bg-red-50"
                      : "border-primary bg-primary/5"
                    : showResult && index === question.correctAnswer
                      ? "border-success bg-success/5"
                      : "border-slate-200 hover:border-primary/50 hover:bg-slate-50"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0",
                    selectedAnswer === index
                      ? showResult
                        ? isCorrect
                          ? "bg-success text-white"
                          : "bg-red-500 text-white"
                        : "bg-primary text-white"
                      : showResult && index === question.correctAnswer
                        ? "bg-success text-white"
                        : "bg-slate-100 text-slate-600"
                  )}
                >
                  {showResult && selectedAnswer === index ? (
                    isCorrect ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <XCircle className="h-5 w-5" />
                    )
                  ) : showResult && index === question.correctAnswer ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </div>
                <span
                  className={cn(
                    "text-sm",
                    selectedAnswer === index || (showResult && index === question.correctAnswer)
                      ? "text-slate-800 font-medium"
                      : "text-slate-600"
                  )}
                >
                  {option}
                </span>
              </button>
            ))}
          </div>
        </div>

        {showResult && (
          <div
            className={cn(
              "p-4 rounded-lg",
              isCorrect ? "bg-success/5 border border-success/20" : "bg-red-50 border border-red-200"
            )}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
              )}
              <div>
                <p className={cn("font-medium", isCorrect ? "text-success" : "text-red-600")}>
                  {isCorrect ? "Correct!" : "Incorrect"}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  {isCorrect
                    ? "Great job! You're on your way to becoming a crypto expert."
                    : `The correct answer is: ${question.options[question.correctAnswer]}`}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Score:</span>
            <span className="text-sm font-semibold text-primary">
              {score}/{currentQuestion + (showResult ? 1 : 0)}
            </span>
          </div>
          {!showResult ? (
            <Button onClick={handleCheckAnswer} disabled={selectedAnswer === null}>
              Check Answer
            </Button>
          ) : (
            <Button onClick={handleNextQuestion} className="gap-2">
              {currentQuestion < questions.length - 1 ? "Next Question" : "View Results"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
