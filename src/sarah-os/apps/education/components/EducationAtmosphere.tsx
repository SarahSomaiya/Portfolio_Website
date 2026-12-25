import React from "react";
import { motion } from "framer-motion";

interface EducationAtmosphereProps {
  reducedMotion?: boolean;
}

const AMBIENT_MOTES = [
  { left: "12%", top: "24%", size: 2.5, dur: 9.5, delay: 0, tint: "#E5C17A" },
  { left: "28%", top: "68%", size: 2, dur: 11.2, delay: 1.4, tint: "#C4B5FD" },
  { left: "48%", top: "18%", size: 2, dur: 10.4, delay: 0.7, tint: "#F3D999" },
  { left: "66%", top: "72%", size: 3, dur: 12.0, delay: 2.1, tint: "#E5C17A" },
  { left: "84%", top: "30%", size: 2, dur: 9.8, delay: 1.1, tint: "#9EC5B5" },
  { left: "78%", top: "58%", size: 2.5, dur: 11.8, delay: 0.4, tint: "#F3D999" },
] as const;

export const EducationAtmosphere: React.FC<EducationAtmosphereProps> = ({
  reducedMotion = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#070B16]"
    >
      {/* Midnight Navy & Champagne-Gold Academic Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 60% at 18% 12%, rgba(229, 193, 122, 0.10) 0%, transparent 58%), radial-gradient(ellipse 75% 65% at 86% 24%, rgba(167, 139, 250, 0.06) 0%, transparent 55%), radial-gradient(ellipse 90% 50% at 50% 96%, rgba(229, 193, 122, 0.08) 0%, transparent 62%), linear-gradient(170deg, #090F1E 0%, #060A14 55%, #050810 100%)",
        }}
      />

      {/* Subtle architectural academic meridian lines */}
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-[0.14]"
      >
        <circle
          cx="1020"
          cy="140"
          r="340"
          fill="none"
          stroke="#E5C17A"
          strokeWidth="0.6"
          strokeOpacity="0.35"
        />
        <circle
          cx="1020"
          cy="140"
          r="240"
          fill="none"
          stroke="#C4B5FD"
          strokeWidth="0.5"
          strokeDasharray="3 6"
          strokeOpacity="0.28"
        />
        <line
          x1="0"
          y1="540"
          x2="1200"
          y2="540"
          stroke="#E5C17A"
          strokeWidth="0.5"
          strokeOpacity="0.22"
        />
      </svg>

      {/* Ultra-subtle fine paper/editorial film grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.032]">
        <filter id="edu-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#edu-grain)" />
      </svg>

      {/* Restrained drifting gold & sage ambient light motes */}
      {!reducedMotion &&
        AMBIENT_MOTES.map((mote, i) => (
          <motion.span
            key={i}
            animate={{
              y: [0, -14, 0],
              opacity: [0.18, 0.5, 0.18],
            }}
            transition={{
              duration: mote.dur,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              backgroundColor: mote.tint,
              boxShadow: `0 0 10px ${mote.tint}`,
            }}
            className="absolute rounded-full"
          />
        ))}
    </div>
  );
};
