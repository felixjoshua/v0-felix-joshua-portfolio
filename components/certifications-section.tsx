import { ArrowUpRight, Award, ChevronDown } from "lucide-react"

const binanceCertificate = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/felix_binance-cq5jM8GMfUYfJegnvgYfUlWxcFwe7C.png"

const certifications = [
  {
    title: "Dev3Pack × Solana Rust Bootcamp",
    issuer: "Running from November 2 to 27, 2026 · Certificate (coming soon)",
    link: null,
  },
  {
    title: "Binance Academy — DeFi Deep Dive",
    issuer: "Binance Academy",
    link: binanceCertificate,
    image: binanceCertificate,
  },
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
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {certifications.map((cert) => {
          if (cert.image) {
            return (
              <details key={cert.title} className="group rounded-lg border bg-secondary/30 open:md:col-span-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-3">
                    <Award aria-hidden="true" className="size-8 shrink-0 text-primary" />
                    <span>
                      <span className="block text-lg font-bold text-foreground">{cert.title}</span>
                      <span className="block text-sm text-muted-foreground">{cert.issuer}</span>
                    </span>
                  </span>
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t p-4 sm:p-5">
                  <a href={cert.image} target="_blank" rel="noopener noreferrer" aria-label="Open full Binance Academy certificate in a new tab">
                    <img
                      src={cert.image}
                      alt="Binance Academy certificate of completion for DeFi Deep Dive, awarded to Felix Joshua Paulus"
                      loading="lazy"
                      className="mx-auto block max-h-[70vh] w-full rounded-md object-contain"
                    />
                  </a>
                </div>
              </details>
            )
          }

          const content = (
            <>
              <Award aria-hidden="true" className="mb-3 size-8 text-primary" />
              <h3 className="text-lg font-bold text-foreground">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              {cert.link && <ArrowUpRight aria-hidden="true" className="absolute right-5 top-5 size-5 text-muted-foreground transition-transform group-hover:rotate-45 group-hover:text-primary" />}
            </>
          )

          return cert.link ? (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-lg border bg-secondary/30 p-5 transition-colors hover:border-primary/50 hover:bg-secondary/60"
              aria-label={`View ${cert.title} certificate`}
            >
              {content}
            </a>
          ) : (
            <div key={cert.title} className="relative overflow-hidden rounded-lg border bg-secondary/30 p-5">
              {content}
            </div>
          )
        })}
      </div>
    </section>
  )
}
