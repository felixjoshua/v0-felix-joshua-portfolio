"use client"

import { useEffect, useState } from "react"

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
]

export function KonamiEasterEgg() {
  const [keys, setKeys] = useState<string[]>([])
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys((prevKeys) => {
        const newKeys = [...prevKeys, e.key].slice(-10)

        if (JSON.stringify(newKeys) === JSON.stringify(KONAMI_CODE)) {
          setActivated(true)
          setTimeout(() => setActivated(false), 5000)
          return []
        }

        return newKeys
      })
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  if (!activated) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md pointer-events-none">
      <div className="text-center animate-in fade-in zoom-in duration-500">
        <div className="font-pixel text-6xl md:text-8xl text-primary mb-4 animate-pulse">KONAMI CODE!</div>
        <div className="font-pixel text-2xl md:text-3xl text-foreground">You found the secret! 🎮</div>
        <div className="mt-8 font-mono text-muted-foreground">Achievement Unlocked: True Gamer</div>
      </div>
    </div>
  )
}
