import React from "react";
import { motion } from "framer-motion";

const PARTICLES = [
  { left: "8%", top: "16%", size: 3, dur: 9 },
  { left: "22%", top: "68%", size: 2, dur: 12 },
  { left: "38%", top: "24%", size: 2.5, dur: 10 },
  { left: "54%", top: "78%", size: 3, dur: 13 },
  { left: "67%", top: "18%", size: 2, dur: 11 },
  { left: "78%", top: "52%", size: 3, dur: 9.5 },
  { left: "90%", top: "30%", size: 2, dur: 12.5 },
  { left: "14%", top: "86%", size: 2.5, dur: 10.5 },
  { left: "84%", top: "84%", size: 2.5, dur: 11.5 },
];

export const GalleryAtmosphere: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050811]/82">
      {/* Layered Deep Navy, Charcoal, Cyan & Restrained Violet Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_18%,rgba(34,211,238,0.13),transparent_50%),radial-gradient(ellipse_at_82%_26%,rgba(139,92,246,0.12),transparent_52%),radial-gradient(ellipse_at_50%_88%,rgba(20,184,166,0.1),transparent_55%),linear-gradient(180deg,#050811_0%,#070B16_55%,#04060C_100%)]" />

      {/* Subtle architectural coordinate grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:44px_44px]" />

      {/* Slow-moving ambient depth orbs */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { x: [-16, 18, -16], y: [-10, 14, -10] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[90px]"
      />
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { x: [18, -18, 18], y: [10, -12, 10] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-16 bottom-12 h-72 w-72 rounded-full bg-violet-500/10 blur-[95px]"
      />

      {/* Restrained floating particles */}
      {PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          animate={
            reducedMotion
              ? undefined
              : { y: [0, -14, 0], opacity: [0.22, 0.58, 0.22] }
          }
          transition={{
            duration: p.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: idx * 0.4,
          }}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          className="absolute rounded-full bg-cyan-300/60 shadow-[0_0_8px_rgba(34,211,238,0.5)]"
        />
      ))}
    </div>
  );
};
