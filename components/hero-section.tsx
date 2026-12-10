"use client"

import { TypingAnimation } from "./typing-animation"
import { GlitchText } from "./glitch-text"

export function HeroSection() {
  return (
    <section id="home" className="pt-16 md:pt-24 relative z-10">
      <h1 className="font-pixel text-2xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-wider leading-tight">
        <TypingAnimation text="I am Felix Joshua," />
        <br />
        and I am a{" "}
        <GlitchText>
          <span className="text-primary">Builder</span>
        </GlitchText>
        <br />
        in{" "}
        <GlitchText>
          <span className="text-primary">Jakarta.</span>
        </GlitchText>
      </h1>
    </section>
  )
}
