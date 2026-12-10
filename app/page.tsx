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
      <main className="min-w-0 flex-1 lg:pl-24 xl:pl-28">
        <div className="container mx-auto flex max-w-7xl gap-3 px-4 py-12 sm:gap-0 sm:px-6 lg:px-8">
          {/* Main Content Column */}
          <div className="min-w-0 w-[57%] sm:w-full lg:w-2/3 xl:w-3/4 lg:pr-12 space-y-24 md:space-y-32">
            <HeroSection />
            <aside aria-label="More links" className="hidden flex-col gap-6 sm:flex lg:hidden">
              <ProjectsCTA />
              <CVCTA />
              <ArticlesCTA />
            </aside>
            <AboutSection />
            <ExperienceSection />
            <ProjectsGallerySection />
            <CertificationsSection />
            <ContactSection />
          </div>

          {/* Right Sidebar for CTA */}
          <aside aria-label="More links" className="sticky top-4 h-fit max-h-[calc(100vh-2rem)] w-[43%] min-w-0 overflow-y-auto sm:hidden lg:block lg:top-12 lg:h-screen lg:max-h-none lg:w-1/3 lg:overflow-visible xl:w-1/4">
            <div className="flex flex-col gap-4 lg:gap-8 max-lg:[&_.rounded-lg>div:first-child]:p-2 max-lg:[&_.rounded-lg>div:last-child]:p-2 max-lg:[&_.rounded-lg>div:last-child]:pt-0 max-lg:[&_a]:h-auto max-lg:[&_a]:min-h-10 max-lg:[&_a]:whitespace-normal max-lg:[&_a]:px-1 max-lg:[&_a]:py-2 max-lg:[&_a]:text-center max-lg:[&_a]:text-sm max-lg:[&_a_svg]:shrink-0">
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
