"use client";

import { motion } from "framer-motion";
import { projects, type Project } from "@/data/portfolio";
import { SectionEyebrow } from "@/components/About";

const ACCENT_MAP: Record<Project["accent"], string> = {
  indigo: "from-indigo/40 via-indigo/10 to-transparent",
  teal: "from-teal/40 via-teal/10 to-transparent",
  amber: "from-amber/40 via-amber/10 to-transparent",
};

const ACCENT_TEXT: Record<Project["accent"], string> = {
  indigo: "text-indigo",
  teal: "text-teal",
  amber: "text-amber",
};

function ProjectThumb({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className={`relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${ACCENT_MAP[project.accent]} bg-ink`}
    >
      <div className="absolute inset-0 bg-blueprint-grid opacity-40" />
      <span
        className={`relative font-mono text-4xl font-semibold opacity-80 ${ACCENT_TEXT[project.accent]}`}
      >
        {`0${index + 1}`}
      </span>
      <span className="absolute bottom-3 right-4 font-mono text-[10px] text-mist">
        {"</>"}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-panel/30 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow index="04" label="Projects" />
        <h2 className="mt-5 font-display text-3xl font-semibold text-paper sm:text-4xl">
          Things I&apos;ve built
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
              className="group rounded-2xl border border-white/10 bg-panel p-5 transition-colors hover:border-indigo/50"
            >
              <ProjectThumb project={project} index={i} />
              <h3 className="mt-5 font-display text-lg font-semibold text-paper">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-teal">{project.stack}</p>
              <p className="mt-3 text-sm text-mist">{project.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
