import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { PROJECT_WORLDS, ProjectWorldId } from "../projectsConfig";
import { GalleryAtmosphere } from "./GalleryAtmosphere";
import { ProjectStack } from "./ProjectStack";
import { ProjectStackNavigation } from "./ProjectStackNavigation";

interface ProjectVaultProps {
  activeIndex: number;
  onChangeIndex: (idx: number) => void;
  onOpenProject: (id: ProjectWorldId) => void;
  reducedMotion: boolean;
}

export const ProjectVault: React.FC<ProjectVaultProps> = ({
  activeIndex,
  onChangeIndex,
  onOpenProject,
  reducedMotion,
}) => {
  const total = PROJECT_WORLDS.length;
  const activeProject = PROJECT_WORLDS[activeIndex];

  // Keyboard navigation for the stack (ArrowLeft/Up, ArrowRight/Down, Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % total);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + total) % total);
      } else if (e.key === "Enter" && tag !== "BUTTON" && tag !== "ARTICLE") {
        e.preventDefault();
        onOpenProject(activeProject.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, total, activeProject.id, onChangeIndex, onOpenProject]);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#04070F]/78 text-slate-100">
      <GalleryAtmosphere reducedMotion={reducedMotion} />

      {/* Dynamic Accent Ambient Glow matching foreground cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${activeProject.glowRgba}, transparent 62%)`,
        }}
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl flex-col justify-between overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-8 sm:py-6">
        {/* Vault Header */}
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-end justify-between gap-3"
        >
          <div>
            <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
              <span>THE PROJECT VAULT</span>
            </div>
            <h1 className="mt-2 font-jakarta text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Engineering Worlds
            </h1>
          </div>

          <p className="max-w-xs text-xs text-slate-400 sm:text-right">
            Navigate the 3D stack via scroll, arrows, or click to enter a project environment.
          </p>
        </motion.header>

        {/* Central 3D Interactive Project Stack */}
        <div className="my-auto flex items-center justify-center">
          <ProjectStack
            activeIndex={activeIndex}
            onChangeIndex={onChangeIndex}
            onOpenProject={onOpenProject}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Bottom Stack Navigation Indicator */}
        <ProjectStackNavigation
          activeIndex={activeIndex}
          total={total}
          accentHex={activeProject.accentHex}
          onPrev={() => onChangeIndex((activeIndex - 1 + total) % total)}
          onNext={() => onChangeIndex((activeIndex + 1) % total)}
          onSelectIndex={onChangeIndex}
        />
      </div>
    </div>
  );
};
