"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { SectionEyebrow } from "@/components/About";

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-panel/30 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow index="02" label="Skills" />
        <h2 className="mt-5 font-display text-3xl font-semibold text-paper sm:text-4xl">
          The stack I build with
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-indigo/50"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-paper">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-indigo">
                  {category.eyebrow}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-ink px-3 py-1.5 font-mono text-xs text-mist transition-colors group-hover:text-teal"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
