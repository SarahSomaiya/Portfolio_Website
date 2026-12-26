import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileText, Info } from "lucide-react";
import { RESEARCH_PAPERS, ResearchPaperConfig, ResearchPaperId } from "../researchConfig";
import { ResearchKeywords } from "./ResearchKeywords";

interface ResearchPaperReaderProps {
  paper: ResearchPaperConfig;
  onBackToArchive: () => void;
  onSelectPaper: (id: ResearchPaperId) => void;
  onScrollProgress: (progress: number) => void;
  reducedMotion?: boolean;
}

const RacingMethodologyDiagram: React.FC = () => (
  <div className="my-5 rounded-xl border border-[#7F1D30]/20 bg-white/75 p-4 sm:p-5">
    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#7F1D30]">
      METHODOLOGY SCHEMATIC // HYBRID MCTS + H-FIS
    </p>
    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-lg border border-[#1B1618]/15 bg-[#FAF6EE] p-3">
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#7F1D30]">
          LOOKAHEAD SEARCH
        </span>
        <p className="mt-1 font-jakarta text-xs font-bold text-[#1B1618]">
          Hybrid Monte Carlo Tree Search
        </p>
        <p className="mt-1 text-[11px] leading-snug text-[#4B3F42]">
          Evaluates multi-agent adversarial decision branches against opponent race actions.
        </p>
      </div>

      <div className="rounded-lg border border-[#1B1618]/15 bg-[#FAF6EE] p-3">
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#B45309]">
          UNCERTAINTY MODEL
        </span>
        <p className="mt-1 font-jakarta text-xs font-bold text-[#1B1618]">
          Hierarchical Fuzzy Inference (H-FIS)
        </p>
        <p className="mt-1 text-[11px] leading-snug text-[#4B3F42]">
          Models tyre wear, braking conditions, and continuous race states under uncertainty.
        </p>
      </div>

      <div className="rounded-lg border border-[#1B1618]/15 bg-[#FAF6EE] p-3">
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#7F1D30]">
          DECISION SCORING
        </span>
        <p className="mt-1 font-jakarta text-xs font-bold text-[#1B1618]">
          Risk-Adjusted Utility
        </p>
        <p className="mt-1 text-[11px] leading-snug text-[#4B3F42]">
          Synthesizes robust multi-car racing strategy optimisation across stints.
        </p>
      </div>
    </div>
  </div>
);

const ACOSwarmMetaphorDiagram: React.FC = () => (
  <div className="my-5 rounded-xl border border-[#065F46]/25 bg-white/75 p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#0F5132]">
        CONCEPTUAL VISUAL METAPHOR // ANT COLONY PATHWAYS
      </p>
      <span className="font-mono text-[9px] uppercase tracking-wider text-[#5C4E48]">
        Abstract Illustration Only
      </span>
    </div>
    <svg viewBox="0 0 560 120" fill="none" className="mt-3 h-24 w-full" aria-hidden="true">
      <path d="M36 60 Q175 18 280 58 T524 44" stroke="#065F46" strokeWidth="1.6" strokeDasharray="5 4" />
      <path d="M36 60 Q180 105 310 66 T524 84" stroke="#B45309" strokeOpacity="0.65" strokeWidth="1.3" />
      <path d="M165 40 L280 58 L395 48" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1.2" />
      {[
        [36, 60, "Origin"],
        [165, 40, "Node A"],
        [280, 58, "Pathway"],
        [395, 48, "Node B"],
        [524, 44, "Target I"],
        [524, 84, "Target II"],
      ].map(([cx, cy, label], idx) => (
        <g key={idx}>
          <circle cx={Number(cx)} cy={Number(cy)} r="8" fill="#FAF6EE" stroke="#0F5132" strokeWidth="1.5" />
          <circle cx={Number(cx)} cy={Number(cy)} r="3" fill={idx % 2 === 0 ? "#0F5132" : "#B45309"} />
          <text
            x={Number(cx)}
            y={Number(cy) + 20}
            textAnchor="middle"
            className="fill-[#4B3F42] font-mono text-[8.5px]"
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  </div>
);

export const ResearchPaperReader: React.FC<ResearchPaperReaderProps> = ({
  paper,
  onBackToArchive,
  onSelectPaper,
  onScrollProgress,
  reducedMotion = false,
}) => {
  const isBurgundy = paper.accentTheme === "burgundy";
  const otherPaper = RESEARCH_PAPERS.find((p) => p.id !== paper.id) ?? RESEARCH_PAPERS[0];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      onScrollProgress(1);
    } else {
      onScrollProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
    }
  };

  return (
    <div
      onScroll={handleScroll}
      className="relative h-full w-full overflow-y-auto overflow-x-hidden px-3 py-6 sm:px-8 sm:py-9"
    >
      <motion.article
        initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ backgroundColor: paper.paperTintHex }}
        className="relative mx-auto max-w-3xl overflow-hidden rounded-xl border border-[#D4AF63]/45 px-4 py-6 sm:px-12 sm:py-11 text-[#1B1618] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
      >
        {/* Subtle physical paper texture + spine accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(rgba(80,60,40,0.08) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-2 ${
            isBurgundy ? "bg-[#7F1D30]" : "bg-[#0F5132]"
          }`}
        />

        <div className="relative mx-auto max-w-[66ch] space-y-6">
          {/* Document Header & Honest Scope Notice */}
          <header className="border-b border-[#1B1618]/15 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
                  isBurgundy ? "text-[#7F1D30]" : "text-[#0F5132]"
                }`}
              >
                {paper.publicationStatusLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-[#1B1618]/15 bg-white/70 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#4B3F42]">
                <FileText className="h-3 w-3" />
                {paper.documentScopeLabel}
              </span>
            </div>

            <h1 className="mt-4 font-editorial text-2xl sm:text-4xl font-bold leading-[1.16] tracking-[-0.01em] text-[#140F11]">
              {paper.title}
            </h1>

            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B5A52]">
              {paper.category}
            </p>

            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#D4AF63]/40 bg-[#EFE6D5]/75 px-3.5 py-2.5 text-xs text-[#3D312C]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" />
              <div>
                <strong className="font-semibold">Status &amp; Provenance:</strong>{" "}
                {paper.publicationBadgeNote}.
              </div>
            </div>
          </header>

          {/* 01. Abstract */}
          <section className="space-y-2">
            <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#5C4E48]">
              Abstract
            </h2>
            <p className="font-sans text-sm sm:text-[15px] leading-[1.75] text-[#272022] first-letter:float-left first-letter:mr-2.5 first-letter:font-editorial first-letter:text-4xl first-letter:font-bold first-letter:leading-[0.88] first-letter:text-[#7F1D30]">
              {paper.abstract}
            </p>
          </section>

          {/* 02. Research Problem & Scope */}
          <section className="space-y-2 border-t border-[#1B1618]/10 pt-5">
            <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#5C4E48]">
              Research Problem &amp; Scope
            </h2>
            <p className="font-sans text-sm sm:text-[15px] leading-[1.75] text-[#2D2528]">
              {paper.sections.researchProblem}
            </p>
          </section>

          {/* 03. Technical Approach / Conceptual Diagram */}
          <section className="space-y-3 border-t border-[#1B1618]/10 pt-5">
            <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#5C4E48]">
              {paper.sections.technicalConcepts
                ? "Proposed Methodology & Technical Approach"
                : "Conceptual Swarm Topic Overview"}
            </h2>
            <p className="font-sans text-sm sm:text-[15px] leading-[1.75] text-[#2D2528]">
              {paper.sections.methodologySummary}
            </p>

            {isBurgundy ? <RacingMethodologyDiagram /> : <ACOSwarmMetaphorDiagram />}

            {paper.sections.technicalConcepts && (
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {paper.sections.technicalConcepts.map((concept) => (
                  <li
                    key={concept}
                    className="flex items-center gap-2 rounded-lg border border-[#1B1618]/12 bg-white/60 px-3 py-2 text-xs font-medium text-[#1F191B]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7F1D30]" />
                    <span>{concept}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* 04. Documented Experimental Setup (only when verified) */}
          {paper.sections.experimentalSetup && (
            <section className="space-y-3 border-t border-[#1B1618]/10 pt-5">
              <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#5C4E48]">
                Documented Experimental Setup
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[#1B1618]/12 bg-white/65 p-3.5">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6B5A52]">
                    Simulation Horizon
                  </span>
                  <p className="mt-1 font-jakarta text-sm font-bold text-[#1B1618]">
                    {paper.sections.experimentalSetup.raceLength}
                  </p>
                </div>
                <div className="rounded-lg border border-[#1B1618]/12 bg-white/65 p-3.5">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6B5A52]">
                    Evaluation Runs
                  </span>
                  <p className="mt-1 font-jakarta text-sm font-bold text-[#1B1618]">
                    {paper.sections.experimentalSetup.simulationCount}
                  </p>
                </div>
              </div>
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#5C4E48]">
                  Strategy Evaluation Considerations:
                </p>
                <div className="flex flex-wrap gap-2">
                  {paper.sections.experimentalSetup.considerations.map((c) => (
                    <span
                      key={c}
                      className="rounded-md border border-[#7F1D30]/25 bg-[#7F1D30]/[0.06] px-2.5 py-1 font-mono text-[11px] font-medium text-[#5E1223]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Keywords & Archive Record Note */}
          <section className="space-y-4 border-t border-[#1B1618]/12 pt-5">
            <ResearchKeywords
              keywords={paper.keywords}
              accentTheme={paper.accentTheme}
              baseDelay={0.1}
              reducedMotion={reducedMotion}
            />
            <p className="rounded-lg border border-[#1B1618]/10 bg-white/50 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-[#5C4E48]">
              {paper.sections.archiveNote}
            </p>
          </section>

          {/* Footer Navigation */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1B1618]/15 pt-5">
            <button
              type="button"
              onClick={onBackToArchive}
              className="inline-flex items-center gap-2 rounded-lg border border-[#1B1618]/25 bg-white/75 px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1B1618] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#7F1D30]/50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              BACK TO ARCHIVE
            </button>

            <button
              type="button"
              onClick={() => onSelectPaper(otherPaper.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] transition focus:outline-none ${
                isBurgundy
                  ? "bg-[#0D4A33] hover:bg-[#136547]"
                  : "bg-[#6D1426] hover:bg-[#881337]"
              }`}
            >
              READ{" "}
              {otherPaper.id === "adversarial-fuzzy-racing"
                ? "ADVERSARIAL RACING"
                : "ACO SWARM"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </footer>
        </div>
      </motion.article>
    </div>
  );
};
