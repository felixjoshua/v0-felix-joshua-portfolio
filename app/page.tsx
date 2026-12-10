import { Sidebar } from "@/components/sidebar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { ProjectsGallerySection } from "@/components/projects-gallery-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ContactSection } from "@/components/contact-section"
import { CVCTA, ProjectsCTA } from "@/components/projects-cta"
import { ArticlesCTA } from "@/components/articles-cta"

export default function PortfolioPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 lg:pl-24 xl:pl-28">
        <div className="container mx-auto flex max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Main Content Column */}
          <div className="w-full lg:w-2/3 xl:w-3/4 lg:pr-12 space-y-24 md:space-y-32">
            <HeroSection />
            <AboutSection />
            <ExperienceSection />
            <ProjectsGallerySection />
            <CertificationsSection />
            <ContactSection />
            <aside aria-label="More links" className="flex flex-col gap-6 lg:hidden">
              <ProjectsCTA />
              <CVCTA />
              <ArticlesCTA />
            </aside>
          </div>

          {/* Right Sidebar for CTA */}
          <aside className="hidden lg:block lg:w-1/3 xl:w-1/4 sticky top-12 h-screen">
            <div className="space-y-8">
              <ProjectsCTA />
              <CVCTA />
              <ArticlesCTA />
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
