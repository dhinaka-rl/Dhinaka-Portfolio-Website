"use client";

import { motion } from "framer-motion";
import { journey } from "@/data/portfolio";
import { SectionEyebrow } from "@/components/About";

export default function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionEyebrow index="03" label="Journey" />
        <h2 className="mt-5 font-display text-3xl font-semibold text-paper sm:text-4xl">
          Where I&apos;m starting from
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl border border-white/10 bg-panel p-8 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-paper sm:text-2xl">
              {journey.role}
            </h3>
            <span className="rounded-full border border-teal/30 bg-teal/10 px-4 py-1 font-mono text-xs text-teal">
              {journey.level}
            </span>
          </div>

          <ul className="mt-8 space-y-4">
            {journey.responsibilities.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="flex items-start gap-3 text-sm text-mist sm:text-base"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo to-teal" />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
