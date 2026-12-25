import React from "react";
import { motion } from "framer-motion";

interface ResearchKeywordsProps {
  keywords: string[];
  accentTheme: "burgundy" | "emerald";
  baseDelay?: number;
  reducedMotion?: boolean;
}

export const ResearchKeywords: React.FC<ResearchKeywordsProps> = ({
  keywords,
  accentTheme,
  baseDelay = 0.82,
  reducedMotion = false,
}) => {
  const pillStyle =
    accentTheme === "burgundy"
      ? "border-[#7F1D30]/25 bg-[#7F1D30]/[0.06] text-[#5E1223]"
      : "border-[#065F46]/25 bg-[#065F46]/[0.06] text-[#0B4A38]";

  return (
    <div className="flex flex-wrap gap-1.5" aria-label="Research keywords">
      {keywords.map((kw, idx) => (
        <motion.span
          key={kw}
          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: baseDelay + idx * 0.06 }}
          className={`rounded-md border px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] ${pillStyle}`}
        >
          {kw}
        </motion.span>
      ))}
    </div>
  );
};
