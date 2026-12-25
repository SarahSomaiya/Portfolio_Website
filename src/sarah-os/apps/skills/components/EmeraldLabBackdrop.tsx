import React from "react";
import { motion } from "framer-motion";

interface EmeraldLabBackdropProps {
  accentHex: string;
  reducedMotion?: boolean;
}

const LAB_NODES: { x: number; y: number; r: number }[] = [
  { x: 140, y: 110, r: 3.2 },
  { x: 310, y: 80, r: 2.6 },
  { x: 480, y: 150, r: 3.4 },
  { x: 690, y: 95, r: 2.8 },
  { x: 880, y: 165, r: 3.2 },
  { x: 1030, y: 105, r: 2.5 },
  { x: 220, y: 310, r: 2.8 },
  { x: 420, y: 345, r: 3.2 },
  { x: 640, y: 290, r: 2.6 },
  { x: 830, y: 365, r: 3.0 },
  { x: 1010, y: 325, r: 2.8 },
  { x: 170, y: 520, r: 3.0 },
  { x: 390, y: 560, r: 2.6 },
  { x: 620, y: 505, r: 3.2 },
  { x: 860, y: 550, r: 2.8 },
  { x: 1045, y: 510, r: 2.5 },
];

const LAB_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [2, 7],
  [3, 8],
  [4, 9],
  [5, 10],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [6, 11],
  [7, 12],
  [8, 13],
  [9, 14],
  [10, 15],
  [11, 12],
  [12, 13],
  [13, 14],
  [14, 15],
];

const AMBIENT_PARTICLES = [
  { left: "16%", top: "22%", size: 2.5, dur: 9.2, delay: 0.2, tint: "#A4F0D0" },
  { left: "34%", top: "64%", size: 2, dur: 11.4, delay: 1.5, tint: "#38C9A2" },
  { left: "58%", top: "28%", size: 2.5, dur: 10.1, delay: 0.8, tint: "#A4F0D0" },
  { left: "74%", top: "74%", size: 2, dur: 12.2, delay: 2.1, tint: "#D9BD7A" },
  { left: "88%", top: "40%", size: 2.5, dur: 9.6, delay: 1.0, tint: "#38C9A2" },
  { left: "44%", top: "82%", size: 2, dur: 10.8, delay: 1.8, tint: "#A4F0D0" },
] as const;

export const EmeraldLabBackdrop: React.FC<EmeraldLabBackdropProps> = ({
  accentHex,
  reducedMotion = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A1D1C]"
    >
      {/* Layered Deep Forest & Dark Teal Atmospheric Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 82% 58% at 14% 12%, rgba(22, 139, 112, 0.22) 0%, transparent 56%), radial-gradient(ellipse 75% 65% at 86% 84%, rgba(18, 59, 58, 0.48) 0%, transparent 62%), linear-gradient(155deg, #0D2624 0%, #102C2A 46%, #123B3A 82%, #0A1E1D 100%)",
        }}
      />

      {/* Dynamic Category-Tinted Soft Glow Wash */}
      <motion.div
        animate={{ backgroundColor: accentHex }}
        transition={{ duration: 0.7 }}
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-[0.14] blur-3xl"
      />
      <motion.div
        animate={{ backgroundColor: accentHex }}
        transition={{ duration: 0.7 }}
        className="absolute -bottom-28 left-1/4 h-72 w-72 rounded-full opacity-[0.09] blur-3xl"
      />

      {/* Faint Engineering Circuit / Topographic Calibration SVG */}
      <svg
        viewBox="0 0 1160 660"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <pattern
            id="emerald-lab-grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 56 0 L 0 0 0 56"
              fill="none"
              stroke="#A4F0D0"
              strokeWidth="0.45"
              strokeOpacity="0.065"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#emerald-lab-grid)" />

        {/* Orthogonal chamfered circuit-board trace geometry */}
        <g
          fill="none"
          stroke="#38C9A2"
          strokeWidth="0.85"
          strokeOpacity="0.14"
        >
          <path d="M 40 165 H 185 L 218 198 H 395" />
          <path d="M 760 72 H 910 L 948 110 H 1120" />
          <path d="M 65 480 H 240 L 275 445 H 470 L 510 485 H 720" />
          <path d="M 790 590 H 950 L 985 555 H 1110" />
          <circle cx="910" cy="340" r="145" strokeOpacity="0.09" strokeDasharray="4 7" />
          <circle cx="910" cy="340" r="95" strokeOpacity="0.08" />
        </g>

        {/* Subtle Interconnected Network Edges */}
        <g>
          {LAB_EDGES.map(([a, b], i) => {
            const na = LAB_NODES[a];
            const nb = LAB_NODES[b];
            return (
              <line
                key={`lab-e-${i}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={accentHex}
                strokeOpacity={0.11}
                strokeWidth="0.9"
              />
            );
          })}
        </g>

        {/* Network Intersection Nodes */}
        <g>
          {LAB_NODES.map((n, idx) => (
            <g key={`lab-n-${idx}`}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r + 3}
                fill={accentHex}
                fillOpacity={0.08}
              />
              {reducedMotion ? (
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill="#A4F0D0"
                  fillOpacity={0.28}
                />
              ) : (
                <motion.circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill={idx % 4 === 0 ? "#D9BD7A" : "#A4F0D0"}
                  animate={{ fillOpacity: [0.18, 0.48, 0.18] }}
                  transition={{
                    duration: 4.5 + (idx % 4) * 0.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.28,
                  }}
                />
              )}
            </g>
          ))}
        </g>
      </svg>

      {/* Subtle Floating Technical Motes */}
      {!reducedMotion &&
        AMBIENT_PARTICLES.map((pt, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -12, 0], opacity: [0.14, 0.42, 0.14] }}
            transition={{
              duration: pt.dur,
              delay: pt.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: pt.left,
              top: pt.top,
              width: pt.size,
              height: pt.size,
              backgroundColor: pt.tint,
              boxShadow: `0 0 8px ${pt.tint}`,
            }}
            className="absolute rounded-full"
          />
        ))}
    </div>
  );
};
