"use client"

import { motion } from "framer-motion"

const stackGroups = [
  {
    name: "Backend",
    tools: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Redis"],
  },
  {
    name: "Cloud / DevOps",
    tools: ["Google Cloud Run", "AWS", "Docker", "Terraform", "GitHub Actions"],
  },
  {
    name: "AI",
    tools: ["Google Gemini API", "TensorFlow", "PyTorch", "scikit-learn"],
  },
  {
    name: "Frontend",
    tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
]

export function TechStackSection() {
  return (
    <section id="stack" className="w-full border-t-2 border-foreground px-6 py-20 lg:px-12">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex items-center gap-4"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
          {"// SECTION: TECHNICAL_STACK"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">04</span>
      </motion.div>

      <div className="mb-8">
        <h2 className="text-2xl lg:text-3xl font-mono font-bold tracking-tight uppercase">
          Tools of the <span className="text-[#ea580c]">trade</span>
        </h2>
        <p className="mt-3 max-w-xl text-xs lg:text-sm font-mono text-muted-foreground">
          A focused toolkit for building reliable products, intelligent systems, and cloud infrastructure.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {stackGroups.map((group) => (
          <section key={group.name} className="border-2 border-foreground p-5">
            <h3 className="mb-4 border-b border-foreground/30 pb-3 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ea580c]">
              {group.name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <li
                  key={tool}
                  className="border border-foreground/40 px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-foreground"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}
