import React from "react";
import { motion } from "framer-motion";

export const ExperienceHero: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  return (
    <motion.header
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="relative border-b border-violet-300/15 pb-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-violet-300/90">
        <span>Career Archive</span>
        <span className="text-cyan-300/80">2025 – 2026 · 3 Chapters</span>
      </div>

      <h1 className="mt-4 font-jakarta text-3xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl">
        BEHIND THE BUILDS.
        <br />
        <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent">
          THE EXPERIENCE.
        </span>
      </h1>

      <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-300 sm:text-[13px]">
        A JOURNEY THROUGH AI ENGINEERING &amp; DEVELOPMENT.
      </p>
    </motion.header>
  );
};
