import { ExternalLink, Github, Images } from "lucide-react"

const projects = [
  {
    number: "01",
    title: "DSS UMKM — Synthetic Demand Forecasting & Inventory DSS",
    description:
      "End-to-end supply and demand forecasting workflow for a strawberry-based UMKM, with model evaluation, 7/14/30-day forecasts, and inventory planning.",
    stack: "Python · XGBoost · Prophet · Streamlit",
    repo: "https://github.com/felixjoshua/dss-umkm",
    previews: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/previewP1-1-l0GC2FJgAy3OUGTDjaNFqlu9r2xao0.jpeg", alt: "DSS UMKM operational summary and forecast dashboard" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/previewP1-2-eyUwwoowKKEyKBdntVCqNUFh5SuPbI.jpeg", alt: "DSS UMKM sales forecasting chart" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/previewP1-3-yoV2UT9KTZLZRtiTpuqP66Q2ZGXsuD.jpeg", alt: "DSS UMKM product and inventory management page" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/previewP1-4-lDYU5XXyIyZTGjkP1FJBHIooJe9XIk.jpeg", alt: "DSS UMKM stock and purchasing recommendations" },
    ],
  },
  {
    number: "02",
    title: "CS SCAN — AI-Powered CV Analyzer & Job Matching",
    description:
      "CV-to-job matching app that extracts resume text, compares skills and semantic similarity, and offers match scores and improvement recommendations.",
    stack: "Next.js · TypeScript · FastAPI · scikit-learn",
    repo: "https://github.com/felixjoshua/cs-scan",
    previews: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-77rUAvfeGzXdWEtJRmveo8gHQh8Z3v.png", alt: "CS SCAN architecture diagram showing CV extraction, backend analysis, embedding and keyword matching, skill gaps, and result generation" },
    ],
  },
  {
    number: "03",
    title: "Crypto Dashboard",
    description:
      "Cryptocurrency market dashboard showing top 50 assets, live prices, 24-hour changes, and market details.",
    stack: "React · Vite · Flask · CoinPaprika API",
    repo: "https://github.com/felixjoshua/crypto-dashboard",
    previews: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/p3-U1EtF2gjf12CiomwkxVpHEvlyezxdV.jpg", alt: "Crypto dashboard listing top 50 cryptocurrencies and market prices" },
    ],
  },
  {
    number: "04",
    title: "IoT Air Quality Monitoring System",
    description:
      "ESP32 prototype measuring air quality, temperature, and humidity, with sensor readings sent over HTTP and visualized in dashboards.",
    stack: "ESP32 · MQ135 · DHT22 · ThingSpeak · Blynk",
    repo: "https://github.com/felixjoshua/air-quality-monitoring-system",
    previews: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/p4-1-1kgoZecFIlAPyPUVteMCyNfdYAcuQc.jpeg", alt: "Air quality monitor with temperature, humidity, and air quality readings" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/p4-2-uFqCoURyAGZcDgaOPjDL3xwLyeKkXo.jpeg", alt: "Air quality monitoring device status and owner view" },
    ],
  },
]

export function ProjectsGallerySection() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <p className="font-pixel text-2xl uppercase text-muted-foreground">Project Gallery</p>
      <h2 id="projects-heading" className="sr-only">Project Gallery</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.number} className={`overflow-hidden rounded-lg border bg-secondary/30 ${project.number === "02" ? "md:col-span-2" : ""}`}>
            <div className="grid grid-cols-2 gap-1 bg-background p-1">
              {project.previews.map((preview, index) => (
                <a
                  key={preview.src}
                  href={preview.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${project.previews.length === 1 ? "col-span-2" : ""}`}
                  aria-label={`Open ${project.title} preview ${index + 1} in a new tab`}
                >
                  <img
                    src={preview.src}
                    alt={preview.alt}
                    loading="lazy"
                    className={`${project.number === "02" ? "h-auto w-full object-contain" : "aspect-[16/10] w-full object-cover object-top"} transition-transform duration-300 hover:scale-[1.03]`}
                  />
                </a>
              ))}
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-primary">PROJECT {project.number}</p>
                  <h3 className="mt-2 text-lg font-bold leading-snug">{project.title}</h3>
                </div>
                <Images aria-hidden="true" className="mt-1 size-5 shrink-0 text-muted-foreground" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <p className="mt-4 text-xs font-medium text-foreground/70">{project.stack}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <a
                  href={project.previews[0].src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View preview <ExternalLink aria-hidden="true" className="size-4" />
                </a>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} repository on GitHub`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  GitHub repo <Github aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
