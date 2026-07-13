"use client";

import { motion } from "framer-motion";
import { aboutStats, aboutTraits, profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow index="01" label="About" />

        <div className="mt-8 grid grid-cols-1 gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block rounded-full border border-teal/30 bg-teal/10 px-4 py-1 font-mono text-xs text-teal">
              {profile.experienceLevel}
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
              A fresher, building for production from day one.
            </h2>
            <p className="mt-5 max-w-xl text-mist">
              {profile.bio} I approach every project the way a shipped
              product demands &mdash; readable code, sensible architecture,
              and interfaces people actually enjoy using.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {aboutTraits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-white/10 bg-panel px-4 py-2 font-mono text-xs text-paper"
                >
                  {trait}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-1"
          >
            {aboutStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-panel p-6"
              >
                <p className="font-display text-4xl font-semibold text-transparent bg-gradient-to-r from-indigo to-teal bg-clip-text">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-mist">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionEyebrow({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-mist">
      <span className="text-indigo">// {index}</span>
      <span className="h-px w-8 bg-white/20" />
      {label}
    </div>
  );
}
