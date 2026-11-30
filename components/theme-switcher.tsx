"use client"

import { useState, useEffect } from "react"
import { Palette } from "lucide-react"

const themes = [
  {
    name: "Default",
    colors: {
      primary: "220 82% 55%",
      background: "linear-gradient(135deg, #ffffff 0%, #f0f5ff 100%)",
    },
  },
  {
    name: "Matrix",
    colors: {
      primary: "120 100% 50%",
      background: "linear-gradient(135deg, #0d1b0d 0%, #1a2f1a 100%)",
    },
  },
  {
    name: "Cyberpunk",
    colors: {
      primary: "320 100% 60%",
      background: "linear-gradient(135deg, #0f0326 0%, #1a0440 100%)",
    },
  },
  {
    name: "Sunset",
    colors: {
      primary: "25 100% 60%",
      background: "linear-gradient(135deg, #fff5f0 0%, #ffe5d9 100%)",
    },
  },
]

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const theme = themes[currentTheme]
    document.documentElement.style.setProperty("--primary", theme.colors.primary)
    document.body.style.background = theme.colors.background

    // Adjust text color for dark themes
    if (currentTheme === 1 || currentTheme === 2) {
      document.body.classList.add("dark-theme")
      document.documentElement.style.setProperty("--foreground", "0 0% 95%")
      document.documentElement.style.setProperty("--muted-foreground", "0 0% 70%")
    } else {
      document.body.classList.remove("dark-theme")
      document.documentElement.style.setProperty("--foreground", "224 71.4% 4.1%")
      document.documentElement.style.setProperty("--muted-foreground", "215.4 16.3% 46.9%")
    }
  }, [currentTheme])

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative">
        {isOpen && (
          <div className="absolute bottom-16 right-0 flex flex-col gap-2 rounded-lg border-2 border-foreground bg-background p-3 shadow-lg">
            {themes.map((theme, index) => (
              <button
                key={theme.name}
                onClick={() => {
                  setCurrentTheme(index)
                  setIsOpen(false)
                }}
                className="font-pixel text-sm uppercase tracking-wider hover:text-primary transition-colors text-left whitespace-nowrap"
              >
                {theme.name}
                {currentTheme === index && " ✓"}
              </button>
            ))}
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-foreground bg-background hover:bg-primary hover:text-primary-foreground transition-colors shadow-lg"
          aria-label="Theme Switcher"
        >
          <Palette className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
