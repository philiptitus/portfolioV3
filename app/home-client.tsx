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
import { useHomeDashboard } from "@/hooks/use-home-dashboard"
import { Blog, Certificate, Job, Portfolio } from "@/store/types"

export default function HomeClient() {
  const dashboard = useHomeDashboard()
  const homepageProjects = dashboard.data?.portfolio.slice(0, 5) ?? []
  const homepageExperience = dashboard.data?.jobs.slice(0, 5) ?? []
  const homepageCertificates = dashboard.data?.certificates.slice(0, 5) ?? []
  const homepageBlogs = dashboard.data?.blogs.slice(0, 5) ?? []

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
          loading={dashboard.loading}
          error={dashboard.error}
          waking={dashboard.waking}
          onRetry={dashboard.retry}
          onPortfolioClick={handleOpenProjectDetail}
        />
        <ExperienceSection
          jobs={homepageExperience}
          loading={dashboard.loading}
          error={dashboard.error}
          waking={dashboard.waking}
          onRetry={dashboard.retry}
          onJobClick={handleOpenJobDetail}
        />
        <TechStackSection />
        <CertificatesSection
          certificates={homepageCertificates}
          projectCount={dashboard.data === null ? null : homepageProjects.length}
          loading={dashboard.loading}
          error={dashboard.error}
          waking={dashboard.waking}
          onRetry={dashboard.retry}
        />
        <BlogsSection
          blogs={homepageBlogs}
          loading={dashboard.loading}
          error={dashboard.error}
          waking={dashboard.waking}
          onRetry={dashboard.retry}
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
