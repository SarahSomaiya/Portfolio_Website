import React from "react";
import { motion } from "framer-motion";
import { RESEARCH_PAPERS, ResearchPaperId } from "../researchConfig";
import { ResearchPaperCover } from "./ResearchPaperCover";

interface ResearchArchiveProps {
  openingKey: number;
  onSelectPaper: (id: ResearchPaperId) => void;
  onHoverThemeChange: (mode: "archive" | "burgundy" | "emerald") => void;
  reducedMotion?: boolean;
}

export const ResearchArchive: React.FC<ResearchArchiveProps> = ({
  openingKey,
  onSelectPaper,
  onHoverThemeChange,
  reducedMotion = false,
}) => {
  return (
    <div
      key={openingKey}
      className="mx-auto flex max-w-6xl flex-col px-4 py-6 sm:px-8 sm:py-8"
    >
      {/* Editorial Library Masthead */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#E6C79C]/15 pb-5"
      >
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF63]">
            MONOGRAPH COLLECTION
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-wide text-[#FAF6EE]">
            THE RESEARCH ARCHIVE
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#D6C9B8]">
            Ideas, experiments and intelligent systems.
          </p>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4AF63]/80">
          SELECT A FOLIO TO INSPECT OVERVIEW
        </p>
      </motion.div>

      {/* Two Floating Ivory Archival Paper Sheets */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {RESEARCH_PAPERS.map((paper, idx) => (
          <ResearchPaperCover
            key={`${openingKey}-${paper.id}`}
            paper={paper}
            enterDelay={idx === 0 ? 0.1 : 0.44}
            onReadPaper={onSelectPaper}
            onHoverChange={onHoverThemeChange}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </div>
  );
};
