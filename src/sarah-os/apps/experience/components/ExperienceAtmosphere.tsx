import React from "react";
import { motion } from "framer-motion";

const VIOLET_PARTICLES = [
  { left: "10%", top: "20%", size: 2.5, dur: 9.5, color: "#C084FC" },
  { left: "24%", top: "74%", size: 2, dur: 11.5, color: "#22D3EE" },
  { left: "44%", top: "14%", size: 3, dur: 10.5, color: "#E879F9" },
  { left: "62%", top: "82%", size: 2, dur: 12.5, color: "#A78BFA" },
  { left: "76%", top: "26%", size: 2.5, dur: 9, color: "#22D3EE" },
  { left: "89%", top: "64%", size: 3, dur: 11, color: "#C084FC" },
  { left: "16%", top: "48%", size: 2, dur: 13, color: "#A78BFA" },
];

export const ExperienceAtmosphere: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#06040D]"
    >
      {/* Deep midnight violet, electric lavender, subtle magenta & restrained cyan depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_18%,rgba(139,92,246,0.20),transparent_52%),radial-gradient(ellipse_at_82%_28%,rgba(217,70,239,0.11),transparent_48%),radial-gradient(ellipse_at_60%_85%,rgba(34,211,238,0.09),transparent_55%),linear-gradient(180deg,#06040D_0%,#0A0616_56%,#05030A_100%)]" />

      {/* Subtle perspective line grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(192,132,252,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(192,132,252,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Flowing abstract light ribbon SVG */}
      <svg
        viewBox="0 0 1200 650"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-35"
      >
        <defs>
          <linearGradient id="expFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
            <stop offset="40%" stopColor="#C084FC" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#22D3EE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 440 C 260 300, 560 520, 860 320 C 1020 220, 1140 250, 1260 190"
          fill="none"
          stroke="url(#expFlow)"
          strokeWidth="1.4"
        />
        <path
          d="M-60 480 C 290 360, 590 560, 890 365 C 1040 270, 1150 295, 1260 245"
          fill="none"
          stroke="url(#expFlow)"
          strokeWidth="0.8"
        />
      </svg>

      {/* Soft slow ambient glow orbs */}
      <motion.div
        animate={
          reducedMotion ? undefined : { x: [-14, 16, -14], y: [-8, 12, -8] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-violet-600/15 blur-[95px]"
      />
      <motion.div
        animate={
          reducedMotion ? undefined : { x: [14, -14, 14], y: [8, -10, 8] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[100px]"
      />

      {/* Fine ambient particles */}
      {VIOLET_PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          animate={
            reducedMotion
              ? undefined
              : { y: [0, -12, 0], opacity: [0.2, 0.55, 0.2] }
          }
          transition={{
            duration: p.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: idx * 0.35,
          }}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 8px ${p.color}`,
          }}
          className="absolute rounded-full"
        />
      ))}
    </div>
  );
};
