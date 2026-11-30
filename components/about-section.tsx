export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <h2 id="about-heading" className="font-pixel text-2xl uppercase text-muted-foreground">About Me</h2>
      <div className="mt-4 space-y-4 text-base text-foreground/80 leading-relaxed">
        <p>
          Computer Science graduate from Universitas Pertamina with practical experience in machine learning, data science,
          and backend application development. Interested in applying AI and Generative AI to practical problems, building
          reliable backend systems, and exploring blockchain technologies.
        </p>
      </div>
      <div className="mt-8 overflow-hidden rounded-lg border bg-secondary/30">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <h2 className="text-lg font-semibold">Curriculum Vitae</h2>
          <a
            href="https://blobs.vusercontent.net/blob/Felix_Joshua_Paulus_CV-ATS-ENG-gSaDIThKVt4JwNN0982n8yID7vJTPW.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary hover:underline"
          >
            Open CV in a new tab
          </a>
        </div>
        <iframe
          src="https://blobs.vusercontent.net/blob/Felix_Joshua_Paulus_CV-ATS-ENG-gSaDIThKVt4JwNN0982n8yID7vJTPW.pdf#view=FitH"
          title="Felix Joshua Paulus CV preview"
          className="h-[560px] w-full bg-background"
        />
      </div>
    </section>
  )
}
