import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ExperienceContributionItem } from "../experienceConfig";

interface ExperienceContributionProps {
  item: ExperienceContributionItem;
  index: number;
  accentHex: string;
  reducedMotion: boolean;
}

export const ExperienceContribution: React.FC<ExperienceContributionProps> = ({
  item,
  index,
  accentHex,
  reducedMotion,
}) => {
  // First contribution starts expanded; visitors progressively explore the rest
  void accentHex;
  const [expanded, setExpanded] = useState<boolean>(index === 0);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: reducedMotion ? 0 : index * 0.08 }}
      className="rounded-xl border border-white/10 bg-[#080914]/80 backdrop-blur-md transition-colors hover:border-white/25"
    >
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="flex w-full items-start justify-between gap-4 p-4 text-left focus:outline-none focus:ring-2 focus:ring-violet-400/50 rounded-xl"
      >
        <div className="flex items-start gap-3">
          <div>
            <h3 className="font-jakarta text-sm font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {item.summary}
            </p>
          </div>
        </div>

        <ChevronDown
          className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            expanded ? "rotate-180 text-white" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/10 px-4 pb-4 pt-3 pl-[52px]">
              <p className="text-xs leading-relaxed text-slate-300">
                {item.technicalDetail}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
