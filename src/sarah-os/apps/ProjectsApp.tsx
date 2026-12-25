import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECT_WORLDS, ProjectWorldId, getProjectWorld } from "./projects/projectsConfig";
import { ProjectVault } from "./projects/components/ProjectVault";
import { ProjectDetailEnvironment } from "./projects/components/ProjectDetailEnvironment";

interface ProjectsAppProps {
  reducedMotion?: boolean;
}

export const ProjectsApp: React.FC<ProjectsAppProps> = ({ reducedMotion = false }) => {
  const [stackIndex, setStackIndex] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<ProjectWorldId | null>(null);

  const handleOpenProject = (id: ProjectWorldId) => {
    const idx = PROJECT_WORLDS.findIndex((p) => p.id === id);
    if (idx >= 0) setStackIndex(idx);
    setSelectedId(id);
  };

  const handleBackToVault = () => {
    setSelectedId(null);
  };

  const activeWorld = selectedId ? getProjectWorld(selectedId) : null;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#04070F]/82 backdrop-blur-md">
      <AnimatePresence mode="wait">
        {!activeWorld ? (
          <motion.div
            key="project-vault"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <ProjectVault
              activeIndex={stackIndex}
              onChangeIndex={setStackIndex}
              onOpenProject={handleOpenProject}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        ) : (
          <motion.div
            key={`project-world-${activeWorld.id}`}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <ProjectDetailEnvironment
              project={activeWorld}
              onBack={handleBackToVault}
              onSelectProject={handleOpenProject}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
