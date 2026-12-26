import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { DesktopAppId, getAppMeta } from "../types/workspace";

export interface GuidedTourStep {
  id: string;
  targetId?: DesktopAppId;
  title: string;
  description: string;
  isFinish?: boolean;
}

export const GUIDED_TOUR_STEPS: GuidedTourStep[] = [
  {
    id: "about",
    targetId: "about",
    title: "ABOUT ME",
    description:
      "Meet Sarah, explore her background and discover her professional profile. You can also download her resume and find her contact details here.",
  },
  {
    id: "experience",
    targetId: "experience",
    title: "EXPERIENCE",
    description:
      "Explore internships, professional experience and real-world engineering contributions.",
  },
  {
    id: "projects",
    targetId: "projects",
    title: "PROJECTS",
    description:
      "Discover AI/ML projects, full-stack applications and engineering experiments.",
  },
  {
    id: "research",
    targetId: "research",
    title: "RESEARCH",
    description:
      "Explore research contributions, including adversarial research and recommendation systems using Ant Colony Optimization.",
  },
  {
    id: "skills",
    targetId: "skills",
    title: "SKILLS",
    description:
      "Explore programming languages, AI/ML frameworks, databases and engineering tools.",
  },
  {
    id: "education",
    targetId: "education",
    title: "EDUCATION",
    description:
      "Follow Sarah's academic journey from school to university, including academic achievements.",
  },
  {
    id: "finish",
    title: "Your workspace is ready.",
    description: "Explore Sarah's engineering journey.",
    isFinish: true,
  },
];

interface DesktopGuidedTourProps {
  active: boolean;
  stepIndex: number;
  onStepChange: (nextIndex: number) => void;
  onComplete: () => void;
  onSkip: () => void;
  reducedMotion: boolean;
}

interface AnchorLayout {
  cardLeft: number;
  cardBottom: number;
  cardWidth: number;
  arrowOffsetX: number;
}

