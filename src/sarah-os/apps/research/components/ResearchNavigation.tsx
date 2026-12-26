import React from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { RESEARCH_PAPERS, ResearchPaperId } from "../researchConfig";

interface ResearchNavigationProps {
  selectedPaperId: ResearchPaperId | null;
  onBackToArchive: () => void;
  onSelectPaper: (id: ResearchPaperId) => void;
  onReplayOpening: () => void;
  readingProgress?: number;
}

export const ResearchNavigation: React.FC<ResearchNavigationProps> = ({
  selectedPaperId,
  onBackToArchive,
  onSelectPaper,
  onReplayOpening,
  readingProgress = 0,
}) => {
  return (
    <header className="relative z-20 shrink-0 border-b border-[#E6C79C]/15 bg-[#0D090B]/85 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left title or Back button */}
        <div className="flex items-center gap-3 min-w-0">
          {selectedPaperId && (
            <button
              type="button"
              onClick={onBackToArchive}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6C79C]/35 bg-[#E6C79C]/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5EFE4] transition hover:bg-[#E6C79C]/20 focus:outline-none focus:ring-2 focus:ring-[#E6C79C]/50"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#E6C79C]" />
              BACK TO ARCHIVE
            </button>
          )}

          <div className="min-w-0">
            <p className="truncate font-mono text-[9px] uppercase tracking-[0.24em] text-[#D4AF63]">
              THE RESEARCH ARCHIVE
            </p>
            <h2 className="truncate font-editorial text-base sm:text-lg font-semibold tracking-wide text-[#FAF6EE]">
              Ideas, experiments and intelligent systems
            </h2>
          </div>
        </div>

        {/* Right Folio Switcher or Replay Opening */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1 rounded-full border border-[#E6C79C]/15 bg-white/[0.03] p-1">
            {RESEARCH_PAPERS.map((paper) => {
              const active = selectedPaperId === paper.id;
              return (
                <button
                  key={paper.id}
                  type="button"
                  onClick={() => onSelectPaper(paper.id)}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition focus:outline-none focus:ring-2 focus:ring-[#E6C79C]/50 ${
                    active
                      ? "border border-[#E6C79C]/45 bg-[#3B0D18]/70 text-[#FAF6EE]"
                      : "text-[#D6C9B8]/75 hover:bg-white/5 hover:text-[#FAF6EE]"
                  }`}
                >
                  {paper.id === "adversarial-fuzzy-racing"
                    ? "Adversarial Racing"
                    : "ACO Swarm"}
                </button>
              );
            })}
          </div>

          {!selectedPaperId && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6C79C]/30 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E6C79C] transition hover:border-[#E6C79C]/60 hover:bg-[#E6C79C]/10 focus:outline-none focus:ring-2 focus:ring-[#E6C79C]/50"
            >
              <RotateCcw className="h-3 w-3" />
              REPLAY OPENING
            </button>
          )}
        </div>
      </div>

      {/* Compact Mobile Paper Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[#E6C79C]/10 px-4 py-2 md:hidden">
        {RESEARCH_PAPERS.map((paper) => {
          const active = selectedPaperId === paper.id;
          return (
            <button
              key={paper.id}
              type="button"
              onClick={() => onSelectPaper(paper.id)}
              className={`shrink-0 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
                active
                  ? "border border-[#E6C79C]/45 bg-[#3B0D18]/75 text-[#FAF6EE]"
                  : "border border-[#E6C79C]/15 bg-white/[0.03] text-[#D6C9B8]/80"
              }`}
            >
              {paper.id === "adversarial-fuzzy-racing"
                ? "Adversarial Racing"
                : "ACO Swarm"}
            </button>
          );
        })}
      </div>

      {/* Reading progress bar when viewing a paper */}
      {selectedPaperId && (
        <div className="h-[2px] w-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#9F1239] via-[#D4AF63] to-[#FAF6EE] transition-[width] duration-100"
            style={{ width: `${Math.round(readingProgress * 100)}%` }}
          />
        </div>
      )}
    </header>
  );
};
