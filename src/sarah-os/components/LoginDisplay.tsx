import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Lock,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
} from "lucide-react";
import { OpeningPhase } from "../types/workspace";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { useNetworkStatus } from "../hooks/useDeviceStatus";
import { ProfilePortrait } from "./ProfilePortrait";
import { NeuralAuroraBackdrop } from "./NeuralAuroraBackdrop";
import {
  playAccessGranted,
  playKeyTap,
  playMouseClick,
  playStageTick,
  playSubmitChime,
} from "../utils/soundEngine";

interface LoginDisplayProps {
  phase: OpeningPhase;
  onAuthorized: () => void;
  onCloseLaptop: () => void;
  reducedMotion: boolean;
}

// Predefined internal dummy string strictly for visual dot simulation (never displayed or stored)
const SIMULATED_PASSCODE = "neural0928";

const AUTH_STEPS = [
  { startAt: 0, completeAt: 34, label: "Verifying user profile..." },
  { startAt: 34, completeAt: 70, label: "Initializing personal workspace..." },
  { startAt: 70, completeAt: 99, label: "Launching SARAH PORTFOLIO..." },
] as const;

type CursorStage = "hidden" | "moving" | "hovering" | "clicking";

export const LoginDisplay: React.FC<LoginDisplayProps> = ({
  phase,
  onAuthorized,
  onCloseLaptop,
  reducedMotion,
}) => {
  const { soundMuted, setSoundMuted } = usePortfolioSettings();
  const isOnline = useNetworkStatus();
  const [typedCount, setTypedCount] = useState<number>(0);

  // Automated cursor choreography
  const [cursorStage, setCursorStage] = useState<CursorStage>("hidden");
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 420, y: 120 });
  const [buttonPressed, setButtonPressed] = useState<boolean>(false);

  // Authentication loading state
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [fontsReady, setFontsReady] = useState<boolean>(() => {
    if (typeof document === "undefined" || !("fonts" in document)) return true;
    return (
      document.fonts.check('400 32px "Lobster"') &&
      document.fonts.check('400 18px "Satisfy"') &&
      document.fonts.check('600 14px "Nunito Sans"')
    );
  });

  // Ensure Lobster, Satisfy & Nunito Sans are loaded before login text reveals
  useEffect(() => {
    if (fontsReady || typeof document === "undefined" || !("fonts" in document)) return;
    let active = true;
    const timeoutId = window.setTimeout(() => {
      if (active) setFontsReady(true);
    }, 300);

    Promise.all([
      document.fonts.load('400 36px "Lobster"'),
      document.fonts.load('400 22px "Satisfy"'),
      document.fonts.load('400 14px "Nunito Sans"'),
      document.fonts.load('600 14px "Nunito Sans"'),
      document.fonts.load('700 14px "Nunito Sans"'),
    ])
      .catch(() => {})
      .finally(() => {
        if (active) {
          window.clearTimeout(timeoutId);
          setFontsReady(true);
        }
      });

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, [fontsReady]);

  const panelRef = useRef<HTMLDivElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const mutedRef = useRef<boolean>(soundMuted);
  mutedRef.current = soundMuted;

  const loginTriggeredRef = useRef<boolean>(false);
  const lastStageIdxRef = useRef<number>(-1);
  const onAuthorizedRef = useRef(onAuthorized);
  onAuthorizedRef.current = onAuthorized;

  const triggerLogin = useCallback(() => {
    if (loginTriggeredRef.current) return;
    loginTriggeredRef.current = true;
    playSubmitChime(mutedRef.current);
    setCursorStage("hidden");
    setButtonPressed(false);
    setTypedCount(0); // Clear visual input immediately
    setProgress(0);
    setIsLoading(true);
  }, []);

  // Reset all state when laptop closes or transitions through opening/booting
  useEffect(() => {
    if (phase === "closed" || phase === "opening" || phase === "booting") {
      loginTriggeredRef.current = false;
      lastStageIdxRef.current = -1;
      setTypedCount(0);
      setCursorStage("hidden");
      setButtonPressed(false);
      setIsLoading(false);
      setProgress(0);
    }
  }, [phase]);

  // Single source of truth for automated login sequence (StrictMode-safe):
  // Wait ~1s -> Type masked dots -> Glide cursor -> Pause -> Click Enter
  useEffect(() => {
    if (phase !== "login" || isLoading || loginTriggeredRef.current) return;

    let cancelled = false;
    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
      return id;
    };

    if (reducedMotion) {
      schedule(() => {
        if (loginTriggeredRef.current) return;
        setTypedCount(SIMULATED_PASSCODE.length);
        playKeyTap(mutedRef.current);
      }, 280);
      schedule(() => {
        if (loginTriggeredRef.current) return;
        setButtonPressed(true);
      }, 620);
      schedule(() => {
        triggerLogin();
      }, 850);
      return () => {
        cancelled = true;
        timers.forEach((id) => window.clearTimeout(id));
      };
    }

    // 1. Wait ~1 second after login screen becomes visible
    let cursorDelay = 1000;

    // 2. Type each masked dot one-by-one with subtle mechanical keyboard sound
    for (let i = 1; i <= SIMULATED_PASSCODE.length; i++) {
      const stepJitter = i % 3 === 0 ? 125 : i % 2 === 0 ? 92 : 108;
      cursorDelay += stepJitter;
      const charIndex = i;
      schedule(() => {
        if (loginTriggeredRef.current) return;
        setTypedCount(charIndex);
        playKeyTap(mutedRef.current);
      }, cursorDelay);
    }

    // 3. Position cursor organically inside display and glide smoothly toward Enter
    const appearAt = cursorDelay + 240;
    schedule(() => {
      if (loginTriggeredRef.current) return;
      const panel = panelRef.current;
      const btn = enterBtnRef.current;
      if (panel && btn) {
        const pRect = panel.getBoundingClientRect();
        setCursorPos({
          x: Math.round(pRect.width * 0.74),
          y: Math.round(pRect.height * 0.34),
        });
      }
      setCursorStage("moving");
    }, appearAt);

    schedule(() => {
      if (loginTriggeredRef.current) return;
      const panel = panelRef.current;
      const btn = enterBtnRef.current;
      if (panel && btn) {
        const pRect = panel.getBoundingClientRect();
        const bRect = btn.getBoundingClientRect();
        setCursorPos({
          x: Math.round(bRect.left - pRect.left + bRect.width * 0.54),
          y: Math.round(bRect.top - pRect.top + bRect.height * 0.55),
        });
      }
    }, appearAt + 50);

    // 4. Pause briefly over Enter button
    const reachAt = appearAt + 920;
    schedule(() => {
      if (loginTriggeredRef.current) return;
      setCursorStage("hovering");
    }, reachAt);

    // 5. Visual click interaction + synchronized mouse-click sound
    const clickAt = reachAt + 280;
    schedule(() => {
      if (loginTriggeredRef.current) return;
      setCursorStage("clicking");
      setButtonPressed(true);
      playMouseClick(mutedRef.current);
    }, clickAt);

    // 6. Trigger actual login handler
    schedule(() => {
      triggerLogin();
    }, clickAt + 200);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [phase, isLoading, reducedMotion, triggerLogin]);

  // Smooth ~3.5s authentication checklist & progress sequence -> transitions directly into desktop
  useEffect(() => {
    if (!isLoading || phase !== "login") return;

    const totalMs = reducedMotion ? 950 : 3400;
    const startTime = performance.now();
    lastStageIdxRef.current = 0;
    let rafId = 0;
    let doneTimer: number | null = null;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / totalMs);
      const eased = 1 - Math.pow(1 - ratio, 1.25);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      const stageIdx = pct >= 70 ? 2 : pct >= 34 ? 1 : 0;
      if (stageIdx > lastStageIdxRef.current) {
        lastStageIdxRef.current = stageIdx;
        playStageTick(mutedRef.current);
      }

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        playAccessGranted(mutedRef.current);
        doneTimer = window.setTimeout(() => {
          onAuthorizedRef.current();
        }, reducedMotion ? 60 : 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
    };
  }, [isLoading, phase, reducedMotion]);

  if (phase !== "login" && phase !== "entering") {
    return null;
  }

  const maskedValue = SIMULATED_PASSCODE.slice(0, typedCount);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerLogin();
  };

  const isEntering = phase === "entering";

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={
        isEntering
          ? reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 1.58 }
          : { opacity: 1, scale: 1 }
      }
      exit={reducedMotion ? undefined : { opacity: 0, scale: 1.12 }}
      transition={{
        duration: isEntering ? (reducedMotion ? 0.25 : 0.95) : 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative z-20 mx-auto w-full max-w-[660px] px-3 sm:px-4"
    >
      {/* MacBook Precision Glass Bezel Frame matching outside 3D Neural Workspace */}
      <div className="relative overflow-hidden rounded-[22px] border border-[#B99AFF]/32 bg-[#080711] p-[6px] shadow-[0_32px_95px_rgba(0,0,0,0.92),0_0_75px_rgba(118,80,216,0.22)] sm:rounded-[26px] sm:p-[10px]">
        {/* Inner Display Panel: Neural Aurora Atmospheric Environment */}
        <div
          ref={panelRef}
          className="relative flex min-h-[380px] max-h-[calc(100dvh-5.5rem)] flex-col overflow-y-auto overflow-x-hidden rounded-[15px] border border-[#C4A7FF]/22 px-4 pb-5 pt-3 shadow-[inset_0_0_54px_rgba(124,58,237,0.18)] sm:min-h-[468px] sm:max-h-none sm:overflow-hidden sm:rounded-[18px] sm:px-8 sm:pb-6 sm:pt-3.5"
        >
          {/* Scoped Neural Aurora Particle, Nebula & Edge-Node Background */}
          <NeuralAuroraBackdrop reducedMotion={reducedMotion} />

          {/* Soft Perimeter Lavender Screen Illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] ring-1 ring-inset ring-[#C4A7FF]/18"
          />

          {/* Camera Notch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 z-10 flex h-5 w-28 -translate-x-1/2 items-center justify-center rounded-b-xl bg-[#080711] ring-1 ring-[#B99AFF]/10"
          >
            <span className="h-2 w-2 rounded-full bg-[#1A1030] ring-1 ring-[#B99AFF]/30" />
          </div>

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#B99AFF]/80">
            <span
              style={{ fontFamily: "'Satisfy', Georgia, cursive" }}
              className="font-satisfy text-[18px] sm:text-[19px] font-normal leading-none text-[#F4F0FF]/95"
            >
              Sarah Portfolio
            </span>
            <div
              style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
              className="flex items-center gap-2 font-nunito sm:gap-3"
            >
              <button
                type="button"
                onClick={() => setSoundMuted((m) => !m)}
                aria-pressed={soundMuted}
                aria-label={soundMuted ? "Unmute keyboard sounds" : "Mute keyboard sounds"}
                title={soundMuted ? "Enable sound" : "Mute sound"}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                  soundMuted
                    ? "text-[#B99AFF]/50 hover:bg-[#B99AFF]/10 hover:text-[#F4F0FF]"
                    : "text-[#B99AFF] hover:bg-[#B99AFF]/10 hover:text-[#F4F0FF]"
                }`}
              >
                {soundMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{soundMuted ? "Muted" : "Sound"}</span>
              </button>
              <span
                className={`inline-flex items-center gap-1 text-[11px] transition-colors duration-300 ${
                  isOnline ? "text-[#B99AFF]/85" : "text-rose-300"
                }`}
              >
                {isOnline ? (
                  <Wifi className="h-3.5 w-3.5 text-[#7DD3FC]/85" />
                ) : (
                  <WifiOff className="h-3.5 w-3.5 text-rose-400" />
                )}
                <span className="hidden sm:inline">{isOnline ? "Online" : "Offline"}</span>
              </span>
              <button
                type="button"
                onClick={onCloseLaptop}
                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-[#B99AFF]/75 transition hover:bg-[#B99AFF]/10 hover:text-[#F4F0FF]"
                title="Close laptop lid"
              >
                <Lock className="h-3 w-3" />
                <span>Sleep</span>
              </button>
            </div>
          </div>

          {/* Center Interactive Stage (Visually balanced without footer clutter; awaits font readiness) */}
          <div
            className={`relative z-10 flex flex-1 flex-col items-center justify-center transition-opacity duration-200 ${
              fontsReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <AnimatePresence mode="wait">
              {phase === "login" && !isLoading ? (
                <motion.div
                  key="login-card"
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mx-auto flex w-full max-w-sm flex-col items-center py-4 text-center"
                >
                  {/* Sarah Somaiya's Verified Portrait */}
                  <ProfilePortrait reducedMotion={reducedMotion} size="md" glowIntensity="login" />

                  <span
                    style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                    className="mt-3.5 font-nunito text-[12px] font-medium tracking-[0.02em] text-[#C4A7FF]/85"
                  >
                    Personal AI &amp; ML Workspace
                  </span>

                  <h1
                    style={{ fontFamily: "'Lobster', Georgia, cursive" }}
                    className="mt-1.5 font-lobster text-[30px] font-normal leading-[1.16] tracking-[0.015em] text-[#F7F4FF] sm:text-[40px]"
                  >
                    Welcome back.
                  </h1>

                  {/* Refined User Identity Chip */}
                  <div
                    style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#B99AFF]/22 bg-[#1A1030]/75 px-3.5 py-1.5 font-nunito text-[13.5px] font-semibold leading-none tracking-normal text-[#F4F0FF]/95 shadow-[inset_0_1px_0_rgba(244,240,255,0.08)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC] shadow-[0_0_8px_rgba(125,211,252,0.7)]" />
                    <span>Sarah Somaiya</span>
                  </div>

                  {/* Automated Masked Passcode Input + Tactile Enter Button */}
                  <form onSubmit={handleManualSubmit} className="mt-5 sm:mt-6 w-full max-w-[260px] sm:max-w-[280px]">
                    <label htmlFor="sarah-os-pass" className="sr-only">
                      Simulated workspace passcode
                    </label>
                    <div className="group relative flex items-center rounded-full border border-[#B99AFF]/24 bg-[#120C24]/82 pl-4 pr-1.5 py-1.5 shadow-[inset_0_1px_3px_rgba(5,3,12,0.55),0_1px_0_rgba(185,154,255,0.08)] backdrop-blur-md transition-all duration-200 focus-within:border-[#7DD3FC]/55 focus-within:bg-[#160F2B]/90 focus-within:shadow-[inset_0_1px_3px_rgba(5,3,12,0.5),0_0_22px_rgba(125,211,252,0.16)]">
                      <input
                        id="sarah-os-pass"
                        type="password"
                        readOnly
                        value={maskedValue}
                        placeholder="Enter passcode"
                        autoComplete="off"
                        aria-label="Automated masked passcode simulation"
                        style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                        className="w-full cursor-default bg-transparent font-nunito text-[14px] tracking-[0.16em] text-[#F4F0FF] outline-none placeholder:font-nunito placeholder:text-[13px] placeholder:font-normal placeholder:tracking-normal placeholder:text-[#C4A7FF]/48"
                      />
                      <button
                        type="submit"
                        aria-label="Submit login"
                        disabled={isLoading}
                        className={`flex h-8 w-8 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#7DD3FC]/50 ${
                          typedCount > 0
                            ? "bg-[#7DD3FC]/90 text-[#100B20] shadow-[0_0_14px_rgba(125,211,252,0.45)] hover:bg-[#BAE6FD]"
                            : "bg-[#B99AFF]/18 text-[#F4F0FF]/85 hover:bg-[#B99AFF]/30"
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Single Tactile Enter Button */}
                    <div className="mt-3.5">
                      <button
                        ref={enterBtnRef}
                        type="button"
                        disabled={isLoading}
                        onClick={triggerLogin}
                        style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                        className={`relative inline-flex min-h-[44px] sm:min-h-0 w-full items-center justify-center rounded-full border px-5 py-3 sm:py-2.5 font-nunito text-[14px] font-bold leading-none tracking-[0.01em] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#7DD3FC]/60 ${
                          buttonPressed
                            ? "translate-y-[1px] scale-[0.975] border-[#F4F0FF]/80 bg-[#C4A7FF] text-[#100B20] shadow-[inset_0_1px_2px_rgba(16,11,32,0.22),0_0_28px_rgba(185,154,255,0.48)]"
                            : cursorStage === "hovering"
                            ? "-translate-y-[0.5px] border-[#F4F0FF]/90 bg-gradient-to-b from-[#FFFFFF] to-[#ECE4FF] text-[#100B20] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_28px_rgba(125,211,252,0.22),0_0_24px_rgba(185,154,255,0.34)]"
                            : "border-[#E4D9FF]/45 bg-gradient-to-b from-[#F7F4FF] to-[#E6DCFF] text-[#100B20] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_22px_rgba(118,80,216,0.24)] hover:-translate-y-[0.5px] hover:to-[#EFE7FF]"
                        }`}
                      >
                        <span>Enter</span>
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="loading-card"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mx-auto flex w-full max-w-sm flex-col items-center py-4 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <ProfilePortrait reducedMotion={reducedMotion} size="sm" glowIntensity="login" />

                  <span
                    style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                    className="mt-3 font-nunito text-[11.5px] font-medium text-[#C4A7FF]/85"
                  >
                    Personal AI &amp; ML Workspace
                  </span>
                  <h2
                    style={{ fontFamily: "'Lobster', Georgia, cursive" }}
                    className="mt-1 font-lobster text-[30px] font-normal leading-[1.15] tracking-[0.015em] text-[#F7F4FF]"
                  >
                    Welcome back.
                  </h2>
                  <div
                    style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                    className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#B99AFF]/22 bg-[#1A1030]/75 px-3 py-1 font-nunito text-[12.5px] font-semibold leading-none tracking-normal text-[#F4F0FF]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" />
                    <span>Sarah Somaiya</span>
                  </div>

                  {/* 3-Step Progressive Authentication Checklist */}
                  <div className="mt-5 w-full max-w-[292px] rounded-xl border border-[#B99AFF]/20 bg-[#100B20]/70 p-3.5 text-left backdrop-blur-md">
                    <ul
                      style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                      className="space-y-2.5 font-nunito text-[13px] font-semibold leading-snug tracking-normal"
                    >
                      {AUTH_STEPS.map((step) => {
                        const completed = progress >= step.completeAt;
                        const active = !completed && progress >= step.startAt;
                        return (
                          <li
                            key={step.label}
                            className={`flex items-center gap-2.5 transition-colors duration-200 ${
                              completed
                                ? "text-[#7DD3FC]"
                                : active
                                ? "text-[#F4F0FF]"
                                : "text-[#B99AFF]/45"
                            }`}
                          >
                            {completed ? (
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#7DD3FC]/18 text-[#7DD3FC] ring-1 ring-[#7DD3FC]/40">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                            ) : active ? (
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                                <span
                                  className={`h-3 w-3 rounded-full border border-[#B99AFF]/35 border-t-[#B99AFF] ${
                                    reducedMotion ? "" : "animate-spin"
                                  }`}
                                />
                              </span>
                            ) : (
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                                <span className="h-2 w-2 rounded-full border border-[#7650D8]/50" />
                              </span>
                            )}
                            <span>{step.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Thin Electric-Violet -> Lavender -> Restrained Cyan Progress Bar */}
                  <div className="mt-4 w-full max-w-[292px]">
                    <div className="flex items-center gap-3">
                      <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#B99AFF]/15">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#7650D8] via-[#B99AFF] to-[#7DD3FC] shadow-[0_0_12px_rgba(185,154,255,0.55)] transition-[width] duration-75"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span
                        style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
                        className="w-9 text-right font-nunito text-[11px] font-semibold tabular-nums text-[#B99AFF]"
                      >
                        {progress}%
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Animated macOS-style Mouse Cursor Overlay */}
          <AnimatePresence>
            {phase === "login" && !isLoading && cursorStage !== "hidden" && !reducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: cursorPos.x, y: cursorPos.y, scale: 1 }}
                animate={{
                  opacity: 1,
                  x: cursorPos.x,
                  y: cursorPos.y,
                  scale: cursorStage === "clicking" ? 0.86 : 1,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.12 },
                  opacity: { duration: 0.2 },
                }}
                className="pointer-events-none absolute left-0 top-0 z-30"
              >
                {cursorStage === "clicking" && (
                  <motion.span
                    initial={{ opacity: 0.75, scale: 0.4 }}
                    animate={{ opacity: 0, scale: 2.2 }}
                    transition={{ duration: 0.35 }}
                    className="absolute -left-2 -top-2 h-6 w-6 rounded-full border border-[#B99AFF]"
                  />
                )}
                <svg
                  width="22"
                  height="26"
                  viewBox="0 0 22 26"
                  fill="none"
                  className="drop-shadow-[0_4px_12px_rgba(16,11,32,0.9)]"
                >
                  <path
                    d="M2.5 2L2.5 20.5L7.4 15.8L11.2 23.8L14.2 22.3L10.4 14.3L17.2 14.1L2.5 2Z"
                    fill="#100B20"
                    stroke="#F4F0FF"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
