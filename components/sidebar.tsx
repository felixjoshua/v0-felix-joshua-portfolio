"use client"

import Link from "next/link"
import Image from "next/image"
import { Home, User, Briefcase, Mail, Award, Images } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const navItems = [
  { href: "#home", icon: Home, label: "Home" },
  { href: "#about", icon: User, label: "About" },
  { href: "#experience", icon: Briefcase, label: "Experience" },
  { href: "#projects", icon: Images, label: "Projects" },
  { href: "#certifications", icon: Award, label: "Certifications" },
  { href: "#contact", icon: Mail, label: "Contact" },
]

export function Sidebar() {
  return (
    <TooltipProvider>
      <aside className="fixed left-0 top-0 z-50 hidden h-full w-24 flex-col items-center justify-center border-r bg-background/80 backdrop-blur lg:flex xl:w-28">
        <Link href="#home" className="absolute top-6">
          <Image src="/profile.jpg" alt="Felix Joshua" width={48} height={48} className="rounded-full object-cover" />
        </Link>
        <nav className="flex flex-col items-center gap-8">
          {navItems.map((item) => (
            <Tooltip key={item.label}>
              <TooltipTrigger asChild>
                <Link href={item.href} className="text-muted-foreground transition-colors hover:text-primary">
                  <item.icon className="h-6 w-6" />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </nav>
      </aside>
    </TooltipProvider>
  )
}
