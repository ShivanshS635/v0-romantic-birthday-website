"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Heart } from "lucide-react"

interface GalleryImage {
  id: number
  url: string
  message: string
  date: string
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    url: "/romantic-couple-at-sunset-beach.jpg",
    message: "Our first date at the beach",
    date: "January 15, 2023",
  },
  {
    id: 2,
    url: "/couple-laughing-together-cafe.jpg",
    message: "When you made me laugh so hard",
    date: "March 22, 2023",
  },
  {
    id: 3,
    url: "/couple-mountain-hike.png",
    message: "Our adventure to the mountains",
    date: "May 10, 2023",
  },
  {
    id: 4,
    url: "/romantic-candlelight-dinner.png",
    message: "That special dinner night",
    date: "July 4, 2023",
  },
  {
    id: 5,
    url: "/couple-dancing.png",
    message: "Dancing under the stars",
    date: "August 18, 2023",
  },
  {
    id: 6,
    url: "/couple-cooking-kitchen.png",
    message: "Cooking our favorite meal",
    date: "September 30, 2023",
  },
  {
    id: 7,
    url: "/couple-autumn-park-leaves.jpg",
    message: "Fall walks in the park",
    date: "October 25, 2023",
  },
  {
    id: 8,
    url: "/couple-cozy-home-winter.jpg",
    message: "Cozy nights at home",
    date: "December 15, 2023",
  },
]

export function Gallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 fill-primary text-primary" />
            <Heart className="w-10 h-10 fill-accent text-accent" />
            <Heart className="w-8 h-8 fill-primary text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">{"Happy Birthday, My Love!"}</h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-pretty">
            {"Every moment with you is a treasure"}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div key={image.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="relative group">
                <Card
                  className="overflow-hidden border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary cursor-pointer"
                  onMouseEnter={() => setHoveredId(image.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="relative aspect-square">
                    <img
                      src={image.url || "/placeholder.svg"}
                      alt={image.message}
                      className="w-full h-full object-cover"
                    />

                    {/* Hover overlay with tooltip */}
                    {hoveredId === image.id && (
                      <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                        <Heart className="w-8 h-8 fill-primary-foreground text-primary-foreground mb-3" />
                        <p className="text-primary-foreground font-semibold text-lg mb-2 text-balance">
                          {image.message}
                        </p>
                        <p className="text-primary-foreground/80 text-sm">{image.date}</p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          ))}
        </div>

        {/* Footer message */}
        <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: "800ms" }}>
          <Card className="p-8 md:p-12 bg-card/80 backdrop-blur-sm border-2 max-w-3xl mx-auto">
            <Heart className="w-12 h-12 fill-primary text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-balance">{"I Love You More Than Words Can Say"}</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              {
                "Thank you for being you, for every smile, every laugh, and every moment we share together. Happy Birthday! 💕"
              }
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
