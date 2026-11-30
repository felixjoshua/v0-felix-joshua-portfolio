import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    role: "Social Media & Content Lead",
    company: "@SolGenZ (Closed)",
    period: "Aug 2024 – Oct 2024",
  },
  {
    role: "IT Support (Intern)",
    company: "PT. JEVANS PUTRA MANDIRI",
    period: "Mar 2024 – May 2024",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience">
      <p className="font-pixel text-2xl uppercase text-muted-foreground">Work Experience</p>
      <div className="mt-6 grid gap-6">
        {experiences.map((exp) => (
          <Card key={exp.company} className="bg-secondary/30 border-l-4 border-primary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold">{exp.role}</CardTitle>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Briefcase className="h-4 w-4" />
                <span>{exp.company}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{exp.period}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
