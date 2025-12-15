"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart } from "lucide-react"

const romanticYesButtons = [
  "💕",
  "Of course, my love! 💗",
  "Yes, always! 💖",
  "Forever yes! 💝",
  "With all my heart! 💓",
  "You know it! 💘",
  "Always & forever! 💞",
  "Yes, my darling! 💕",
]

const questions = [
  "Do you remember the first time we met?",
  "What's your favorite memory of us together?",
  "Do you know how much you make me smile every day?",
  "Can you guess how many times I think about you daily?",
  "Do you realize how special you are to me?",
  "What's the best gift I could ever give you?",
  "Do you know why I love your laugh so much?",
  "Are you ready to see how much you mean to me?",
]

interface QuestionFlowProps {
  onComplete: () => void
}

export function QuestionFlow({ onComplete }: QuestionFlowProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [showFinalQuestion, setShowFinalQuestion] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [noButtonHovered, setNoButtonHovered] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })

  const handleNext = () => {
    setNoButtonHovered(false)
    if (currentQuestion < questions.length - 1) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
        setIsAnimating(false)
      }, 300)
    } else {
      setIsAnimating(true)
      setTimeout(() => {
        setShowFinalQuestion(true)
        setIsAnimating(false)
      }, 300)
    }
  }

  const handleYes = () => {
    setIsAnimating(true)
    setTimeout(() => {
      onComplete()
    }, 500)
  }

  const handleNoHover = () => {
    setNoButtonHovered(true)
    const maxX = window.innerWidth - 150
    const maxY = window.innerHeight - 60
    const newX = Math.random() * maxX
    const newY = Math.random() * maxY

    setNoButtonPosition({ x: newX, y: newY })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {!showFinalQuestion ? (
          <Card
            className={`p-8 md:p-12 bg-card/80 backdrop-blur-sm border-2 transition-all duration-300 ${
              isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
          >
            <div className="flex flex-col items-center gap-8">
              <div className="flex items-center gap-2 text-primary">
                <Heart className="w-8 h-8 fill-current animate-pulse" />
                <span className="text-lg font-medium">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <Heart className="w-8 h-8 fill-current animate-pulse" />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-balance leading-tight">
                {questions[currentQuestion]}
              </h2>

              <div className="flex flex-col gap-4 mt-4 items-center">
                <Button
                  onClick={handleNext}
                  size="lg"
                  className="px-8 py-6 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {romanticYesButtons[currentQuestion]}
                </Button>

                {!noButtonHovered && (
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-6 text-lg transition-all duration-300 ease-out border-2 bg-transparent"
                    onMouseEnter={handleNoHover}
                  >
                    No
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ) : (
          <Card
            className={`p-8 md:p-12 bg-card/80 backdrop-blur-sm border-2 transition-all duration-300 ${
              isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
          >
            <div className="flex flex-col items-center gap-8">
              <div className="flex gap-2">
                <Heart className="w-12 h-12 fill-primary text-primary animate-bounce" />
                <Heart className="w-12 h-12 fill-accent text-accent animate-bounce delay-100" />
                <Heart className="w-12 h-12 fill-primary text-primary animate-bounce delay-200" />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-balance leading-tight">
                Do you want to see what I made for you?
              </h2>

              <div className="flex flex-col gap-4 mt-4 items-center">
                <Button
                  onClick={handleYes}
                  size="lg"
                  className="px-12 py-6 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Yes! 💕
                </Button>

                {!noButtonHovered && (
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-6 text-lg transition-all duration-300 ease-out border-2 bg-transparent"
                    onMouseEnter={handleNoHover}
                  >
                    No
                  </Button>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>

      {noButtonHovered && (
        <Button
          variant="outline"
          size="lg"
          className="fixed px-8 py-6 text-lg transition-all duration-300 ease-out border-2 bg-card z-50"
          style={{
            left: `${noButtonPosition.x}px`,
            top: `${noButtonPosition.y}px`,
          }}
          onMouseEnter={handleNoHover}
        >
          No
        </Button>
      )}
    </div>
  )
}
