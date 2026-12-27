"use client"

import { motion } from "framer-motion"
import { Blog } from "@/store/types"
import { BlogsShowcase } from "@/components/blogs-showcase"
import { SectionErrorState, SectionLoadingHint } from "@/components/home-section-state"

const ease = [0.22, 1, 0.36, 1] as const

/* ── blinking cursor indicator ── */
function BlinkDot() {
  return <span className="inline-block h-2 w-2 bg-[#ea580c] animate-blink" />
}

interface BlogsSectionProps {
  blogs?: Blog[]
  loading: boolean
  error: boolean
  waking: boolean
  onRetry: () => void
  onBlogClick?: (blog: Blog) => void
}

function BlogSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="flex min-h-[22rem] animate-pulse flex-col border-2 border-foreground">
          <div className="h-40 bg-foreground/10" />
          <div className="flex-1 space-y-3 p-4">
            <div className="h-3 w-1/3 bg-foreground/10" />
            <div className="h-4 w-full bg-foreground/10" />
            <div className="h-4 w-5/6 bg-foreground/10" />
            <div className="mt-4 h-3 w-1/4 bg-foreground/10" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function BlogsSection({
  blogs = [],
  loading,
  error,
  waking,
  onRetry,
  onBlogClick,
}: BlogsSectionProps) {
  return (
    <section id="blog" className="w-full border-t-2 border-foreground px-6 py-20 lg:px-12">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
          {"// SECTION: BLOG"}
        </span>
        <div className="flex-1 border-t border-border" />
        <BlinkDot />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
          06
        </span>
      </motion.div>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="mb-12"
      >
        <h2 className="text-2xl lg:text-3xl font-mono font-bold tracking-tight uppercase text-foreground text-balance mb-3">
          Technical Insights & <span className="text-[#ea580c]">Articles</span>
        </h2>
        <p className="text-xs lg:text-sm font-mono text-muted-foreground leading-relaxed max-w-2xl">
          Deep dives into cloud infrastructure, machine learning, and full-stack development. Sharing knowledge and best practices from building production systems.
        </p>
      </motion.div>

      {loading ? (
        <>
          <BlogSkeleton />
          <SectionLoadingHint waking={waking} message="Finding the latest articles for you…" />
        </>
      ) : error ? (
        <SectionErrorState section="articles" onRetry={onRetry} />
      ) : blogs.length ? (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease }}
        >
          <BlogsShowcase blogs={blogs} onBlogClick={onBlogClick} />
        </motion.div>
      ) : (
        <p className="border border-foreground/30 p-5 text-sm font-mono text-muted-foreground">
          New articles are coming soon.
        </p>
      )}
    </section>
  )
}

