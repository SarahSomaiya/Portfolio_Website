import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  AcademicMilestoneData,
  EDUCATION_MILESTONES,
  TIMELINE_INTRO_MS,
} from "./education/educationConfig";
import { EducationAtmosphere } from "./education/components/EducationAtmosphere";
import { AcademicEmblem } from "./education/components/AcademicEmblem";

interface EducationAppProps {
  reducedMotion?: boolean;
}

type JourneyPhase = "drawing" | "stage" | "complete";

interface AnimatedScoreCounterProps {
  start: number;
  target: number;
  decimals: number;
  suffix: string;
  triggerKey: string;
  reducedMotion: boolean;
}

const AnimatedScoreCounter: React.FC<AnimatedScoreCounterProps> = ({
  start,
  target,
  decimals,
  suffix,
  triggerKey,
  reducedMotion,
}) => {
  const [value, setValue] = useState<number>(reducedMotion ? target : start);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const durationMs = 1150;
    const startTime = performance.now();
    setValue(start);

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(start + (target - start) * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [start, target, triggerKey, reducedMotion]);

  return (
    <span className="tabular-nums">
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const StageIcon: React.FC<{ index: 1 | 2 | 3; className?: string }> = ({
  index,
  className = "h-3.5 w-3.5",
}) => {
  if (index === 1) return <BookOpen className={className} />;
  if (index === 2) return <Award className={className} />;
  return <GraduationCap className={className} />;
};

export const EducationApp: React.FC<EducationAppProps> = ({
  reducedMotion = false,
}) => {
  const [introPhase, setIntroPhase] = useState<JourneyPhase>(
    reducedMotion ? "complete" : "drawing"
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(!reducedMotion);
  const [activeIdx, setActiveIdx] = useState<number>(reducedMotion ? 2 : 0);
  const [highestReachedIdx, setHighestReachedIdx] = useState<number>(
    reducedMotion ? 2 : 0
  );
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [replayNonce, setReplayNonce] = useState<number>(0);

  // Clean sync when reducedMotion preference changes dynamically
  useEffect(() => {
    if (reducedMotion) {
      setIsPlaying(false);
      setIntroPhase("complete");
      setActiveIdx(2);
      setHighestReachedIdx(2);
    }
  }, [reducedMotion]);

  // Automated Journey State Machine:
  // 1s timeline draw reset -> Stage 01 (4s) -> Stage 02 (4s) -> Stage 03 (5s) -> Complete (stops cleanly)
  useEffect(() => {
    if (reducedMotion || !isPlaying || introPhase === "complete") {
      return;
    }

    if (introPhase === "drawing") {
      const id = window.setTimeout(() => {
        setDirection(1);
        setActiveIdx(0);
        setHighestReachedIdx(0);
        setIntroPhase("stage");
      }, TIMELINE_INTRO_MS);
      return () => window.clearTimeout(id);
    }

    const stageDuration = EDUCATION_MILESTONES[activeIdx]?.stageDurationMs ?? 4000;
    const id = window.setTimeout(() => {
      if (activeIdx < EDUCATION_MILESTONES.length - 1) {
        const nextIdx = activeIdx + 1;
        setDirection(1);
        setActiveIdx(nextIdx);
        setHighestReachedIdx((prev) => Math.max(prev, nextIdx));
      } else {
        setHighestReachedIdx(EDUCATION_MILESTONES.length - 1);
        setIntroPhase("complete");
        setIsPlaying(false);
      }
    }, stageDuration);

    return () => window.clearTimeout(id);
  }, [introPhase, isPlaying, activeIdx, replayNonce, reducedMotion]);

  // Manual milestone selection always pauses automatic progression
  const handleManualSelect = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= EDUCATION_MILESTONES.length) return;
      setIsPlaying(false);
      setIntroPhase((prev) => (prev === "drawing" ? "stage" : prev));
      setDirection(nextIdx >= activeIdx ? 1 : -1);
      setActiveIdx(nextIdx);
      setHighestReachedIdx((prev) => Math.max(prev, nextIdx));
    },
    [activeIdx]
  );

  const handleTogglePlayPause = useCallback(() => {
    if (reducedMotion) return;
    if (introPhase === "complete") {
      // Restart full journey if already finished
      setDirection(1);
      setActiveIdx(0);
      setHighestReachedIdx(0);
      setIntroPhase("drawing");
      setIsPlaying(true);
      setReplayNonce((n) => n + 1);
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [introPhase, reducedMotion]);

  const handleReplay = useCallback(() => {
    setDirection(1);
    setActiveIdx(0);
    setHighestReachedIdx(0);
    if (reducedMotion) {
      setIntroPhase("complete");
      setIsPlaying(false);
    } else {
      setIntroPhase("drawing");
      setIsPlaying(true);
    }
    setReplayNonce((n) => n + 1);
  }, [reducedMotion]);

  // Arrow-key navigation pauses automatic progression cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        handleManualSelect(Math.min(EDUCATION_MILESTONES.length - 1, activeIdx + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        handleManualSelect(Math.max(0, activeIdx - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, handleManualSelect]);

  const current: AcademicMilestoneData = EDUCATION_MILESTONES[activeIdx];
  const trackProgressPct =
    introPhase === "drawing"
      ? 0
      : activeIdx === 0
      ? 0
      : activeIdx === 1
      ? 50
      : 100;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#070B16] text-[#FAF6EE]">
      {/* Scoped Midnight Navy & Champagne-Gold Academic Atmosphere */}
      <EducationAtmosphere reducedMotion={reducedMotion} />

      {/* Header: Editorial Record Label + Playback Controls + Stage Breadcrumb */}
      <header className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#E5C17A]/15 bg-[#080D1B]/75 px-4 py-3 backdrop-blur-md sm:px-7">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`h-2 w-2 shrink-0 rounded-full bg-[#E5C17A] shadow-[0_0_10px_rgba(229,193,122,0.75)] ${
              isPlaying && !reducedMotion ? "animate-pulse" : ""
            }`}
          />
          <div className="min-w-0">
            <h1 className="font-instrument text-sm sm:text-[15px] font-semibold tracking-tight text-[#FAF6EE]">
              Academic Journey
            </h1>
            <p className="truncate font-dm text-[11px] text-[#E5C17A]/75">
              Doha, Qatar · Manipal University Jaipur
            </p>
          </div>
        </div>

        {/* Center/Right Controls: Progress Pills + Previous/Next + Pause/Resume + Replay */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Interactive Breadcrumb: School -> Senior Secondary -> University */}
          <nav
            aria-label="Academic progression stages"
            className="hidden lg:flex items-center gap-1 rounded-full border border-[#E5C17A]/20 bg-[#0A1124]/80 px-2 py-1"
          >
            {EDUCATION_MILESTONES.map((stage, idx) => {
              const isActive = introPhase !== "drawing" && idx === activeIdx;
              const isVisited = idx <= highestReachedIdx;
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => handleManualSelect(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-dm text-[11px] font-medium transition ${
                      isActive
                        ? "bg-[#E5C17A]/20 text-[#FAF6EE] ring-1 ring-[#E5C17A]/50 shadow-[0_0_14px_rgba(229,193,122,0.2)]"
                        : isVisited
                        ? "text-[#F5E6C4]/80 hover:bg-white/[0.04]"
                        : "text-slate-500 hover:bg-white/[0.04] hover:text-slate-300"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive
                          ? "bg-[#E5C17A]"
                          : isVisited
                          ? "bg-[#E5C17A]/55"
                          : "bg-slate-600"
                      }`}
                    />
                    <span>{stage.progressStep}</span>
                  </button>
                  {idx < EDUCATION_MILESTONES.length - 1 && (
                    <ArrowRight
                      className="h-3 w-3 shrink-0 text-[#E5C17A]/35"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Compact Playback & Stepper Cluster */}
          <div className="flex items-center gap-1 rounded-full border border-[#E5C17A]/20 bg-[#0A1124]/85 p-1">
            <button
              type="button"
              onClick={() => handleManualSelect(activeIdx - 1)}
              disabled={introPhase !== "drawing" && activeIdx === 0}
              aria-label="Previous milestone"
              title="Previous milestone"
              className="flex h-6 w-6 items-center justify-center rounded-full text-[#E5C17A] transition hover:bg-[#E5C17A]/15 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => handleManualSelect(activeIdx + 1)}
              disabled={
                introPhase !== "drawing" && activeIdx === EDUCATION_MILESTONES.length - 1
              }
              aria-label="Next milestone"
              title="Next milestone"
              className="flex h-6 w-6 items-center justify-center rounded-full text-[#E5C17A] transition hover:bg-[#E5C17A]/15 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            {!reducedMotion && introPhase !== "complete" && (
              <button
                type="button"
                onClick={handleTogglePlayPause}
                aria-label={isPlaying ? "Pause automatic progression" : "Resume automatic progression"}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-dm text-[11px] font-medium transition ${
                  isPlaying
                    ? "bg-[#E5C17A]/18 text-[#FAF6EE] hover:bg-[#E5C17A]/28"
                    : "bg-white/[0.06] text-[#F5E6C4] hover:bg-[#E5C17A]/18"
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3 w-3 text-[#E5C17A]" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#E5C17A]" />
                    <span className="hidden sm:inline">Resume</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay academic journey"
              title="Replay Academic Journey"
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-dm text-[11px] font-medium text-[#E5C17A]/90 transition hover:bg-[#E5C17A]/15 hover:text-[#FAF6EE]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Replay</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <div className="relative z-10 flex flex-1 flex-col justify-between overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-9 sm:py-6">
        {/* Top / Center Spotlight Showcase */}
        <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center py-2 sm:py-3">
          <AnimatePresence mode="wait" custom={direction}>
            {introPhase === "drawing" ? (
              <motion.div
                key={`intro-draw-${replayNonce}`}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="mx-auto flex w-full max-w-xl flex-col items-center py-8 text-center"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5C17A]/85">
                  Academic Chronicle
                </span>
                <h2 className="mt-2 font-editorial text-4xl font-semibold italic text-[#FAF6EE] sm:text-5xl">
                  From Doha to Jaipur
                </h2>
                <p className="mt-2 font-dm text-sm text-slate-300/90">
                  School → Senior Secondary → University
                </p>
              </motion.div>
            ) : (
              <motion.article
                key={`${current.id}-${replayNonce}`}
                custom={direction}
                initial={reducedMotion ? false : { opacity: 0, y: direction * 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: direction * -14 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8"
              >
                {/* Left Column: Stage Label, Animated Numerical Score / CGPA, Stage Title */}
                <div className="flex flex-col lg:col-span-5">
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <span className="h-px w-8 bg-[#E5C17A]/70" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5C17A]">
                      {current.progressStep}
                    </span>
                  </motion.div>

                  {/* Smooth Numerical Count-Up Display */}
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="mt-2.5 flex items-baseline gap-3"
                  >
                    <span className="font-editorial text-[48px] font-semibold italic leading-[0.95] tracking-tight text-[#FAF6EE] sm:text-[74px]">
                      <AnimatedScoreCounter
                        start={current.metricStart}
                        target={current.metricTarget}
                        decimals={current.metricDecimals}
                        suffix={current.metricSuffix}
                        triggerKey={`${current.id}-${replayNonce}`}
                        reducedMotion={reducedMotion}
                      />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5C17A]">
                        {current.metricUnit}
                      </span>
                      <span className="font-dm text-xs text-slate-400">
                        {current.metricLabel}
                      </span>
                    </div>
                  </motion.div>

                  <motion.p
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: 0.16 }}
                    className="mt-3 font-editorial text-2xl italic text-[#F5E6C4]/95 sm:text-[28px]"
                  >
                    {current.stageTitle}
                  </motion.p>
                </div>

                {/* Right Column: Staggered Institution Details & Stage-Attached Achievement Card */}
                <div className="flex flex-col lg:col-span-7">
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: 0.12 }}
                    className="flex flex-wrap items-start justify-between gap-4"
                  >
                    <div>
                      <h2 className="font-instrument text-xl font-semibold tracking-tight text-[#FAF6EE] sm:text-2xl">
                        {current.institution}
                      </h2>
                      <p className="mt-1 font-dm text-sm font-medium text-[#E5C17A]">
                        {current.boardOrDegree}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <AcademicEmblem
                        kind={current.emblem}
                        className="h-14 w-14 sm:h-16 sm:w-16"
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.18 }}
                    className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] text-slate-300/85"
                  >
                    <span>{current.period}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#9EC5B5]">
                      <MapPin className="h-3 w-3 text-[#E5C17A]" />
                      {current.location}
                    </span>
                  </motion.div>

                  <motion.p
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: 0.24 }}
                    className="mt-4 font-dm text-sm leading-relaxed text-slate-300"
                  >
                    {current.summary}
                  </motion.p>

                  <motion.p
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: 0.3 }}
                    className="mt-2 font-dm text-xs leading-relaxed text-slate-400"
                  >
                    {current.progressionNote}
                  </motion.p>

                  {/* Stage-Attached Achievement Card (Scholarship on Class X ONLY; Dean's List on MUJ ONLY) */}
                  {current.achievement && (
                    <motion.div
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, y: 18, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: reducedMotion ? 0 : 0.42,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="mt-5 flex items-center gap-3.5 rounded-xl border border-[#E5C17A]/40 bg-[linear-gradient(135deg,rgba(229,193,122,0.14)_0%,rgba(12,19,37,0.9)_75%)] px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.4),0_0_24px_rgba(229,193,122,0.12)]"
                    >
                      <AcademicEmblem
                        kind={current.achievement.emblem}
                        className="h-11 w-11 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-instrument text-sm font-semibold text-[#FAF6EE]">
                            {current.achievement.title}
                          </span>
                          <span className="rounded-full border border-[#E5C17A]/35 bg-[#E5C17A]/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#F5E6C4]">
                            {current.achievement.subtitle}
                          </span>
                        </div>
                        <p className="mt-0.5 font-dm text-xs leading-snug text-slate-300">
                          {current.achievement.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {/* Connected 3-Milestone Animated Timeline Track */}
        <section
          aria-label="Connected Academic Timeline"
          className="relative mx-auto mt-3 w-full max-w-5xl pt-5"
        >
          {/* Desktop Horizontal Self-Drawing Track + Active Gold Progress & Moving Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative hidden md:block"
          >
            {/* Full archive hairline */}
            <div className="absolute left-6 right-6 top-3 border-t border-dotted border-[#E5C17A]/22" />

            {/* Base connected spine spanning dead-center from Stage 01 (16.67%) to Stage 03 (83.33%) */}
            <div className="relative mx-auto h-[2px] w-[66.6667%] translate-y-[11px] overflow-visible">
              <motion.div
                key={`draw-spine-${replayNonce}`}
                initial={reducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-[#E5C17A]/25"
              />

              {/* Animated Gold Progress Fill advancing between milestones */}
              <motion.div
                animate={{ width: `${trackProgressPct}%` }}
                transition={{
                  duration: reducedMotion ? 0 : 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-[#E5C17A]/70 via-[#E5C17A] to-[#FAF0D7] shadow-[0_0_16px_rgba(229,193,122,0.55)]"
              />

              {/* Subtle Moving Gold Highlight Gliding Along Active Track */}
              {introPhase !== "drawing" && !reducedMotion && (
                <motion.span
                  animate={{ left: `${trackProgressPct}%` }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-1/2 h-2.5 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FAF0D7] to-transparent opacity-80 blur-[2px]"
                />
              )}
            </div>
          </div>

          {/* Connected Vertical Gold Spine on Mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-4 top-8 w-[2px] overflow-hidden rounded-full bg-[#E5C17A]/18 md:hidden"
          >
            <motion.div
              key={`draw-vspine-${replayNonce}`}
              initial={reducedMotion ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top center" }}
              className="h-full w-full bg-gradient-to-b from-[#E5C17A]/60 via-[#E5C17A] to-[#F3D999]"
            />
          </div>

          {/* Three Sequentially Revealed Milestones */}
          <div className="grid grid-cols-1 gap-3.5 pl-9 md:grid-cols-3 md:gap-5 md:pl-0 md:pt-5">
            {EDUCATION_MILESTONES.map((stage, idx) => {
              const isActive = introPhase !== "drawing" && idx === activeIdx;
              const isLit =
                introPhase === "complete" ||
                (introPhase === "stage" && idx <= highestReachedIdx);
              const isExpanded = hoveredIdx === idx || isActive;

              return (
                <motion.div
                  key={`${stage.id}-${replayNonce}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: reducedMotion ? 0 : 0.18 + idx * 0.26,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="relative flex flex-col items-stretch"
                >
                  {/* Desktop Node Marker + Upward Champagne-Gold Spotlight Cone */}
                  <div className="relative mb-2 hidden justify-center md:flex">
                    {isActive && (
                      <motion.div
                        layoutId={reducedMotion ? undefined : "edu-active-cone"}
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 250, damping: 25 }}
                        className="pointer-events-none absolute -top-11 h-12 w-24"
                        style={{
                          background:
                            "radial-gradient(ellipse 55% 95% at 50% 100%, rgba(229, 193, 122, 0.38) 0%, rgba(229, 193, 122, 0.08) 52%, transparent 80%)",
                          clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
                        }}
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleManualSelect(idx)}
                      aria-label={`Jump to ${stage.stageTitle}`}
                      className={`relative z-10 flex h-6 w-6 -translate-y-4 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "scale-[1.15] border-[#FAF6EE] bg-[#E5C17A] text-[#070B16] shadow-[0_0_22px_rgba(229,193,122,0.9)]"
                          : isLit
                          ? "border-[#E5C17A]/75 bg-[#191512] text-[#E5C17A] shadow-[0_0_12px_rgba(229,193,122,0.3)] hover:scale-105"
                          : "border-[#E5C17A]/35 bg-[#0B1224] text-[#E5C17A]/60 hover:border-[#E5C17A]"
                      }`}
                    >
                      <StageIcon index={stage.index} className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Mobile Left Spine Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] top-5 z-10 flex h-4 w-4 items-center justify-center rounded-full border md:hidden ${
                      isActive
                        ? "border-[#FAF6EE] bg-[#E5C17A] shadow-[0_0_14px_rgba(229,193,122,0.85)]"
                        : isLit
                        ? "border-[#E5C17A]/70 bg-[#191512]"
                        : "border-[#E5C17A]/35 bg-[#0A1123]"
                    }`}
                  />

                  {/* Interactive Milestone Timeline Card */}
                  <button
                    type="button"
                    onClick={() => handleManualSelect(idx)}
                    className={`group flex w-full flex-col rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#E5C17A]/55 ${
                      isActive
                        ? "border-[#E5C17A]/60 bg-[linear-gradient(155deg,rgba(229,193,122,0.16)_0%,rgba(11,17,33,0.92)_72%)] shadow-[0_14px_38px_rgba(0,0,0,0.48),0_0_26px_rgba(229,193,122,0.14)]"
                        : isLit
                        ? "border-[#E5C17A]/26 bg-[#0B1224]/85 hover:border-[#E5C17A]/48"
                        : "border-[#E5C17A]/14 bg-[#090F1E]/70 opacity-75 hover:opacity-100 hover:border-[#E5C17A]/35"
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5C17A]/90">
                          {stage.progressStep}
                        </span>
                        <h3 className="mt-0.5 font-instrument text-[15px] font-semibold text-[#FAF6EE]">
                          {stage.stageTitle}
                        </h3>
                      </div>

                      <div className="rounded-lg border border-[#E5C17A]/35 bg-[#E5C17A]/10 px-2.5 py-1 text-right">
                        <span className="block font-editorial text-lg italic font-semibold leading-none text-[#FAF6EE]">
                          {stage.metricValue}
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-wider text-[#E5C17A]/80">
                          {stage.metricUnit}
                        </span>
                      </div>
                    </div>

                    <p className="mt-1.5 font-dm text-xs font-medium text-[#F5E6C4]/90 line-clamp-1">
                      {stage.institution}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400">
                      <span>{stage.period}</span>
                      <span>{stage.location}</span>
                    </div>

                    {/* Subtle Timed Stage Progress Bar while Auto-Playing Active Stage */}
                    {isActive && isPlaying && introPhase === "stage" && !reducedMotion && (
                      <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-[#E5C17A]/15">
                        <motion.div
                          key={`stage-timer-${stage.id}-${replayNonce}`}
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: stage.stageDurationMs / 1000,
                            ease: "linear",
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-[#E5C17A] to-[#FAF0D7]"
                        />
                      </div>
                    )}

                    {/* Stage-specific recognition pill */}
                    {stage.achievement && (
                      <div className="mt-2.5 inline-flex items-center gap-1.5 self-start rounded-full border border-[#E5C17A]/32 bg-[#E5C17A]/10 px-2.5 py-0.5 font-dm text-[11px] font-medium text-[#F5E6C4]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E5C17A]" />
                        <span>{stage.achievement.title}</span>
                      </div>
                    )}

                    {/* Subtle Hover Detail Expansion */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isExpanded
                          ? "mt-2.5 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden border-t border-[#E5C17A]/12 pt-2">
                        <p className="font-dm text-[11px] leading-relaxed text-slate-300/90">
                          {stage.boardOrDegree}
                          {stage.achievement
                            ? ` · ${stage.achievement.description}`
                            : ` · ${stage.progressionNote}`}
                        </p>
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
