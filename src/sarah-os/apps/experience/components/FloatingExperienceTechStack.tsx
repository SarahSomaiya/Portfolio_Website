import React, { useState } from "react";
import { motion } from "framer-motion";

interface FloatingExperienceTechStackProps {
  technologies: string[];
  accentHex: string;
  secondaryHex: string;
  reducedMotion: boolean;
}

export const FloatingExperienceTechStack: React.FC<FloatingExperienceTechStackProps> = ({
  technologies,
  accentHex,
  secondaryHex,
  reducedMotion,
}) => {
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setParallax({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative w-full"
      aria-label="Internship technology ecosystem"
    >
      <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
        Technology Ecosystem
      </div>
      <div className="flex flex-wrap gap-2.5">
        {technologies.map((tech, idx) => {
          const depth = ((idx % 3) + 1) * 0.4;
          const tint = idx % 2 === 1 ? secondaryHex : accentHex;
          const baseOffsetY = idx % 2 === 0 ? 0 : 4;

          return (
            <motion.div
              key={tech}
              initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
              animate={
                reducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      x: parallax.x * depth,
                      y: [
                        baseOffsetY + parallax.y * depth,
                        baseOffsetY - 4 + parallax.y * depth,
                        baseOffsetY + parallax.y * depth,
                      ],
                    }
              }
              transition={
                reducedMotion
                  ? { duration: 0.2 }
                  : {
                      opacity: { duration: 0.35, delay: idx * 0.05 },
                      scale: { duration: 0.35, delay: idx * 0.05 },
                      x: { type: "spring", stiffness: 120, damping: 18 },
                      y: {
                        duration: 3.4 + (idx % 3) * 0.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.16,
                      },
                    }
              }
              whileHover={reducedMotion ? undefined : { scale: 1.07, y: -3 }}
              style={{
                borderColor: `${tint}48`,
                background: `linear-gradient(135deg, ${tint}1C, rgba(8, 6, 16, 0.86))`,
                boxShadow: `0 8px 22px rgba(0,0,0,0.45), 0 0 16px ${tint}18`,
              }}
              className="inline-flex cursor-default items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-100 backdrop-blur-md transition-colors hover:text-white"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: tint, boxShadow: `0 0 8px ${tint}` }}
              />
              <span>{tech}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
