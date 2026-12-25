import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ProjectWorldConfig, ProjectWorldId } from "../projectsConfig";
import { ProjectCoverArt } from "./ProjectCoverArt";
import { ProjectHero } from "./ProjectHero";
import { ProjectOverview } from "./ProjectOverview";
import { ProjectArchitecture } from "./ProjectArchitecture";
import { ProjectContent } from "./ProjectContent";
import { ProjectFeatures } from "./ProjectFeatures";
import { ProjectNavigation } from "./ProjectNavigation";

interface ProjectDetailEnvironmentProps {
  project: ProjectWorldConfig;
  onBack: () => void;
  onSelectProject: (id: ProjectWorldId) => void;
  reducedMotion: boolean;
}

export const ProjectDetailEnvironment: React.FC<ProjectDetailEnvironmentProps> = ({
  project,
  onBack,
  onSelectProject,
  reducedMotion,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [project.id]);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#04060D] text-slate-100">
      {/* Subtle Project-Specific World Art Backdrop + Pinned Atmospheric Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
        <ProjectCoverArt project={project} active={false} reducedMotion={reducedMotion} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-95"
        style={{
          background: `radial-gradient(ellipse at 25% 18%, ${project.glowRgba}, transparent 55%), radial-gradient(ellipse at 82% 72%, ${project.secondaryHex}1E, transparent 55%), linear-gradient(180deg, rgba(4,6,13,0.68) 0%, rgba(4,6,13,0.92) 100%)`,
        }}
      />

      {/* Top World Bar with Clear BACK TO VAULT */}
      <div className="relative z-20 flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#050811]/88 px-5 py-3 backdrop-blur-xl sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-200 transition hover:border-white/35 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO PROJECTS</span>
        </button>

        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: project.accentHex, boxShadow: `0 0 8px ${project.accentHex}` }}
          />
          <span className="hidden sm:inline text-slate-400">THE PROJECT VAULT //</span>
          <span style={{ color: project.accentHex }}>{project.title}</span>
        </div>
      </div>

      {/* Scrollable World Content Flow */}
      <div ref={scrollContainerRef} className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38 }}
          className="mx-auto max-w-5xl space-y-9 px-5 py-7 sm:px-8 sm:py-9"
        >
          <ProjectHero project={project} reducedMotion={reducedMotion} />
          <ProjectOverview project={project} />
          <ProjectArchitecture project={project} />
          <ProjectContent project={project} />
          <ProjectFeatures project={project} />
          <ProjectNavigation
            project={project}
            onBack={onBack}
            onSelectProject={onSelectProject}
          />
        </motion.div>
      </div>
    </div>
  );
};
