import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROJECT_WORLDS, ProjectWorldConfig, ProjectWorldId } from "../projectsConfig";
import { GalleryAtmosphere } from "./GalleryAtmosphere";

interface ProjectsGalleryProps {
  onSelectProject: (id: ProjectWorldId) => void;
  lastVisitedId: ProjectWorldId | null;
  reducedMotion: boolean;
}

const MiniWorldPreview: React.FC<{ project: ProjectWorldConfig }> = ({ project }) => {
  switch (project.id) {
    case "rl-traffic":
      return (
        <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="130" fill="#050A14" />
          <g stroke="#1E293B" strokeWidth="0.8">
            <line x1="0" y1="65" x2="320" y2="65" />
            <line x1="160" y1="0" x2="160" y2="130" />
          </g>
          <rect x="0" y="50" width="320" height="30" fill="#0B1628" />
          <rect x="145" y="0" width="30" height="130" fill="#0B1628" />
          <line x1="0" y1="65" x2="320" y2="65" stroke="#22D3EE" strokeOpacity="0.35" strokeDasharray="6 6" />
          <line x1="160" y1="0" x2="160" y2="130" stroke="#3B82F6" strokeOpacity="0.35" strokeDasharray="6 6" />
          <rect x="86" y="55" width="16" height="8" rx="2" fill="#22D3EE" />
          <rect x="218" y="67" width="16" height="8" rx="2" fill="#3B82F6" />
          <rect x="150" y="24" width="8" height="14" rx="2" fill="#38BDF8" />
          <circle cx="142" cy="47" r="3.5" fill="#34D399" />
          <circle cx="178" cy="83" r="3.5" fill="#FB7185" />
          <path d="M90 25 Q160 5 230 25" fill="none" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1" />
          <text x="14" y="22" fill="#22D3EE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            15D STATE · DQN 64×64
          </text>
        </svg>
      );
    case "ai-content":
      return (
        <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="130" fill="#080714" />
          <rect x="20" y="22" width="96" height="86" rx="6" fill="#0F1024" stroke="#A78BFA" strokeOpacity="0.35" />
          <line x1="32" y1="40" x2="98" y2="40" stroke="#A78BFA" strokeOpacity="0.6" strokeWidth="2" />
          <line x1="32" y1="54" x2="86" y2="54" stroke="#64748B" strokeWidth="2" />
          <line x1="32" y1="68" x2="104" y2="68" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="2" />
          <line x1="32" y1="82" x2="78" y2="82" stroke="#64748B" strokeWidth="2" />
          <path d="M118 65 C155 65, 165 40, 200 40" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
          <path d="M118 65 C155 65, 165 90, 200 90" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
          <rect x="202" y="26" width="96" height="28" rx="6" fill="#171332" stroke="#A78BFA" strokeOpacity="0.6" />
          <text x="214" y="44" fill="#DDD6FE" fontSize="9" fontFamily="JetBrains Mono, monospace">
            AI SIGNAL
          </text>
          <rect x="202" y="76" width="96" height="28" rx="6" fill="#0E172A" stroke="#3B82F6" strokeOpacity="0.6" />
          <text x="214" y="94" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">
            HUMAN SIGNAL
          </text>
        </svg>
      );
    case "cv-forgery":
      return (
        <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="130" fill="#050D0D" />
          <g stroke="#14B8A6" strokeOpacity="0.12" strokeWidth="0.8">
            <line x1="0" y1="32" x2="320" y2="32" />
            <line x1="0" y1="65" x2="320" y2="65" />
            <line x1="0" y1="98" x2="320" y2="98" />
            <line x1="80" y1="0" x2="80" y2="130" />
            <line x1="160" y1="0" x2="160" y2="130" />
            <line x1="240" y1="0" x2="240" y2="130" />
          </g>
          <rect x="65" y="18" width="90" height="94" rx="4" fill="#0A1A1A" stroke="#14B8A6" strokeOpacity="0.45" />
          <rect x="165" y="18" width="90" height="94" rx="4" fill="#061212" stroke="#34D399" strokeOpacity="0.5" />
          <rect x="180" y="42" width="44" height="18" fill="none" stroke="#FB7185" strokeDasharray="3 2" />
          <circle cx="222" cy="84" r="14" fill="none" stroke="#34D399" strokeWidth="1.2" />
          <line x1="160" y1="10" x2="160" y2="120" stroke="#34D399" strokeWidth="1.6" />
          <text x="16" y="22" fill="#34D399" fontSize="8" fontFamily="JetBrains Mono, monospace">
            ELA · COPY-MOVE · CANNY
          </text>
        </svg>
      );
    case "image-caption":
      return (
        <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="130" fill="#0C0912" />
          {/* CNN spatial patch grid */}
          <g stroke="#F59E0B" strokeOpacity="0.45">
            <rect x="24" y="28" width="22" height="22" fill="#F59E0B" fillOpacity="0.12" />
            <rect x="48" y="28" width="22" height="22" fill="#F59E0B" fillOpacity="0.28" />
            <rect x="72" y="28" width="22" height="22" fill="#8B5CF6" fillOpacity="0.15" />
            <rect x="24" y="52" width="22" height="22" fill="#8B5CF6" fillOpacity="0.18" />
            <rect x="48" y="52" width="22" height="22" fill="#F59E0B" fillOpacity="0.34" />
            <rect x="72" y="52" width="22" height="22" fill="#3B82F6" fillOpacity="0.2" />
            <rect x="24" y="76" width="22" height="22" fill="#3B82F6" fillOpacity="0.14" />
            <rect x="48" y="76" width="22" height="22" fill="#F59E0B" fillOpacity="0.15" />
            <rect x="72" y="76" width="22" height="22" fill="#8B5CF6" fillOpacity="0.22" />
          </g>
          <path d="M96 48 C135 48, 145 40, 178 40" fill="none" stroke="#F59E0B" strokeWidth="1.4" />
          <path d="M96 66 C135 66, 145 66, 178 66" fill="none" stroke="#8B5CF6" strokeWidth="1.4" />
          <path d="M96 84 C135 84, 145 92, 178 92" fill="none" stroke="#3B82F6" strokeWidth="1.4" />
          {["<start>", "attention", "sequence"].map((tok, i) => (
            <g key={tok} transform={`translate(182, ${28 + i * 26})`}>
              <rect width="110" height="20" rx="5" fill="#171226" stroke="#F59E0B" strokeOpacity="0.45" />
              <text x="10" y="13" fill="#FDE68A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {tok}
              </text>
            </g>
          ))}
        </svg>
      );
  }
};

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  onSelectProject,
  lastVisitedId,
  reducedMotion,
}) => {
  return (
    <div className="relative min-h-full w-full overflow-x-hidden text-slate-100">
      <GalleryAtmosphere reducedMotion={reducedMotion} />

      <div className="relative z-10 mx-auto max-w-5xl px-5 py-7 sm:px-8 sm:py-9">
        {/* Cinematic Workspace Landing Header */}
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
              <span>Engineering Environments</span>
            </div>
            <h1 className="mt-3 font-jakarta text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Interactive Project Worlds
            </h1>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              Select any project to enter its dedicated technical environment—from 3D reinforcement
              learning control to NLP detection, image forensics, and multimodal sequence decoding.
            </p>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
            4 Verified Builds
          </div>
        </motion.header>

        {/* 4-Project Showcase Grid */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {PROJECT_WORLDS.map((project, idx) => {
            const wasLastVisited = lastVisitedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: reducedMotion ? 0 : idx * 0.08 }}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                style={{
                  borderColor: wasLastVisited ? project.accentHex : "rgba(255,255,255,0.12)",
                  boxShadow: wasLastVisited
                    ? `0 20px 50px rgba(0,0,0,0.6), 0 0 28px ${project.glowRgba}`
                    : "0 16px 40px rgba(0,0,0,0.5)",
                }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border bg-[#070B14]/82 backdrop-blur-xl transition-colors hover:border-white/30"
              >
                {/* Visual World Window Preview */}
                <div className="relative h-32 w-full overflow-hidden border-b border-white/10">
                  <MiniWorldPreview project={project} />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-60 transition-opacity group-hover:opacity-90"
                    style={{
                      background: `radial-gradient(circle at 80% 20%, ${project.glowRgba}, transparent 65%)`,
                    }}
                  />
                  <div
                    className="absolute right-3 top-3 rounded-full border bg-black/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider backdrop-blur"
                    style={{
                      borderColor: `${project.accentHex}55`,
                      color: project.accentHex,
                    }}
                  >
                    {project.category.split(" and ")[0]}
                  </div>
                </div>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="font-jakarta text-lg font-bold text-white transition-colors group-hover:text-cyan-100">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {project.oneLiner}
                    </p>
                  </div>

                  <div className="mt-4 space-y-4">
                    {/* Selected Tech Indicators */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.floatingTech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.floatingTech.length > 4 && (
                        <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                          +{project.floatingTech.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Open Project Action */}
                    <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        style={{
                          borderColor: `${project.accentHex}66`,
                          backgroundColor: `${project.accentHex}18`,
                          color: project.accentHex,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition hover:brightness-125 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                      >
                        <span>OPEN PROJECT</span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
