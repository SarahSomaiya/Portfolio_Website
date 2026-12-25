import React from "react";
import { motion } from "framer-motion";
import { ProjectWorldConfig } from "../projectsConfig";
import { FloatingTechStack } from "./FloatingTechStack";
import { ProjectBackdrop } from "./environments/ProjectBackdrop";

interface ProjectHeroProps {
  project: ProjectWorldConfig;
  reducedMotion: boolean;
}

export const ProjectHero: React.FC<ProjectHeroProps> = ({ project, reducedMotion }) => {
  return (
    <section className="grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-center">
      {/* Left: Number, Category, Title, One-liner & Floating Tech */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4 lg:col-span-6"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            style={{
              borderColor: `${project.accentHex}55`,
              backgroundColor: `${project.accentHex}18`,
              color: project.accentHex,
            }}
            className="rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
          >
            {project.category}
          </span>
        </div>

        <h1 className="font-jakarta text-2xl font-bold leading-tight text-white sm:text-4xl">
          {project.title}
        </h1>

        <p className="text-sm leading-relaxed text-slate-300">{project.oneLiner}</p>

        <FloatingTechStack
          technologies={project.floatingTech}
          accentHex={project.accentHex}
          secondaryHex={project.secondaryHex}
          reducedMotion={reducedMotion}
        />
      </motion.div>

      {/* Right: Dedicated Interactive Visual Environment */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: reducedMotion ? 0 : 0.1 }}
        className="lg:col-span-6"
      >
        <ProjectBackdrop projectId={project.id} />
      </motion.div>
    </section>
  );
};
