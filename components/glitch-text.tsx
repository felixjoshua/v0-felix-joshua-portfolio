"use client"

import type React from "react"

import { useState } from "react"

interface GlitchTextProps {
  children: React.ReactNode
  className?: string
}

export function GlitchText({ children, className }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsGlitching(true)}
      onMouseLeave={() => setIsGlitching(false)}
    >
      {children}
      {isGlitching && (
        <>
          <span
            className="absolute inset-0 text-primary opacity-80 animate-glitch-1"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)" }}
            aria-hidden="true"
          >
            {children}
          </span>
          <span
            className="absolute inset-0 text-destructive opacity-80 animate-glitch-2"
            style={{ clipPath: "polygon(0 60%, 100% 60%, 100% 100%, 0 100%)" }}
            aria-hidden="true"
          >
            {children}
          </span>
        </>
      )}
    </span>
  )
}
