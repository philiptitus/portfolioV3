"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { TerminalCard } from "@/components/bento/terminal-card"

export function ContactSection() {
  return (
    <section id="contact" className="w-full border-t-2 border-foreground px-6 py-20 lg:px-12">
      <div className="mb-8 flex items-center gap-4">
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
          {"// SECTION: GET_IN_TOUCH"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">07</span>
      </div>

      <div className="grid grid-cols-1 border-2 border-foreground lg:grid-cols-2">
        <div className="h-[480px] border-b-2 border-foreground lg:border-b-0 lg:border-r-2">
          <TerminalCard />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center p-6 lg:p-10"
        >
          <p className="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-[#ea580c]">
            Let&apos;s build something useful
          </p>
          <h2 className="text-2xl font-mono font-bold uppercase tracking-tight lg:text-3xl">
            Have a project in mind?
          </h2>
          <p className="mt-4 max-w-md text-sm font-mono leading-relaxed text-muted-foreground">
            Talk with Philip&apos;s inline assistant or get in touch directly about a project, consultation, or collaboration.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex w-fit items-center gap-3 bg-foreground px-5 py-3 text-xs font-mono uppercase tracking-widest text-background transition-colors hover:bg-[#ea580c]"
          >
            Contact Philip <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
