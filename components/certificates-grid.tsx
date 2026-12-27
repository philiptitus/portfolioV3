"use client"

import { motion } from "framer-motion"
import { Certificate } from "@/store/types"

const ease = [0.22, 1, 0.36, 1] as const

interface CertificatesGridProps {
  certificates: Certificate[]
}

export function CertificatesGrid({ certificates }: CertificatesGridProps) {
  if (!certificates.length) return null

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.map((cert, idx) => (
        <motion.a
          key={cert.id}
          href={cert.url || "#"}
          target={cert.url ? "_blank" : undefined}
          rel={cert.url ? "noopener noreferrer" : undefined}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.1, ease }}
          className="lg:col-span-1 group cursor-pointer"
        >
          <div className="flex h-56 flex-col overflow-hidden border-2 border-foreground bg-background p-5 transition-colors group-hover:border-[#ea580c]">
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#ea580c] font-mono">
                CERTIFICATION
              </span>
              <span aria-hidden="true" className="h-2 w-2 bg-[#ea580c]" />
            </div>
            <div className="flex flex-1 flex-col">
              <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-mono">
                {cert.name || "Issuer not listed"}
              </p>
              <h3 className="mt-2 line-clamp-3 text-sm font-mono font-bold leading-relaxed text-foreground">
                {cert.title}
              </h3>
              <time
                dateTime={cert.date || undefined}
                className="mt-auto pt-6 text-xs font-mono text-muted-foreground"
              >
                {cert.date ? new Date(cert.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                }) : "Date not listed"}
              </time>
            </div>
          </div>
        </motion.a>
      ))}
    </div>
  )
}
