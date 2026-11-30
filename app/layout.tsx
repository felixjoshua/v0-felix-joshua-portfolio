import type React from "react"
import type { Metadata } from "next"
import { Inter, VT323 } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { CustomCursor } from "@/components/custom-cursor"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { TerminalOverlay } from "@/components/terminal-overlay"
import { KonamiEasterEgg } from "@/components/konami-easter-egg"
import { MatrixRain } from "@/components/matrix-rain"

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontPixel = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
})

export const metadata: Metadata = {
  title: "Felix Joshua | Builder",
  description: "Portfolio of Felix Joshua, a builder passionate about Web3 and Blockchain.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable, fontPixel.variable)}>
        <MatrixRain />
        <CustomCursor />
        <ThemeSwitcher />
        <TerminalOverlay />
        <KonamiEasterEgg />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}
