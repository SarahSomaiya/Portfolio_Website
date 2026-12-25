import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getResearchPaper, ResearchPaperId } from "./research/researchConfig";
import { ResearchBackground } from "./research/components/ResearchBackground";
import { ResearchNavigation } from "./research/components/ResearchNavigation";
import { ResearchArchive } from "./research/components/ResearchArchive";
import { ResearchPaperReader } from "./research/components/ResearchPaperReader";

interface ResearchAppProps {
  reducedMotion?: boolean;
}

export const ResearchApp: React.FC<ResearchAppProps> = ({
  reducedMotion = false,
}) => {
  const [selectedPaperId, setSelectedPaperId] = useState<ResearchPaperId | null>(null);
  const [hoverTheme, setHoverTheme] = useState<"archive" | "burgundy" | "emerald">("archive");
  const [openingKey, setOpeningKey] = useState<number>(0);
  const [readingProgress, setReadingProgress] = useState<number>(0);

  const selectedPaper = selectedPaperId ? getResearchPaper(selectedPaperId) : null;
  const activeBackgroundMode: "archive" | "burgundy" | "emerald" = selectedPaper
    ? selectedPaper.accentTheme
    : hoverTheme;

  const handleSelectPaper = (id: ResearchPaperId) => {
    setReadingProgress(0);
    setSelectedPaperId(id);
  };

  const handleBackToArchive = () => {
    setReadingProgress(0);
    setHoverTheme("archive");
    setSelectedPaperId(null);
  };

  const handleReplayOpening = () => {
    setOpeningKey((k) => k + 1);
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0B080A] text-[#FAF6EE]">
      {/* Charcoal, Burgundy, and Ivory Academic Archive Backdrop */}
      <ResearchBackground mode={activeBackgroundMode} reducedMotion={reducedMotion} />

      {/* Top Navigation & Reading Progress */}
      <ResearchNavigation
        selectedPaperId={selectedPaperId}
        onBackToArchive={handleBackToArchive}
        onSelectPaper={handleSelectPaper}
        onReplayOpening={handleReplayOpening}
        readingProgress={readingProgress}
      />

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          {!selectedPaper ? (
            <motion.div
              key="research-archive"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="min-h-full"
            >
              <ResearchArchive
                openingKey={openingKey}
                onSelectPaper={handleSelectPaper}
                onHoverThemeChange={setHoverTheme}
                reducedMotion={reducedMotion}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`research-reader-${selectedPaper.id}`}
              initial={reducedMotion ? false : { opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <ResearchPaperReader
                paper={selectedPaper}
                onBackToArchive={handleBackToArchive}
                onSelectPaper={handleSelectPaper}
                onScrollProgress={setReadingProgress}
                reducedMotion={reducedMotion}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
