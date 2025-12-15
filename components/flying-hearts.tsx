"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"

interface FloatingHeart {
  id: number
  x: number
  y: number
  size: number
  isDragging: boolean
  offsetX: number
  offsetY: number
}

export function FlyingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([])

  useEffect(() => {
    // Generate initial hearts
    const initialHearts: FloatingHeart[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * (window.innerWidth - 50),
      y: Math.random() * (window.innerHeight - 50),
      size: Math.random() * 30 + 20,
      isDragging: false,
      offsetX: 0,
      offsetY: 0,
    }))
    setHearts(initialHearts)

    // Spawn new hearts randomly
    const interval = setInterval(() => {
      setHearts((prev) => {
        if (prev.length >= 25) return prev
        return [
          ...prev,
          {
            id: Date.now(),
            x: Math.random() * (window.innerWidth - 50),
            y: -50,
            size: Math.random() * 30 + 20,
            isDragging: false,
            offsetX: 0,
            offsetY: 0,
          },
        ]
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const handleMouseDown = (id: number, e: React.MouseEvent) => {
    const heart = hearts.find((h) => h.id === id)
    if (!heart) return

    const offsetX = e.clientX - heart.x
    const offsetY = e.clientY - heart.y

    setHearts((prev) => prev.map((h) => (h.id === id ? { ...h, isDragging: true, offsetX, offsetY } : h)))
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    setHearts((prev) =>
      prev.map((heart) => {
        if (heart.isDragging) {
          return {
            ...heart,
            x: e.clientX - heart.offsetX,
            y: e.clientY - heart.offsetY,
          }
        }
        return heart
      }),
    )
  }

  const handleMouseUp = () => {
    setHearts((prev) => prev.map((heart) => ({ ...heart, isDragging: false })))
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50" onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute pointer-events-auto cursor-grab active:cursor-grabbing transition-all ${
            heart.isDragging ? "" : "animate-float"
          }`}
          style={{
            left: `${heart.x}px`,
            top: `${heart.y}px`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
          }}
          onMouseDown={(e) => handleMouseDown(heart.id, e)}
        >
          <Heart
            className="w-full h-full fill-primary/30 text-primary/50 drop-shadow-lg"
            style={{
              filter: "drop-shadow(0 0 10px rgba(255, 192, 203, 0.5))",
            }}
          />
        </div>
      ))}
    </div>
  )
}
