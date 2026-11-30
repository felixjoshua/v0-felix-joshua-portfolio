export function ContactSection() {
  return (
    <section id="contact" className="pb-16 md:pb-24">
      <div className="rounded-lg border-2 border-dashed border-border p-8 text-center transition-all hover:border-primary hover:bg-secondary/20">
        <p className="font-pixel text-2xl uppercase text-muted-foreground">Get in touch</p>
        <div className="mt-4">
          <a
            href="mailto:felixjoshua27@gmail.com"
            className="font-pixel text-2xl md:text-3xl text-foreground transition-colors hover:text-primary"
          >
            felixjoshua27@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
