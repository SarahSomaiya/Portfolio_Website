import React, { useEffect, useRef, useState } from "react";
import { PROJECT_WORLDS, ProjectWorldId } from "../projectsConfig";
import { ProjectCover } from "./ProjectCover";

interface ProjectStackProps {
  activeIndex: number;
  onChangeIndex: (next: number) => void;
  onOpenProject: (id: ProjectWorldId) => void;
  reducedMotion: boolean;
}

export const ProjectStack: React.FC<ProjectStackProps> = ({
  activeIndex,
  onChangeIndex,
  onOpenProject,
  reducedMotion,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const wheelLockRef = useRef<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const total = PROJECT_WORLDS.length;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Mouse wheel stack navigation with debounced cooldown
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    if (Math.abs(e.deltaY) < 12 && Math.abs(e.deltaX) < 12) return;

    wheelLockRef.current = now;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (delta > 0) {
      onChangeIndex((activeIndex + 1) % total);
    } else {
      onChangeIndex((activeIndex - 1 + total) % total);
    }
  };

  // Mobile swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) < 38) return;
    if (dx < 0) {
      onChangeIndex((activeIndex + 1) % total);
    } else {
      onChangeIndex((activeIndex - 1 + total) % total);
    }
  };

  if (isMobile) {
    const activeProject = PROJECT_WORLDS[activeIndex];
    return (
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full py-2"
      >
        <ProjectCover
          project={activeProject}
          depthOffset={0}
          isMobile
          onActivate={() => onOpenProject(activeProject.id)}
          onBringToFront={() => {}}
          reducedMotion={reducedMotion}
        />
      </div>
    );
  }

  // Desktop 3D Perspective Layered Stack
  return (
    <div
      onWheel={handleWheel}
      style={{ perspective: "1400px" }}
      className="relative flex h-[360px] sm:h-[405px] w-full items-center justify-center overflow-visible"
    >
      <div
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-[340px] sm:h-[365px] w-full max-w-[820px] -translate-x-10 lg:-translate-x-20"
      >
        {PROJECT_WORLDS.map((project, idx) => {
          const depthOffset = (idx - activeIndex + total) % total;
          return (
            <ProjectCover
              key={project.id}
              project={project}
              depthOffset={depthOffset}
              onActivate={() => onOpenProject(project.id)}
              onBringToFront={() => onChangeIndex(idx)}
              reducedMotion={reducedMotion}
            />
          );
        })}
      </div>
    </div>
  );
};
