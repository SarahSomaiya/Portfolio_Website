import React from "react";
import { motion } from "framer-motion";

interface DomainConstellationProps {
  accentHex: string;
  seed: number;
  reducedMotion?: boolean;
}

const NODE_LAYOUTS: Record<
  number,
  { nodes: [number, number][]; edges: [number, number][] }
> = {
  1: {
    nodes: [
      [18, 36],
      [44, 16],
      [74, 24],
      [96, 48],
      [58, 56],
      [28, 66],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      [1, 4],
    ],
  },
  2: {
    nodes: [
      [20, 24],
      [20, 56],
      [56, 16],
      [56, 40],
      [56, 64],
      [92, 40],
    ],
    edges: [
      [0, 2],
      [0, 3],
      [1, 3],
      [1, 4],
      [2, 5],
      [3, 5],
      [4, 5],
    ],
  },
  3: {
    nodes: [
      [22, 40],
      [52, 18],
      [52, 62],
      [82, 24],
      [96, 52],
      [68, 40],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 5],
      [2, 5],
      [5, 3],
      [5, 4],
      [3, 4],
    ],
  },
  4: {
    nodes: [
      [26, 20],
      [84, 20],
      [26, 60],
      [84, 60],
      [55, 40],
    ],
    edges: [
      [0, 1],
      [1, 3],
      [3, 2],
      [2, 0],
      [0, 4],
      [1, 4],
      [2, 4],
      [3, 4],
    ],
  },
  5: {
    nodes: [
      [20, 42],
      [44, 18],
      [78, 22],
      [94, 48],
      [68, 66],
      [34, 62],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [1, 4],
      [2, 5],
    ],
  },
};

export const DomainConstellation: React.FC<DomainConstellationProps> = ({
  accentHex,
  seed,
  reducedMotion = false,
}) => {
  const layout = NODE_LAYOUTS[seed] ?? NODE_LAYOUTS[1];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-20 w-28 shrink-0 items-center justify-center rounded-xl border border-[#A4F0D0]/18 bg-[#0B2220]/70 p-1.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(164,240,208,0.08)]"
    >
      <motion.svg
        key={seed}
        viewBox="0 0 112 80"
        className="h-full w-full overflow-visible"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.9, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Soft orbital ring */}
        <motion.circle
          cx="56"
          cy="40"
          r="29"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "56px 40px" }}
        />

        {/* Edges */}
        {layout.edges.map(([a, b], idx) => {
          const [x1, y1] = layout.nodes[a];
          const [x2, y2] = layout.nodes[b];
          return (
            <motion.path
              key={`${seed}-e-${idx}`}
              d={`M ${x1} ${y1} L ${x2} ${y2}`}
              stroke={accentHex}
              strokeWidth="1.2"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ duration: 0.35, delay: idx * 0.035 }}
            />
          );
        })}

        {/* Nodes */}
        {layout.nodes.map(([cx, cy], idx) => (
          <g key={`${seed}-n-${idx}`}>
            <circle cx={cx} cy={cy} r="5.5" fill={accentHex} fillOpacity="0.16" />
            <circle
              cx={cx}
              cy={cy}
              r={idx === 2 ? 3.2 : 2.5}
              fill={idx % 2 === 0 ? "#F8F3F5" : accentHex}
            />
          </g>
        ))}
      </motion.svg>
    </div>
  );
};
