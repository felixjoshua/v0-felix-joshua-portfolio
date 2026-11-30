"use client"

import { useEffect, useState } from "react"

interface Particle {
  x: number
  y: number
  opacity: number
  size: number
}

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [particles, setParticles] = useState<Particle[]>([])
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })

      // Add particle trail
      const newParticle: Particle = {
        x: e.clientX,
        y: e.clientY,
        opacity: 1,
        size: Math.random() * 4 + 2,
      }

      setParticles((prev) => [...prev.slice(-15), newParticle])

      // Check if hovering over clickable element
      const target = e.target as HTMLElement
      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        window.getComputedStyle(target).cursor === "pointer"
      setIsPointer(!!isClickable)
    }

    window.addEventListener("mousemove", updateCursor)

    // Fade out particles
    const interval = setInterval(() => {
      setParticles((prev) => prev.map((p) => ({ ...p, opacity: p.opacity - 0.05 })).filter((p) => p.opacity > 0))
    }, 50)

    return () => {
      window.removeEventListener("mousemove", updateCursor)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden lg:block">
      {/* Main cursor */}
      <div
        className="absolute transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) ${isPointer ? "scale(1.5)" : "scale(1)"}`,
        }}
      >
        <div className="h-4 w-4 border-2 border-primary bg-primary/20" />
      </div>

      {/* Particle trail */}
      {particles.map((particle, i) => (
        <div
          key={i}
          className="absolute bg-primary"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </div>
  )
}
