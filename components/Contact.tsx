"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { SectionEyebrow } from "@/components/About";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-blueprint-grid opacity-40" />
      <div className="absolute inset-0 bg-radial-fade" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="flex justify-center">
          <SectionEyebrow index="06" label="Contact" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-display text-3xl font-semibold leading-tight text-paper sm:text-5xl"
        >
          {profile.contactCta}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="mailto:hello@dhinakar.dev"
            className="rounded-full bg-gradient-to-r from-indigo to-teal px-8 py-3.5 text-sm font-semibold text-ink shadow-glow-indigo transition-transform hover:scale-105 active:scale-95"
          >
            Say Hello
          </a>
          <a
            href="#"
            className="rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-amber hover:text-amber"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
