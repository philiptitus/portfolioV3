"use client"

import { motion } from "framer-motion"
import { CertificatesGrid } from "@/components/certificates-grid"
import { SectionErrorState, SectionLoadingHint } from "@/components/home-section-state"
import { Certificate } from "@/store/types"

const ease = [0.22, 1, 0.36, 1] as const

function BlinkDot() {
  return <span className="inline-block h-2 w-2 bg-[#ea580c] animate-blink" />
}

function StatBlock({ label, value, index }: { label: string; value: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: 0.15 + index * 0.08, duration: 0.5, ease }}
      className="flex flex-col gap-1 border-2 border-foreground px-4 py-3"
    >
      <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
        {label}
      </span>
      <span className="text-xl lg:text-2xl font-mono font-bold tracking-tight">{value}</span>
    </motion.div>
  )
}

interface CertificatesSectionProps {
  certificates: Certificate[]
  projectCount: number | null
  loading: boolean
  error: boolean
  waking: boolean
  onRetry: () => void
}

function CertificateSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="h-56 animate-pulse border-2 border-foreground bg-foreground/5" />
      ))}
    </div>
  )
}

export function CertificatesSection({
  certificates,
  projectCount,
  loading,
  error,
  waking,
  onRetry,
}: CertificatesSectionProps) {
  const stats = [
    { label: "PROJECTS_COMPLETED", value: projectCount === null ? "—" : String(projectCount) },
    { label: "CERTIFICATIONS", value: loading || error ? "—" : String(certificates.length) },
    { label: "GITHUB_CONTRIBUTIONS", value: "2400+" },
    { label: "EXPERIENCE", value: "5+ YRS" },
  ]

  return (
    <section id="certifications" className="w-full px-6 py-20 lg:px-12">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="mb-8 flex items-center gap-4"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
          {"// SECTION: CERTIFICATIONS"}
        </span>
        <div className="flex-1 border-t border-border" />
        <BlinkDot />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">05</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="border-2 border-foreground p-6 lg:p-8"
      >
        <div className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-mono font-bold tracking-tight uppercase text-balance">
            Professional<br /><span className="text-[#ea580c]">Certifications</span>
          </h2>
          <p className="mt-3 max-w-md text-xs lg:text-sm font-mono text-muted-foreground">
            Industry-recognized credentials across cloud platforms, AI/ML, and infrastructure.
          </p>
        </div>

        {loading ? (
          <>
            <CertificateSkeleton />
            <SectionLoadingHint waking={waking} message="Lining up Philip’s certifications…" />
          </>
        ) : error ? (
          <SectionErrorState section="certifications" onRetry={onRetry} />
        ) : certificates.length ? (
          <CertificatesGrid certificates={certificates} />
        ) : (
          <p className="border border-foreground/30 p-5 text-sm font-mono text-muted-foreground">
            Certifications are being updated.
          </p>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5, ease }}
          className="mt-8 grid grid-cols-2 gap-4 border-t-2 border-foreground pt-8 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <StatBlock key={stat.label} {...stat} index={index} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
