"use client"

import { useState } from "react"
import { QuestionFlow } from "@/components/question-flow"
import { Gallery } from "@/components/gallery"
import { FlyingHearts } from "@/components/flying-hearts"

export default function BirthdayPage() {
  const [showGallery, setShowGallery] = useState(false)

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Romantic background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <FlyingHearts />

      {!showGallery ? <QuestionFlow onComplete={() => setShowGallery(true)} /> : <Gallery />}
    </main>
  )
}
