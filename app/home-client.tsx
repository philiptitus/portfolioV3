"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeatureGrid } from "@/components/feature-grid"
import { CertificatesSection } from "@/components/certificates-section"
import { BlogsSection } from "@/components/blogs-section"
import { ExperienceSection } from "@/components/experience-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { SlideOver } from "@/components/slide-over"
import { ExperienceDetail } from "@/components/details/experience-detail"
import { PortfolioDetail } from "@/components/details/portfolio-detail"
import { BlogDetail } from "@/components/details/blog-detail"
import { API_ENDPOINTS } from "@/store/constants"
import { useHomeSection } from "@/hooks/use-home-section"
import { Blog, Certificate, Job, Portfolio } from "@/store/types"

export default function HomeClient() {
  const projects = useHomeSection<Portfolio>(API_ENDPOINTS.PORTFOLIOS)
  const experience = useHomeSection<Job>(API_ENDPOINTS.JOBS)
  const certificates = useHomeSection<Certificate>(API_ENDPOINTS.CERTIFICATES)
  const blogs = useHomeSection<Blog>(API_ENDPOINTS.BLOGS)

  const homepageProjects = projects.data?.slice(0, 5) ?? []
  const homepageExperience = experience.data?.slice(0, 5) ?? []
  const homepageCertificates = certificates.data?.slice(0, 5) ?? []
  const homepageBlogs = blogs.data?.slice(0, 5) ?? []

  const [selectedJobId, setSelectedJobId] = useState<number | null>(null)
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null)
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(null)

  const handleOpenJobDetail = (job: Job) => {
    setSelectedJobId(job.id)
  }

  const handleOpenProjectDetail = (project: Portfolio) => {
    setSelectedProjectSlug(project.slug)
  }

  const handleOpenBlogDetail = (blog: Blog) => {
    setSelectedBlogSlug(blog.slug)
  }

  const handleCloseDetail = () => {
    setSelectedJobId(null)
    setSelectedProjectSlug(null)
    setSelectedBlogSlug(null)
  }

  return (
    <div className="min-h-screen dot-grid-bg">
      <Navbar />
      <main>
        <HeroSection />
        <FeatureGrid
          projects={homepageProjects}
          loading={projects.loading}
          error={projects.error}
          waking={projects.waking}
          onRetry={projects.retry}
          onPortfolioClick={handleOpenProjectDetail}
        />
        <ExperienceSection
          jobs={homepageExperience}
          loading={experience.loading}
          error={experience.error}
          waking={experience.waking}
          onRetry={experience.retry}
          onJobClick={handleOpenJobDetail}
        />
        <TechStackSection />
        <CertificatesSection
          certificates={homepageCertificates}
          projectCount={projects.data === null ? null : homepageProjects.length}
          loading={certificates.loading}
          error={certificates.error}
          waking={certificates.waking}
          onRetry={certificates.retry}
        />
        <BlogsSection
          blogs={homepageBlogs}
          loading={blogs.loading}
          error={blogs.error}
          waking={blogs.waking}
          onRetry={blogs.retry}
          onBlogClick={handleOpenBlogDetail}
        />
        <ContactSection />
      </main>
      <Footer />

      {/* Job Detail Slide-Over */}
      <SlideOver
        isOpen={selectedJobId !== null}
        onClose={handleCloseDetail}
        title="Job Details"
      >
        {selectedJobId && <ExperienceDetail id={selectedJobId} />}
      </SlideOver>

      {/* Portfolio Detail Slide-Over */}
      <SlideOver
        isOpen={selectedProjectSlug !== null}
        onClose={handleCloseDetail}
        title="Project Details"
      >
        {selectedProjectSlug && <PortfolioDetail slug={selectedProjectSlug} />}
      </SlideOver>

      {/* Blog Detail Slide-Over */}
      <SlideOver
        isOpen={selectedBlogSlug !== null}
        onClose={handleCloseDetail}
        title="Article Details"
      >
        {selectedBlogSlug && <BlogDetail slug={selectedBlogSlug} />}
      </SlideOver>
    </div>
  )
}