export const DesktopGuidedTour: React.FC<DesktopGuidedTourProps> = ({
  active,
  stepIndex,
  onStepChange,
  onComplete,
  onSkip,
  reducedMotion,
}) => {
  const step = GUIDED_TOUR_STEPS[stepIndex] ?? GUIDED_TOUR_STEPS[0];
  const [layout, setLayout] = useState<AnchorLayout | null>(null);

  const measureAnchor = useCallback(() => {
    if (!active || step.isFinish || !step.targetId) {
      setLayout(null);
      return;
    }

    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>(`[data-tour-id="${step.targetId}"]`)
    );
    const visibleTarget =
      candidates.find((node) => node.offsetParent !== null) ??
      Array.from(document.querySelectorAll<HTMLElement>('[data-tour-id="more"]')).find(
        (node) => node.offsetParent !== null
      );
    if (!visibleTarget) {
      setLayout(null);
      return;
    }

    const rect = visibleTarget.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardWidth = Math.min(340, vw - 24);
    const targetCenterX = rect.left + rect.width / 2;

    const cardLeft = Math.max(
      12,
      Math.min(vw - cardWidth - 12, Math.round(targetCenterX - cardWidth / 2))
    );
    const cardBottom = Math.max(108, Math.round(vh - rect.top + 26));
    const arrowOffsetX = Math.max(
      24,
      Math.min(cardWidth - 24, Math.round(targetCenterX - cardLeft))
    );

    setLayout({ cardLeft, cardBottom, cardWidth, arrowOffsetX });
  }, [active, step]);

  // Scroll target icon cleanly into horizontal dock view on mobile & re-measure
  useEffect(() => {
    if (!active) return;

    if (!step.isFinish && step.targetId) {
      const el = document.querySelector<HTMLElement>(
        `[data-tour-id="${step.targetId}"]`
      );
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }

    measureAnchor();
    const rafId = window.requestAnimationFrame(measureAnchor);
    const tId = window.setTimeout(measureAnchor, 220);

    window.addEventListener("resize", measureAnchor);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(tId);
      window.removeEventListener("resize", measureAnchor);
    };
  }, [active, stepIndex, step, measureAnchor, reducedMotion]);

  // Keyboard navigation during active tour
  useEffect(() => {
    if (!active) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onSkip();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (stepIndex < GUIDED_TOUR_STEPS.length - 1) {
          onStepChange(stepIndex + 1);
        } else {
          onComplete();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (stepIndex > 0) {
          onStepChange(stepIndex - 1);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, stepIndex, onStepChange, onComplete, onSkip]);

  if (!active) return null;

  const targetMeta = step.targetId ? getAppMeta(step.targetId) : null;
  const accentHex = targetMeta?.accent ?? "#B99AFF";
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === GUIDED_TOUR_STEPS.length - 1;

  return (
    <>
      {/* Subtle Desktop Spotlight Scrim (sits above desktop widgets [z-10], below Dock [z-50]) */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reducedMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.35 }}
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-[#04060C]/62 backdrop-blur-[2px]"
      />

      <AnimatePresence mode="wait">
        {step.isFinish ? (
          /* STEP 8 — FINISH CENTERED CARD */
          <motion.div
            key="tour-finish"
            role="dialog"
            aria-label="Workspace onboarding complete"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#B99AFF]/35 bg-[#090C18]/92 p-6 text-center shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(139,92,246,0.2)] backdrop-blur-2xl"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B99AFF]">
              SARAH PORTFOLIO READY
            </p>
            <h2 className="mt-2 font-jakarta text-xl sm:text-2xl font-bold text-white">
              {step.title}
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
              {step.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onStepChange(stepIndex - 1)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[10.5px] text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous
              </button>
              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F1FF] px-5 py-2.5 font-manrope text-[13px] font-semibold tracking-[0.01em] text-[#100B20] shadow-[0_0_28px_rgba(185,154,255,0.45)] transition hover:bg-[#E7DCFF]"
              >
                Explore SARAH PORTFOLIO
              </button>
            </div>
          </motion.div>
        ) : (
          /* STEPS 1–7 — FLOATING GLASSMORPHISM TOOLTIP ANCHORED ABOVE REAL DOCK ICON */
          layout && (
            <motion.aside
              key={step.id}
              role="dialog"
              aria-label={`Guided tour step ${stepIndex + 1}: ${step.title}`}
              initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: layout.cardLeft,
                bottom: layout.cardBottom,
                width: layout.cardWidth,
                borderColor: `${accentHex}55`,
                boxShadow: `0 24px 60px rgba(0,0,0,0.82), 0 0 36px ${accentHex}24`,
              }}
              className="fixed z-50 rounded-2xl border bg-[#090D18]/92 p-4 text-left backdrop-blur-2xl"
            >
              {/* Top Step Counter & Skip Control */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: accentHex,
                      boxShadow: `0 0 10px ${accentHex}`,
                    }}
                  />
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: accentHex }}
                  >
                    {step.title}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onSkip}
                  aria-label="Skip guided tour"
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <span>Skip Tour</span>
                  <X className="h-3 w-3" />
                </button>
              </div>

              <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-200">
                {step.description}
              </p>

              {/* Step Controls */}
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                <button
                  type="button"
                  disabled={isFirst}
                  onClick={() => onStepChange(Math.max(0, stepIndex - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-slate-300 transition hover:border-white/30 hover:text-white disabled:opacity-35 disabled:pointer-events-none"
                >
                  <ChevronLeft className="h-3 w-3" />
                  Previous
                </button>

                <span className="font-mono text-[9.5px] text-slate-500">
                  Click icon or Next
                </span>

                <button
                  type="button"
                  onClick={() =>
                    isLast ? onComplete() : onStepChange(stepIndex + 1)
                  }
                  style={{
                    backgroundColor: accentHex,
                    color: "#090C16",
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition hover:brightness-110"
                >
                  <span>{stepIndex === GUIDED_TOUR_STEPS.length - 2 ? "Finish" : "Next"}</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>

              {/* Thin Animated Directional Arrow Pointing Directly Toward Real Dock Icon */}
              <motion.div
                aria-hidden="true"
                animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ left: layout.arrowOffsetX }}
                className="pointer-events-none absolute -bottom-7 -translate-x-1/2 flex flex-col items-center"
              >
                <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
                  <line
                    x1="10"
                    y1="0"
                    x2="10"
                    y2="18"
                    stroke={accentHex}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4.5 13L10 20L15.5 13"
                    stroke={accentHex}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </motion.aside>
          )
        )}
      </AnimatePresence>
    </>
  );
};
