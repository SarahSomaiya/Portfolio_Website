import React from "react";
import { motion } from "framer-motion";

interface ResearchBackgroundProps {
  mode: "archive" | "burgundy" | "emerald";
  reducedMotion?: boolean;
}

/**
 * Atmospheric academic archive backdrop.
 * Shifts gracefully between the Charcoal/Burgundy/Gold library archive and
 * paper-specific environments (Racing Circuit MCTS vs Swarm ACO Pheromone Pathways).
 */
export const ResearchBackground: React.FC<ResearchBackgroundProps> = ({
  mode,
  reducedMotion = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B080A] transition-colors duration-700"
    >
      {/* Archive Base: Ink black, charcoal, deep burgundy, antique gold candlelight */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          mode === "emerald" ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at 24% 18%, rgba(127, 29, 48, 0.34), transparent 56%), radial-gradient(ellipse at 82% 80%, rgba(180, 138, 72, 0.14), transparent 52%), linear-gradient(180deg, #0B080A 0%, #140D11 55%, #090708 100%)",
        }}
      />

      {/* Emerald Mode Base (Paper 02 — Ant Colony Optimization): Forest green, muted emerald, warm gold */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          mode === "emerald" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at 26% 22%, rgba(16, 85, 58, 0.38), transparent 58%), radial-gradient(ellipse at 78% 76%, rgba(212, 175, 99, 0.14), transparent 52%), linear-gradient(180deg, #07120D 0%, #0D1B14 55%, #070B09 100%)",
        }}
      />

      {/* Fine editorial archival grid / library rule lines */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(230,199,156,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,199,156,0.35) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Mode 1 — Burgundy Racing Circuit Splines + Search Tree Telemetry */}
      {mode === "burgundy" && (
        <motion.svg
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.32 }}
          transition={{ duration: 0.8 }}
          viewBox="0 0 1200 720"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Abstract closed racing circuit contour */}
          <path
            d="M140 520 C110 340, 260 150, 480 180 C650 205, 710 320, 880 280 C1060 238, 1110 420, 960 540 C800 660, 420 640, 140 520 Z"
            stroke="#9F1239"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <path
            d="M190 500 C170 355, 295 200, 480 225 C625 245, 690 350, 865 315 C1015 285, 1055 420, 930 510 C785 615, 435 595, 190 500 Z"
            stroke="#F59E0B"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          {/* Subtle MCTS branching tree on right margin */}
          <g stroke="#E6C79C" strokeOpacity="0.35" strokeWidth="1">
            <line x1="990" y1="120" x2="930" y2="195" />
            <line x1="990" y1="120" x2="1055" y2="195" />
            <line x1="930" y1="195" x2="890" y2="275" />
            <line x1="930" y1="195" x2="965" y2="275" />
            <line x1="1055" y1="195" x2="1025" y2="275" />
            <line x1="1055" y1="195" x2="1100" y2="275" />
            <circle cx="990" cy="120" r="4" fill="#F59E0B" />
            <circle cx="930" cy="195" r="3" fill="#E6C79C" />
            <circle cx="1055" cy="195" r="3" fill="#E6C79C" />
            <circle cx="890" cy="275" r="2.5" fill="#9F1239" />
            <circle cx="965" cy="275" r="2.5" fill="#F59E0B" />
            <circle cx="1025" cy="275" r="2.5" fill="#E6C79C" />
            <circle cx="1100" cy="275" r="2.5" fill="#9F1239" />
          </g>
        </motion.svg>
      )}

      {/* Mode 2 — Emerald Swarm Intelligence / Conceptual Pheromone Graph Pathways */}
      {mode === "emerald" && (
        <motion.svg
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.34 }}
          transition={{ duration: 0.8 }}
          viewBox="0 0 1200 720"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Curved ACO conceptual trails */}
          <path
            d="M80 490 Q 320 260, 600 370 T 1120 220"
            stroke="#10B981"
            strokeWidth="1.4"
            strokeDasharray="5 7"
          />
          <path
            d="M110 560 Q 420 430, 670 300 T 1090 470"
            stroke="#D4AF63"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          <path
            d="M140 240 Q 460 150, 740 340 T 1070 310"
            stroke="#34D399"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {/* Network graph vertices */}
          {[
            [180, 405],
            [365, 295],
            [600, 370],
            [830, 265],
            [1010, 240],
            [450, 465],
            [740, 340],
            [940, 455],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="9" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1" />
              <circle cx={cx} cy={cy} r="3" fill={idx % 2 === 0 ? "#D4AF63" : "#34D399"} />
            </g>
          ))}
        </motion.svg>
      )}

      {/* Subtle warm editorial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_44%,rgba(5,4,5,0.72)_100%)]" />
    </div>
  );
};
