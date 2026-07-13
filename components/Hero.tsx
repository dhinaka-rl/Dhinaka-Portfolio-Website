"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, heroFloatingTech, heroStats } from "@/data/portfolio";

const StackScene = dynamic(() => import("@/components/StackScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-3 w-3 animate-ping rounded-full bg-indigo" />
    </div>
  ),
});

const BADGE_POSITIONS = [
  "left-[4%] top-[12%]",
  "left-[85%] top-[8%]",
  "left-[10%] top-[78%]",
  "left-[80%] top-[70%]",
  "left-[2%] top-[46%]",
  "left-[90%] top-[42%]",
  "left-[22%] top-[4%]",
  "left-[68%] top-[92%]",
  "left-[46%] top-[6%]",
  "left-[30%] top-[90%]",
  "left-[92%] top-[20%]",
  "left-[6%] top-[92%]",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative w-full min-h-screen bg-black"
    >
      <div className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28 w-full">
        
        {/* இங்க தான் வீடியோவுக்குப் பதில் உங்க புதிய இமேஜ் ஆட் செய்யப்பட்டுள்ளது */}
        <img
          src="/images/developer-bg.png" 
          alt="Full Stack Developer"
          className="absolute inset-0 z-0 w-full h-full object-cover bg-black opacity-30"
        />

        <div className="absolute inset-0 bg-blueprint-grid z-10 opacity-30" />
        <div className="absolute inset-0 bg-radial-fade z-10" />

        <div className="pointer-events-none absolute inset-0 hidden lg:block z-20">
          {heroFloatingTech.map((tech, i) => (
            <span
              key={tech}
              className={`absolute ${BADGE_POSITIONS[i % BADGE_POSITIONS.length]} animate-float rounded-full border border-white/10 bg-panel/70 px-3 py-1 font-mono text-[11px] text-mist backdrop-blur-sm`}
              style={{ animationDelay: `${i * 0.35}s` }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 z-20">
          <div>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-6xl lg:text-7xl">
              Hi, I&apos;m
              <span className="block bg-gradient-to-r from-indigo via-teal to-amber bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <div className="mt-5 h-9 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={profile.roles[roleIndex]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="font-mono text-xl font-medium text-mist sm:text-2xl"
                >
                  <span className="text-indigo"></span> {profile.roles[roleIndex]}
                  <span className="ml-1 animate-blink text-teal">|</span>
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-indigo to-teal px-7 py-3 text-sm font-semibold text-ink shadow-glow-indigo transition-transform hover:scale-105 active:scale-95"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-paper transition-colors hover:border-teal hover:text-teal"
              >
                Get In Touch
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-semibold text-paper sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-mist">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[360px] sm:h-[440px] lg:h-[520px]">
            <StackScene />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-mist z-20">
          <span className="font-mono text-[10px] uppercase tracking-[0.5em]">
            Scroll
          </span>
          <span className="h-8 w-px bg-gradient-to-b from-teal to-transparent" />
        </div>
      </div>
    </section>
  );
}
