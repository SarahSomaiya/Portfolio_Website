import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { ExperienceConfig, ExperienceId } from "../experienceConfig";
import { ExperienceEnvironmentBackdrop } from "./ExperienceEnvironmentBackdrop";
import { ExperienceContribution } from "./ExperienceContribution";
import { FloatingExperienceTechStack } from "./FloatingExperienceTechStack";
import { ExperienceNavigation } from "./ExperienceNavigation";

interface ExperienceDetailEnvironmentProps {
  experience: ExperienceConfig;
  onBack: () => void;
  onSelect: (id: ExperienceId) => void;
  reducedMotion: boolean;
}

export const ExperienceDetailEnvironment: React.FC<ExperienceDetailEnvironmentProps> = ({
  experience,
  onBack,
  onSelect,
  reducedMotion,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [experience.id]);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#05040B] text-slate-100">
      {/* Themed Atmospheric Glow Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background: `radial-gradient(ellipse at 22% 16%, ${experience.glowRgba}, transparent 55%), radial-gradient(ellipse at 82% 76%, ${experience.secondaryHex}1A, transparent 55%)`,
        }}
      />

      {/* Sticky Top Chapter Bar */}
      <div className="relative z-20 flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#070510]/88 px-5 py-3 backdrop-blur-xl sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-200 transition hover:border-white/35 hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-400/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO EXPERIENCE</span>
        </button>

        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: experience.accentHex,
              boxShadow: `0 0 8px ${experience.accentHex}`,
            }}
          />
          <span className="hidden sm:inline text-slate-400">
            {experience.themeTitle} ·
          </span>
          <span style={{ color: experience.accentHex }}>{experience.company}</span>
        </div>
      </div>

      {/* Scrollable Chapter Content */}
      <div ref={scrollRef} className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-5xl space-y-8 px-5 py-7 sm:px-8 sm:py-9"
        >
          {/* HERO */}
          <section className="grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3.5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{
                    borderColor: `${experience.accentHex}55`,
                    backgroundColor: `${experience.accentHex}1A`,
                    color: experience.accentHex,
                  }}
                  className="rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase"
                >
                  {experience.themeTitle}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {experience.mode} · {experience.duration}
                </span>
              </div>

              <h1 className="font-jakarta text-2xl font-bold leading-tight text-white sm:text-4xl">
                {experience.company}
              </h1>

              <div
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: experience.secondaryHex }}
              >
                {experience.role}
              </div>

              <p className="text-sm leading-relaxed text-slate-300">{experience.intro}</p>
            </div>

            <div className="h-56 sm:h-60 lg:col-span-6">
              <ExperienceEnvironmentBackdrop
                experienceId={experience.id}
                reducedMotion={reducedMotion}
              />
            </div>
          </section>

          {/* TECHNICAL CONTRIBUTIONS */}
          <section className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: experience.accentHex }}
              >
                Technical Contributions
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Click any item to expand architecture notes
              </span>
            </div>

            <div className="space-y-3">
              {experience.contributions.map((item, idx) => (
                <ExperienceContribution
                  key={item.number}
                  item={item}
                  index={idx}
                  accentHex={experience.accentHex}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </section>

          {/* FLOATING TECHNOLOGY ECOSYSTEM */}
          <section className="border-t border-white/10 pt-6">
            <FloatingExperienceTechStack
              technologies={experience.technologies}
              accentHex={experience.accentHex}
              secondaryHex={experience.secondaryHex}
              reducedMotion={reducedMotion}
            />
          </section>

          {/* KEY LEARNING */}
          <section className="rounded-2xl border border-white/10 bg-black/35 p-5">
            <div
              className="font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: experience.secondaryHex }}
            >
              Key Engineering Learning
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-200">
              {experience.keyLearning.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: experience.accentHex }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* NAVIGATION */}
          <ExperienceNavigation
            experience={experience}
            onBack={onBack}
            onSelect={onSelect}
          />
        </motion.div>
      </div>
    </div>
  );
};
