import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Cpu, ScatterChart } from "lucide-react";
import { ExperienceConfig, ExperienceId } from "../experienceConfig";

interface ExperienceCardProps {
  exp: ExperienceConfig;
  index: number;
  isLastVisited: boolean;
  onSelect: (id: ExperienceId) => void;
  reducedMotion: boolean;
}

function renderExperienceSymbol(id: ExperienceId, color: string) {
  switch (id) {
    case "rag-genesis":
      return <Cpu className="h-5 w-5" style={{ color }} />;
    case "asklumenai":
      return <BookOpen className="h-5 w-5" style={{ color }} />;
    case "onestop":
      return <ScatterChart className="h-5 w-5" style={{ color }} />;
  }
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  exp,
  index,
  isLastVisited,
  onSelect,
  reducedMotion,
}) => {
  const [hovered, setHovered] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const isOdd = index % 2 === 1;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: reducedMotion ? 0 : 0.12 + index * 0.1 }}
      className={`relative flex items-center ${
        isOdd ? "lg:pl-14" : "lg:pr-14"
      }`}
    >
      {/* Timeline Node Connector on Desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:flex absolute left-4 top-8 h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border bg-[#07050F]"
        style={{
          borderColor: exp.accentHex,
          boxShadow: `0 0 12px ${exp.accentHex}`,
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: exp.accentHex }}
        />
      </div>

      <motion.article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={
          reducedMotion
            ? undefined
            : {
                rotate: 0,
                y: -4,
                scale: 1.01,
              }
        }
        style={{
          rotate: reducedMotion || isMobile ? 0 : hovered ? 0 : exp.tiltDeg,
          borderColor:
            hovered || isLastVisited ? `${exp.accentHex}88` : "rgba(255,255,255,0.12)",
          boxShadow:
            hovered || isLastVisited
              ? `0 22px 52px rgba(0,0,0,0.68), 0 0 28px ${exp.glowRgba}`
              : "0 16px 40px rgba(0,0,0,0.52)",
        }}
        className="group relative w-full overflow-hidden rounded-2xl border bg-[#0B0816]/84 p-5 backdrop-blur-xl transition-colors sm:p-6 lg:ml-10"
      >
        {/* Subtle themed ambient edge glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65 transition-opacity group-hover:opacity-95"
          style={{
            background: `radial-gradient(circle at 90% 15%, ${exp.glowRgba}, transparent 62%)`,
          }}
        />

        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl border bg-black/45"
                style={{
                  borderColor: `${exp.accentHex}55`,
                  boxShadow: `0 0 14px ${exp.glowRgba}`,
                }}
              >
                {renderExperienceSymbol(exp.id, exp.accentHex)}
              </span>

              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
                  <span style={{ color: exp.accentHex }}>{exp.themeTitle}</span>
                </div>
                <h2 className="font-jakarta text-lg font-bold text-white sm:text-xl">
                  {exp.company}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span style={{ color: exp.secondaryHex }} className="font-medium">
                {exp.role}
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">
                {exp.mode} · {exp.duration}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
              {exp.shortDescription}
            </p>

            {/* Progressive / Touch-Friendly Technology Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {exp.technologies.slice(0, hovered || isMobile ? 6 : 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Explore CTA */}
          <div className="flex shrink-0 flex-col items-start sm:items-end justify-between gap-2">
            <span className="font-mono text-[10px] text-slate-500">
              {exp.contributions.length} CONTRIBUTIONS
            </span>
            <button
              type="button"
              onClick={() => onSelect(exp.id)}
              style={{
                borderColor: `${exp.accentHex}70`,
                backgroundColor: `${exp.accentHex}1F`,
                color: exp.accentHex,
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition hover:brightness-125 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
            >
              <span>EXPLORE EXPERIENCE</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};
