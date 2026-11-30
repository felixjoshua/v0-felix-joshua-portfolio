import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    role: "Machine Learning Developer Intern",
    company: "Universitas Pertamina | UPeraisal Internal PKM Program",
    location: "South Jakarta",
    period: "Apr 2026 – Sep 2026",
  },
  {
    role: "Data Science & Generative AI Intern",
    company: "PT Mitra Talenta Group (Celerates)",
    location: "South Jakarta · Remote",
    period: "Sep 2025 – Dec 2025",
  },
  {
    role: "X Research Analyst & Content Lead",
    company: "SolGenZ | Australia-based Solana Web3 Project (Closed)",
    location: "Remote · Contract",
    period: "Aug 2024 – Oct 2024",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience">
      <p className="font-pixel text-2xl uppercase text-muted-foreground">Work Experience</p>
      <div className="mt-6 grid gap-6">
        {experiences.map((exp) => (
          <Card key={exp.company} className="border-l-4 border-primary bg-secondary/30">
            <CardHeader className="flex flex-col gap-2 pb-2 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-xl font-bold">{exp.company}</CardTitle>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Briefcase className="h-4 w-4 shrink-0" />
                <span>{exp.period}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{exp.role}</p>
              <p className="mt-1 text-sm text-muted-foreground">{exp.location}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
