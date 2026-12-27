"use client"

import { PortfolioShowcase } from "@/components/portfolio-showcase"
import { motion } from "framer-motion"
import { Portfolio } from "@/store/types"
import { SectionErrorState, SectionLoadingHint } from "@/components/home-section-state"

const ease = [0.22, 1, 0.36, 1] as const

interface FeatureGridProps {
  projects: Portfolio[]
  loading: boolean
  error: boolean
  waking: boolean
  onRetry: () => void
  onPortfolioClick?: (project: Portfolio) => void
}

function ProjectStats({ projects }: { projects: Portfolio[] | null }) {
  const stats = [
    { label: "Projects", value: projects ? String(projects.length) : "—" },
    { label: "Featured", value: projects ? String(projects.filter((project) => project.featured).length) : "—" },
    { label: "Live", value: projects ? String(projects.filter((project) => project.is_live).length) : "—" },
  ]

  return (
    <div className="mt-6 grid grid-cols-3 gap-4 border-2 border-foreground p-4 text-center">
      {stats.map((stat) => (
        <div key={stat.label}>
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">{stat.label}</p>
          <p className="text-2xl font-mono font-bold text-foreground">{stat.value}</p>
        </div>
      ))}
    </div>
  )
}

function ProjectSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2" aria-hidden="true">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="h-64 animate-pulse border-2 border-foreground bg-foreground/5" />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3" aria-hidden="true">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-64 animate-pulse border-2 border-foreground bg-foreground/5" />
        ))}
      </div>
      <ProjectStats projects={null} />
    </>
  )
}

export function FeatureGrid({
  projects,
  loading,
  error,
  waking,
  onRetry,
  onPortfolioClick,
}: FeatureGridProps) {
  return (
    <section id="projects" className="w-full px-6 py-20 lg:px-12">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          {"// SECTION: PROJECTS"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">02</span>
      </motion.div>

      <div className="mb-8">
        <h2 className="text-2xl lg:text-3xl font-mono font-bold uppercase tracking-tight">
          Selected <span className="text-[#ea580c]">Projects</span>
        </h2>
        <p className="mt-3 max-w-xl text-xs lg:text-sm font-mono text-muted-foreground">
          A selection of products, platforms, and experiments built to solve real problems.
        </p>
      </div>

      {/* Project data */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="mb-12"
      >
        {loading ? (
          <>
            <ProjectSkeleton />
            <SectionLoadingHint waking={waking} message="Gathering the latest project highlights…" />
          </>
        ) : error ? (
          <>
            <SectionErrorState section="projects" onRetry={onRetry} />
            <ProjectStats projects={null} />
          </>
        ) : (
          <PortfolioShowcase projects={projects} onProjectClick={onPortfolioClick} />
        )}
      </motion.div>
    </section>
  )
}
