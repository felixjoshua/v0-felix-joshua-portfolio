import { ArrowUpRight, Award } from "lucide-react"

const certifications = [
  {
    title: "The Web Developer Bootcamp 2025",
    issuer: "Colt Steele, Udemy",
    link: "https://ude.my/UC-a26426b5-f815-4ffb-80f0-85ec166ab0ff",
  },
  {
    title: "100 Days of Code: The Complete Python Pro Bootcamp",
    issuer: "Dr. Angela Yu, Udemy",
    link: "https://ude.my/UC-b0492637-5154-49a0-b399-3d1432526143",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications">
      <p className="font-pixel text-2xl uppercase text-muted-foreground">Certifications</p>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {certifications.map((cert) => (
          <a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-lg border bg-secondary/30 p-5 transition-all hover:bg-secondary/60 hover:border-primary/50"
          >
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-primary/10 transition-all duration-300 group-hover:scale-[10]"></div>
            <div className="relative z-10">
              <Award className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-lg font-bold text-foreground">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-muted-foreground transition-transform group-hover:text-primary group-hover:rotate-45" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
