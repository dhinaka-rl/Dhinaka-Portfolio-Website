"use client";

import { motion } from "framer-motion";
import { services } from "@/data/portfolio";
import { SectionEyebrow } from "@/components/About";

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow index="05" label="Services" />
        <h2 className="mt-5 font-display text-3xl font-semibold text-paper sm:text-4xl">
          What I can help with
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-teal/50"
            >
              <span className="font-mono text-xs text-indigo">{`0${i + 1}`}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-paper">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-mist">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
