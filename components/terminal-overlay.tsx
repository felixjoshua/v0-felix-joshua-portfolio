"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { X } from "lucide-react"

export function TerminalOverlay() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<{ command: string; output: string }[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K to open terminal
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        setIsOpen(true)
      }
      // Escape to close
      if (e.key === "Escape") {
        setIsOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const commands: Record<string, () => void> = {
    help: () => {
      addOutput(
        "help",
        "Available commands:\n  about - About Felix\n  experience - Work history\n  contact - Get in touch\n  github - Open GitHub\n  linkedin - Open LinkedIn\n  clear - Clear terminal",
      )
    },
    about: () => {
      addOutput("about", "Navigating to About section...")
      setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        setIsOpen(false)
      }, 500)
    },
    experience: () => {
      addOutput("experience", "Navigating to Experience section...")
      setTimeout(() => {
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })
        setIsOpen(false)
      }, 500)
    },
    contact: () => {
      addOutput("contact", "Navigating to Contact section...")
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
        setIsOpen(false)
      }, 500)
    },
    github: () => {
      addOutput("github", "Opening GitHub profile...")
      setTimeout(() => {
        window.open("https://github.com/felixjoshua", "_blank")
        setIsOpen(false)
      }, 500)
    },
    linkedin: () => {
      addOutput("linkedin", "Opening LinkedIn profile...")
      setTimeout(() => {
        window.open("https://www.linkedin.com/in/felix-joshua-p/", "_blank")
        setIsOpen(false)
      }, 500)
    },
    clear: () => {
      setHistory([])
    },
  }

  const addOutput = (command: string, output: string) => {
    setHistory((prev) => [...prev, { command, output }])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cmd = input.trim().toLowerCase()

    if (cmd === "") return

    if (commands[cmd]) {
      commands[cmd]()
    } else {
      addOutput(cmd, `Command not found: ${cmd}\nType 'help' for available commands.`)
    }

    setInput("")
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-lg border-2 border-foreground bg-background px-4 py-2 font-pixel text-sm uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors shadow-lg"
      >
        <span>Terminal</span>
        <kbd className="rounded border border-foreground px-1.5 py-0.5 text-xs">⌘K</kbd>
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-lg border-2 border-foreground bg-background shadow-2xl">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b-2 border-foreground bg-muted px-4 py-2">
          <span className="font-pixel text-sm uppercase tracking-wider">Terminal - Press ESC to close</span>
          <button onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Terminal Content */}
        <div className="h-96 overflow-y-auto p-4 font-mono text-sm">
          <div className="mb-2 text-muted-foreground">Type 'help' for available commands</div>

          {history.map((entry, i) => (
            <div key={i} className="mb-3">
              <div className="text-primary">
                <span className="text-muted-foreground">$</span> {entry.command}
              </div>
              <div className="mt-1 whitespace-pre-wrap text-foreground">{entry.output}</div>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <span className="text-muted-foreground">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground"
              placeholder="Enter command..."
            />
          </form>
        </div>
      </div>
    </div>
  )
}
