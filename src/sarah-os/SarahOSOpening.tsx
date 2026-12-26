import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";
import { usePortfolioSettings } from "../components/PortfolioContext";
import { WebGLErrorBoundary } from "../components/WebGLErrorBoundary";
import { OpeningPhase } from "./types/workspace";
import { MacBookFallback } from "./components/MacBookFallback";
import { LoginDisplay } from "./components/LoginDisplay";
import { DesktopEnvironment } from "./desktop/DesktopEnvironment";
import {
  playBootInitSound,
  playDesktopEnter,
  playKeyboardSweepSound,
  playLaptopWake,
  unlockAudio,
} from "./utils/soundEngine";
import {
  attemptInitialAutoplay,
  resetIntroSoundtrack,
  SoundtrackStage,
  startOrUpdateSoundtrack,
  stopSoundtrack,
  subscribeAutoplayBlocked,
  syncSoundtrackPreferences,
  unlockSoundtrackFromGesture,
} from "./utils/soundtrackEngine";

const StudioStage = lazy(() =>
  import("./components/StudioStage").then((m) => ({ default: m.StudioStage }))
);

const SceneCursorGuide: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[67%] z-20 -translate-x-1/2 flex flex-col items-center select-none"
    >
      <div className="relative flex items-center gap-2">
        <div className="relative h-8 w-8">
          {!reducedMotion ? (
            <>
              <motion.span
                animate={{
                  scale: [0.3, 0.3, 1.9, 2.2],
                  opacity: [0, 0, 0.75, 0],
                }}
                transition={{
                  duration: 3.1,
                  repeat: Infinity,
                  repeatDelay: 0.7,
                  times: [0, 0.48, 0.78, 1],
                  ease: "easeOut",
                }}
                className="absolute left-0 top-0 h-5 w-5 rounded-full border border-[#D946EF] shadow-[0_0_12px_rgba(217,70,239,0.7)]"
              />
              <motion.div
                animate={{
                  x: [14, 0, 0, 0, 14],
                  y: [18, 0, 0, 0, 18],
                  scale: [0.92, 1, 0.85, 1, 0.92],
                  opacity: [0, 1, 1, 0.92, 0],
                }}
                transition={{
                  duration: 3.1,
                  repeat: Infinity,
                  repeatDelay: 0.7,
                  times: [0, 0.44, 0.56, 0.74, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 top-0"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]"
                >
                  <path
                    d="M5 3L19 10.5L12.5 13L10 19.5L5 3Z"
                    fill="#F5F1FF"
                    stroke="#C4A7FF"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 3L19 10.5L12.5 13L10 19.5L5 3Z"
                fill="#F5F1FF"
                stroke="#C4A7FF"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>

        <span className="whitespace-nowrap rounded-full border border-[#C4A7FF]/25 bg-[#17102B]/70 px-3.5 py-1 font-nunito text-[11.5px] font-semibold tracking-[0.02em] text-[#F5F1FF]/95 backdrop-blur-md shadow-[0_0_18px_rgba(139,92,246,0.28)]">
          Initialize Workspace
        </span>
      </div>
    </div>
  );
};

export const SarahOSOpening: React.FC = () => {
  const {
    shouldRender3D,
    reducedMotion,
    soundMuted,
    setSoundMuted,
    musicMuted,
    musicVolume,
  } = usePortfolioSettings();

  const [phase, setPhase] = useState<OpeningPhase>("closed");
  const [desktopChoreographyNonce, setDesktopChoreographyNonce] = useState<number>(0);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);

  const mutedRef = useRef<boolean>(soundMuted);
  mutedRef.current = soundMuted;
  const effectiveMusicMuted = soundMuted || musicMuted;
  const musicMutedRef = useRef<boolean>(effectiveMusicMuted);
  musicMutedRef.current = effectiveMusicMuted;
  const volumeRef = useRef<number>(musicVolume);
  volumeRef.current = musicVolume;
  const phaseLockRef = useRef<boolean>(false);

  // Sync audio mute/volume live across any stage
  useEffect(() => {
    syncSoundtrackPreferences(effectiveMusicMuted, musicVolume);
  }, [effectiveMusicMuted, musicVolume]);

  // Warm script & UI fonts eagerly so boot canvas & login typography render reliably
  useEffect(() => {
    if (typeof document !== "undefined" && "fonts" in document) {
      void document.fonts.load("400 28px Satisfy").catch(() => {});
      void document.fonts.load("400 34px Lobster").catch(() => {});
      void document.fonts.load('500 14px "Nunito Sans"').catch(() => {});
    }
  }, []);

  // Attempt intro soundtrack autoplay on webpage load + cleanup on unmount
  useEffect(() => {
    const unsubscribe = subscribeAutoplayBlocked(setAutoplayBlocked);
    attemptInitialAutoplay(musicMutedRef.current, volumeRef.current);
    return () => {
      unsubscribe();
      stopSoundtrack();
    };
  }, []);

  // Coordinate soundtrack progression cleanly across intro phases and fade out on desktop
  useEffect(() => {
    const mapPhaseToTrack: Record<OpeningPhase, SoundtrackStage> = {
      closed: "idle",
      activating: "activating",
      opening: "opening",
      "keyboard-sweep": "keyboard-sweep",
      booting: "booting",
      login: "login",
      entering: "login",
      desktop: "desktop-fadeout",
    };
    startOrUpdateSoundtrack(
      mapPhaseToTrack[phase],
      musicMutedRef.current,
      volumeRef.current
    );
  }, [phase]);

  // IDLE -> LAPTOP_ACTIVATING -> LID_OPENING (or 2D keyboard-sweep)
  const startOpening = useCallback(() => {
    if (phase !== "closed" || phaseLockRef.current) return;
    phaseLockRef.current = true;
    unlockAudio();
    unlockSoundtrackFromGesture(
      "activating",
      musicMutedRef.current,
      volumeRef.current
    );
    playLaptopWake(mutedRef.current);
    setPhase("activating");
  }, [phase]);

  // LAPTOP_ACTIVATING -> LID_OPENING (pause idle rotation & smoothly align frontal)
  useEffect(() => {
    if (phase !== "activating") return;
    const ms = reducedMotion || !shouldRender3D ? 180 : 380;
    const id = window.setTimeout(() => {
      if (reducedMotion || !shouldRender3D) {
        setPhase("keyboard-sweep");
      } else {
        setPhase("opening");
      }
    }, ms);
    return () => window.clearTimeout(id);
  }, [phase, reducedMotion, shouldRender3D]);

  // LID_OPENING -> KEYBOARD_ILLUMINATING (callback once hinge reaches open)
  const handleLidOpened = useCallback(() => {
    setPhase((current) => (current === "opening" ? "keyboard-sweep" : current));
  }, []);

  // Trigger keyboard illumination sound + fallback progression if 2D / reducedMotion
  useEffect(() => {
    if (phase !== "keyboard-sweep") return;
    playKeyboardSweepSound(mutedRef.current);
    if (!shouldRender3D || reducedMotion) {
      const id = window.setTimeout(() => {
        setPhase((current) => (current === "keyboard-sweep" ? "booting" : current));
      }, reducedMotion ? 160 : 1200);
      return () => window.clearTimeout(id);
    }
  }, [phase, shouldRender3D, reducedMotion]);

  // KEYBOARD_ILLUMINATING -> SYSTEM_BOOTING (callback from 3D keyboard sweep)
  const handleKeyboardSweepDone = useCallback(() => {
    setPhase((current) => (current === "keyboard-sweep" ? "booting" : current));
  }, []);

  // Safety guard if 3D toggles mid-opening
  useEffect(() => {
    if (phase === "opening" && (!shouldRender3D || reducedMotion)) {
      setPhase("keyboard-sweep");
    }
  }, [phase, shouldRender3D, reducedMotion]);

  // SYSTEM_BOOTING -> LOGIN_SCREEN (SARAH.OS boot messages & progress)
  useEffect(() => {
    if (phase !== "booting") return;
    playBootInitSound(mutedRef.current);
    const delay = reducedMotion ? 350 : 2100;
    const id = window.setTimeout(() => {
      setPhase("login");
    }, delay);
    return () => window.clearTimeout(id);
  }, [phase, reducedMotion]);

  // Direct login completion -> smooth camera zoom into desktop (no intermediate Access Granted screen)
  const handleAuthenticationComplete = useCallback(() => {
    setPhase((current) => {
      if (current !== "login") return current;
      playDesktopEnter(mutedRef.current);
      return "entering";
    });
  }, []);

  // Complete camera zoom -> Desktop with pre-opened active apps choreography
  useEffect(() => {
    if (phase !== "entering") return;
    const zoomMs = reducedMotion ? 240 : 900;
    const id = window.setTimeout(() => {
      setDesktopChoreographyNonce((n) => n + 1);
      setPhase("desktop");
    }, zoomMs);
    return () => window.clearTimeout(id);
  }, [phase, reducedMotion]);

  // Keyboard support for closed state (Enter / Space)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase === "closed" && (e.key === "Enter" || e.key === " ")) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "BUTTON" || tag === "INPUT") return;
        e.preventDefault();
        startOpening();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, startOpening]);

  const resetSequence = useCallback(() => {
    phaseLockRef.current = false;
    resetIntroSoundtrack();
    setPhase("closed");
  }, []);

  if (phase === "desktop") {
    return (
      <DesktopEnvironment
        onLockScreen={resetSequence}
        initialIntroNonce={desktopChoreographyNonce}
      />
    );
  }

  const isEntering = phase === "entering";

  return (
    <main className="relative h-screen h-[100dvh] w-screen overflow-hidden bg-[#040614] text-[#F5F1FF]">
      {/* Full-Viewport Observatory Deep Midnight Indigo, Slate-Blue & Violet Atmospheric Foundation */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 68% at 50% 48%, rgba(79, 70, 229, 0.16) 0%, rgba(16, 14, 48, 0.92) 54%, #040614 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_14%_20%,rgba(59,130,246,0.16),transparent_46%),radial-gradient(circle_at_84%_24%,rgba(167,139,250,0.14),transparent_46%),radial-gradient(circle_at_22%_78%,rgba(139,92,246,0.13),transparent_48%),radial-gradient(circle_at_80%_78%,rgba(37,99,235,0.14),transparent_48%)]"
      />

      {/* Ambient Violet/Lavender screen illumination pulse during zoom-in */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(196,167,255,0.28),rgba(139,92,246,0.16)_42%,transparent_72%)] transition-opacity duration-700 ${
          isEntering ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Overlay Top Controls (Floats directly over full-screen 3D scene) */}
      <header
        className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 py-3.5 sm:px-8 sm:py-4 transition-opacity duration-500 ${
          isEntering ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-500 ${
              phase === "closed"
                ? "bg-[#C4A7FF] shadow-[0_0_12px_#8B5CF6]"
                : "bg-emerald-400 shadow-[0_0_10px_#34d399]"
            }`}
          />
          <div className="flex items-baseline gap-2.5">
            <span
              style={{ fontFamily: "'Satisfy', Georgia, cursive" }}
              className="whitespace-nowrap font-satisfy text-[17px] min-[375px]:text-[20px] sm:text-[24px] leading-none text-[#F5F1FF] drop-shadow-[0_2px_10px_rgba(139,92,246,0.35)]"
            >
              Sarah Portfolio
            </span>
            <span
              style={{ fontFamily: "'Nunito Sans', system-ui, sans-serif" }}
              className="hidden sm:inline font-nunito text-[12px] font-medium text-[#C4A7FF]/75"
            >
              Personal Workspace
            </span>
          </div>
        </div>

        {/* Purple-Themed Session Controls */}
        <div className="flex items-center gap-1.5">
          {autoplayBlocked && phase === "closed" && !effectiveMusicMuted && (
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                unlockSoundtrackFromGesture(
                  "idle",
                  musicMutedRef.current,
                  volumeRef.current
                );
              }}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D946EF]/60 bg-[#17102B]/85 px-2.5 sm:px-3 py-1 font-nunito text-[10.5px] sm:text-[11.5px] font-semibold text-[#F5F1FF] shadow-[0_0_18px_rgba(217,70,239,0.28)] backdrop-blur-md transition hover:border-[#C4A7FF] hover:bg-[#8B5CF6]/30"
              title="Enable cinematic intro soundtrack"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D946EF] animate-pulse" />
              <Volume2 className="h-3 w-3 text-[#C4A7FF]" />
              <span>Enable Sound</span>
            </button>
          )}
          {phase !== "closed" && (
            <button
              type="button"
              onClick={resetSequence}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C4A7FF]/25 bg-[#17102B]/75 px-3 py-1 font-nunito text-[11.5px] font-medium text-[#F5F1FF]/90 backdrop-blur-md transition hover:border-[#C4A7FF]/55 hover:bg-[#8B5CF6]/20"
            >
              <RotateCcw className="h-3 w-3 text-[#C4A7FF]" />
              <span className="hidden sm:inline">Close Lid</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              setSoundMuted((m) => !m);
            }}
            aria-pressed={soundMuted}
            aria-label={soundMuted ? "Enable system sound" : "Mute system sound"}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-nunito text-[11.5px] font-medium backdrop-blur-md transition ${
              soundMuted
                ? "border-white/15 bg-[#17102B]/65 text-slate-400 hover:text-white"
                : "border-[#C4A7FF]/20 bg-[#17102B]/70 text-[#C4A7FF] hover:border-[#C4A7FF]/50 hover:text-white"
            }`}
            title={soundMuted ? "Unmute sound" : "Mute sound"}
          >
            {soundMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
            <span className="hidden md:inline">{soundMuted ? "Muted" : "Sound"}</span>
          </button>
        </div>
      </header>

      {/* Full-Viewport 3D Interactive Scene & Overlay Stage */}
      <section
        role={phase === "closed" ? "button" : undefined}
        tabIndex={phase === "closed" ? 0 : -1}
        aria-label={phase === "closed" ? "Initialize workspace" : undefined}
        onClick={() => {
          if (phase === "closed") startOpening();
        }}
        onKeyDown={(e) => {
          if (phase === "closed" && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            startOpening();
          }
        }}
        className={`relative flex h-full w-full items-center justify-center focus:outline-none ${
          phase === "closed" ? "cursor-pointer touch-manipulation" : ""
        }`}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isEntering
              ? "opacity-90 pointer-events-none"
              : phase === "login"
              ? "opacity-55 sm:opacity-65 pointer-events-none"
              : "opacity-100"
          }`}
        >
          {shouldRender3D ? (
            <WebGLErrorBoundary
              fallback={
                <MacBookFallback
                  phase={phase}
                  onInitialize={startOpening}
                  reducedMotion={reducedMotion}
                />
              }
            >
              <Suspense
                fallback={
                  <MacBookFallback
                    phase={phase}
                    onInitialize={startOpening}
                    reducedMotion={reducedMotion}
                  />
                }
              >
                <StudioStage
                  phase={phase}
                  onLidOpened={handleLidOpened}
                  onKeyboardSweepDone={handleKeyboardSweepDone}
                  onCanvasClick={startOpening}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <MacBookFallback
              phase={phase}
              onInitialize={startOpening}
              reducedMotion={reducedMotion}
            />
          )}
        </div>

        {/* Minimal Scene-Integrated Cursor Prompt (Only in IDLE state, NO footer) */}
        <AnimatePresence>
          {phase === "closed" && (
            <motion.div
              key="scene-cursor-guide"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
            >
              <SceneCursorGuide reducedMotion={reducedMotion} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Automated Login & Direct Screen Zoom into Desktop */}
        <AnimatePresence>
          {(phase === "login" || phase === "entering") && (
            <LoginDisplay
              phase={phase}
              onAuthorized={handleAuthenticationComplete}
              onCloseLaptop={resetSequence}
              reducedMotion={reducedMotion}
            />
          )}
        </AnimatePresence>
      </section>
    </main>
  );
};
