import React, { useState } from "react";
import { motion } from "framer-motion";

interface FloatingTechStackProps {
  technologies: string[];
  accentHex: string;
  secondaryHex: string;
  reducedMotion: boolean;
}

export const FloatingTechStack: React.FC<FloatingTechStackProps> = ({
  technologies,
  accentHex,
  secondaryHex,
  reducedMotion,
}) => {
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setParallax({ x: nx, y: ny });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative w-full pt-2"
      aria-label="Project technology stack"
    >
      <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
        Technology Environment
      </div>
      <div className="flex flex-wrap gap-2.5">
        {technologies.map((tech, idx) => {
          const depthFactor = ((idx % 3) + 1) * 0.42;
          const isAlternate = idx % 2 === 1;
          const tint = isAlternate ? secondaryHex : accentHex;
          const verticalStagger = idx % 2 === 0 ? 0 : 4;

          return (
            <motion.div
              key={tech}
              initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
              animate={
                reducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      x: parallax.x * depthFactor,
                      y: [
                        verticalStagger + parallax.y * depthFactor,
                        verticalStagger - 4 + parallax.y * depthFactor,
                        verticalStagger + parallax.y * depthFactor,
                      ],
                    }
              }
              transition={
                reducedMotion
                  ? { duration: 0.2 }
                  : {
                      opacity: { duration: 0.35, delay: 0.06 * idx },
                      scale: { duration: 0.35, delay: 0.06 * idx },
                      x: { type: "spring", stiffness: 120, damping: 18 },
                      y: {
                        duration: 3.4 + (idx % 3) * 0.65,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.18,
                      },
                    }
              }
              whileHover={reducedMotion ? undefined : { scale: 1.07, y: -3 }}
              style={{
                borderColor: `${tint}44`,
                background: `linear-gradient(135deg, ${tint}1A, rgba(6, 10, 18, 0.85))`,
                boxShadow: `0 8px 24px rgba(0,0,0,0.45), 0 0 18px ${tint}18`,
              }}
              className="inline-flex cursor-default items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-100 backdrop-blur-md transition-colors hover:text-white"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: tint,
                  boxShadow: `0 0 8px ${tint}`,
                }}
              />
              <span>{tech}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
