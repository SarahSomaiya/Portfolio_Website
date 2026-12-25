import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { ResearchPaperConfig } from "../researchConfig";
import { PaperOpeningAnimation } from "./PaperOpeningAnimation";
import { ResearchTitleReveal } from "./ResearchTitleReveal";
import { ResearchAbstract } from "./ResearchAbstract";
import { ResearchKeywords } from "./ResearchKeywords";

interface ResearchPaperCoverProps {
  paper: ResearchPaperConfig;
  enterDelay: number;
  onReadPaper: (id: ResearchPaperConfig["id"]) => void;
  onHoverChange?: (theme: "archive" | "burgundy" | "emerald") => void;
  reducedMotion?: boolean;
}

const BurgundyCircuitMotif: React.FC = () => (
  <svg viewBox="0 0 260 72" fill="none" className="h-14 w-full" aria-hidden="true">
    <path
      d="M12 52 C26 22, 68 14, 108 32 C138 45, 160 54, 198 26 C220 10, 240 20, 248 42"
      stroke="#881337"
      strokeOpacity="0.45"
      strokeWidth="1.4"
      strokeDasharray="4 4"
    />
    <path
      d="M12 56 C32 32, 72 24, 110 38 C140 50, 164 56, 200 32"
      stroke="#B45309"
      strokeOpacity="0.35"
      strokeWidth="1"
    />
    {/* MCTS search decision nodes */}
    <circle cx="108" cy="32" r="3" fill="#881337" />
    <line x1="108" y1="32" x2="128" y2="16" stroke="#881337" strokeOpacity="0.4" strokeWidth="1" />
    <line x1="108" y1="32" x2="132" y2="52" stroke="#881337" strokeOpacity="0.4" strokeWidth="1" />
    <circle cx="128" cy="16" r="2.2" fill="#B45309" />
    <circle cx="132" cy="52" r="2.2" fill="#881337" />
    <circle cx="198" cy="26" r="3.2" fill="#B45309" />
  </svg>
);

const EmeraldSwarmMotif: React.FC = () => (
  <svg viewBox="0 0 260 72" fill="none" className="h-14 w-full" aria-hidden="true">
    <path d="M16 48 Q78 14 134 36 T244 22" stroke="#065F46" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="3 4" />
    <path d="M22 22 Q90 54 148 30 T238 52" stroke="#B45309" strokeOpacity="0.4" strokeWidth="1.1" />
    {[
      [16, 48],
      [78, 25],
      [134, 36],
      [194, 28],
      [244, 22],
      [92, 42],
      [238, 52],
    ].map(([cx, cy], idx) => (
      <g key={idx}>
        <circle cx={cx} cy={cy} r="5.5" stroke="#065F46" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="2.2" fill={idx % 2 === 0 ? "#065F46" : "#B45309"} />
      </g>
    ))}
  </svg>
);

export const ResearchPaperCover: React.FC<ResearchPaperCoverProps> = ({
  paper,
  enterDelay,
  onReadPaper,
  onHoverChange,
  reducedMotion = false,
}) => {
  const isBurgundy = paper.accentTheme === "burgundy";

  return (
    <PaperOpeningAnimation delay={enterDelay} reducedMotion={reducedMotion} className="h-full">
      <motion.article
        whileHover={reducedMotion ? undefined : { y: -6 }}
        transition={{ type: "spring", stiffness: 250, damping: 24 }}
        onMouseEnter={() => onHoverChange?.(paper.accentTheme)}
        onMouseLeave={() => onHoverChange?.("archive")}
        style={{ backgroundColor: paper.paperTintHex }}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#D4AF63]/40 p-6 sm:p-7 text-[#1B1618] shadow-[0_28px_70px_rgba(0,0,0,0.68),0_2px_0_rgba(255,255,255,0.4)_inset]"
      >
        {/* Subtle physical paper texture + vertical binding rule */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(80,60,40,0.08) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 top-0 w-1.5 ${
            isBurgundy ? "bg-[#7F1D30]" : "bg-[#0F5132]"
          }`}
        />

        {/* Upper Folio Metadata & Paper Diagram */}
        <div className="relative pl-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1B1618]/12 pb-3">
            <span
              className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${
                isBurgundy ? "text-[#7F1D30]" : "text-[#0F5132]"
              }`}
            >
              {paper.publicationStatusLabel}
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5C4E48]">
              {paper.isProvisionalTitle ? "Provisional Title" : "Preprint Record"}
            </span>
          </div>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B5A52]">
            {paper.category}
          </p>

          {/* Animated Title */}
          <ResearchTitleReveal
            title={paper.title}
            baseDelay={enterDelay + 0.18}
            reducedMotion={reducedMotion}
            className="mt-2 font-editorial text-2xl sm:text-[26px] font-bold leading-[1.18] tracking-[-0.01em] text-[#171214]"
          />

          {/* Subtle bespoke schematic motif per paper */}
          <div className="my-3 rounded-lg border border-[#1B1618]/10 bg-white/45 px-3 py-1">
            {isBurgundy ? <BurgundyCircuitMotif /> : <EmeraldSwarmMotif />}
          </div>

          {/* Animated Abstract */}
          <ResearchAbstract
            abstract={paper.abstract}
            delay={enterDelay + 0.55}
            reducedMotion={reducedMotion}
            className="text-xs sm:text-[13px] leading-relaxed text-[#332B2E]"
          />
        </div>

        {/* Lower Keywords & Read Paper CTA */}
        <div className="relative mt-5 space-y-4 border-t border-[#1B1618]/12 pt-4 pl-2">
          <ResearchKeywords
            keywords={paper.keywords}
            accentTheme={paper.accentTheme}
            baseDelay={enterDelay + 0.72}
            reducedMotion={reducedMotion}
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="font-mono text-[10px] text-[#6B5A52]">
              {paper.documentScopeLabel}
            </span>
            <button
              type="button"
              onClick={() => onReadPaper(paper.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6EE] transition focus:outline-none focus:ring-2 ${
                isBurgundy
                  ? "bg-[#6D1426] hover:bg-[#881337] focus:ring-[#9F1239]/60"
                  : "bg-[#0D4A33] hover:bg-[#136547] focus:ring-[#10B981]/60"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              READ PAPER
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </motion.article>
    </PaperOpeningAnimation>
  );
};
