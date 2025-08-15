"use client"

import { useState, useEffect } from "react"

interface PixelCharacterProps {
  className?: string
}

export function PixelCharacter({ className = "" }: PixelCharacterProps) {
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 4)
    }, 500)

    return () => clearInterval(interval)
  }, [])

  const characters = ["🎮", "👾", "🕹️", "🎯"]

  return <div className={`text-4xl animate-bounce ${className}`}>{characters[frame]}</div>
}
