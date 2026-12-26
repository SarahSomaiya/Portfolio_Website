import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProjectWorldConfig } from "../projectsConfig";
import { ProjectCoverArt } from "./ProjectCoverArt";

interface ProjectCoverProps {
  project: ProjectWorldConfig;
  depthOffset: number; // 0 = foreground, 1..3 = stacked behind
  isMobile?: boolean;
  onActivate: () => void;
  onBringToFront: () => void;
  reducedMotion: boolean;
}

export const ProjectCover: React.FC<ProjectCoverProps> = ({
  project,
  depthOffset,
  isMobile = false,
  onActivate,
  onBringToFront,
  reducedMotion,
}) => {
  const [hovered, setHovered] = useState<boolean>(false);

  const isForeground = depthOffset === 0;

  // Physical 3D stack transforms for desktop
  const xOffset = isMobile ? 0 : depthOffset * 68;
  const yOffset = isMobile ? 0 : depthOffset * -13 + (hovered ? (isForeground ? -6 : -10) : 0);
  const zOffset = isMobile ? 0 : depthOffset * -95 + (hovered ? 22 : 0);
  const rotateY = isMobile || reducedMotion ? 0 : depthOffset * -2.6;
  const scale = isMobile
    ? 1
    : Math.max(0.78, 1 - depthOffset * 0.065) + (hovered && !isForeground ? 0.025 : 0);
  const opacity = isMobile
    ? 1
    : Math.max(0.34, 1 - depthOffset * 0.21) + (hovered && !isForeground ? 0.14 : 0);
  const zIndex = 40 - depthOffset * 10;

  const handleClick = () => {
    if (isForeground) {
      onActivate();
    } else {
      onBringToFront();
    }
  };

  return (
    <motion.article
      role="button"
      tabIndex={isForeground || isMobile ? 0 : -1}
      aria-label={
        isForeground
          ? `Explore ${project.title}`
          : `Select ${project.title} in stack`
      }
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 28,
              scale: 0.92,
            }
      }
      animate={{
        opacity,
        x: xOffset,
        y: yOffset,
        z: zOffset,
        rotateY,
        scale,
      }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.48,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        zIndex,
        borderColor:
          hovered || isForeground ? `${project.accentHex}85` : "rgba(255,255,255,0.14)",
        boxShadow: isForeground
          ? `0 30px 80px rgba(0,0,0,0.85), 0 0 42px ${project.glowRgba}`
          : `0 20px 55px rgba(0,0,0,0.72)`,
      }}
      className={`${
        isMobile
          ? "relative w-full shrink-0"
          : "absolute left-0 right-0 mx-auto w-full max-w-[660px]"
      } group cursor-pointer overflow-hidden rounded-[22px] border bg-[#060A14] text-left backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/60`}
    >
      {/* Top Folder Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#080E1B]/95 px-4 sm:px-5 py-2.5">
        <div className="flex items-center gap-2 shrink-0">
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: project.accentHex,
              boxShadow: `0 0 10px ${project.accentHex}`,
            }}
          />
          <span
            className="font-mono text-[10.5px] sm:text-[11px] font-bold tracking-widest"
            style={{ color: project.accentHex }}
          >
            THE PROJECT VAULT
          </span>
        </div>
        <span className="truncate font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-slate-400">
          {project.category}
        </span>
      </div>

      {/* Bespoke Visual World Cover */}
      <div className="relative min-h-[212px] sm:h-72 w-full overflow-hidden bg-[#04070F]">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
          <ProjectCoverArt
            project={project}
            active={isForeground || hovered}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Cinematic dark scrim for effortless text contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/68 to-transparent" />

        {/* Foreground Cover Typography & Actions */}
        <div className="relative z-10 flex min-h-[212px] sm:h-full flex-col justify-end p-4 sm:p-6">
          <h2 className="font-jakarta text-xl sm:text-3xl font-bold tracking-tight text-white">
            {project.title}
          </h2>

          <p
            className={`mt-2 max-w-xl text-xs leading-relaxed text-slate-200 transition-opacity duration-200 sm:text-sm ${
              isForeground || hovered || isMobile ? "opacity-100" : "opacity-0"
            }`}
          >
            {project.oneLiner}
          </p>

          <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.floatingTech.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/15 bg-black/55 px-2 sm:px-2.5 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span
              style={{
                borderColor: `${project.accentHex}75`,
                backgroundColor: isForeground || hovered || isMobile ? project.accentHex : `${project.accentHex}1F`,
                color: isForeground || hovered || isMobile ? "#050811" : project.accentHex,
              }}
              className="inline-flex items-center gap-1.5 rounded-full border px-3.5 sm:px-4 py-1.5 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider transition-all"
            >
              <span>{isForeground ? "EXPLORE PROJECT" : "BRING FORWARD"}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
