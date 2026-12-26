import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { DesktopAppId, getAppMeta } from "../types/workspace";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import {
  playAppOpen,
  playAppRestore,
  playDockSelect,
  playDockTick,
  playMinimizeSound,
  playWindowClose,
  syncSystemSfxMuted,
  unlockAudio,
} from "../utils/soundEngine";
import { syncSoundtrackPreferences } from "../utils/soundtrackEngine";
import { DesktopWallpaper } from "./DesktopWallpaper";
import { SystemMenuBar } from "./SystemMenuBar";
import { DesktopDock } from "./DesktopDock";
import { DesktopWidgets } from "./DesktopWidgets";
import {
  DesktopGuidedTour,
  GUIDED_TOUR_STEPS,
} from "./DesktopGuidedTour";
import { WelcomeToast } from "./WelcomeToast";
import { WindowManager } from "./WindowManager";
import { WindowInstance } from "./ApplicationWindow";

interface DesktopEnvironmentProps {
  onLockScreen: () => void;
  initialIntroNonce?: number;
}

// 5 Pre-Opened Workspace Applications (code-studio sits in front; all 5 visible immediately on desktop reveal)
const INTRO_PREOPENED_APPS: DesktopAppId[] = [
  "terminal",
  "calendar",
  "clock",
  "tasks",
  "code-studio",
];

// Sequential minimization order (Code Studio minimizes LAST)
const INTRO_MINIMIZE_ORDER: DesktopAppId[] = [
  "terminal",
  "calendar",
  "clock",
  "tasks",
  "code-studio",
];

function computeIntroLayout(
  id: DesktopAppId,
  vw: number,
  vh: number
): {
  x: number;
  y: number;
  width: number;
  height: number;
} {
  const meta = getAppMeta(id);
  const safeW = Math.max(260, Math.min(meta.defaultSize.width, vw - 48));
  const safeH = Math.max(240, Math.min(meta.defaultSize.height, vh - 140));

  switch (id) {
    case "code-studio":
      return {
        x: Math.max(24, Math.min(vw - safeW - 44, Math.round(vw * 0.25))),
        y: 62,
        width: safeW,
        height: safeH,
      };
    case "terminal":
      return {
        x: Math.max(20, Math.round(vw * 0.03)),
        y: Math.max(96, vh - safeH - 114),
        width: safeW,
        height: safeH,
      };
    case "calendar":
      return {
        x: Math.max(24, vw - safeW - 318),
        y: 48,
        width: safeW,
        height: safeH,
      };
    case "clock":
      return {
        x: Math.max(24, vw - safeW - 22),
        y: 46,
        width: safeW,
        height: safeH,
      };
    case "tasks":
      return {
        x: Math.max(24, vw - safeW - 24),
        y: Math.max(120, vh - safeH - 108),
        width: safeW,
        height: safeH,
      };
    default:
      return {
        x: Math.max(24, Math.round((vw - safeW) / 2)),
        y: 68,
        width: safeW,
        height: safeH,
      };
  }
}

function buildPreOpenedWindows(vw: number, vh: number): WindowInstance[] {
  const isMobile = vw < 768;
  return INTRO_PREOPENED_APPS.map((id, idx) => {
    const layout = computeIntroLayout(id, vw, vh);
    return {
      id,
      zIndex: 20 + idx,
      ...layout,
      minimized: isMobile ? id !== "code-studio" : false,
      maximized: false,
      preOpened: true,
    };
  });
}

export const DesktopEnvironment: React.FC<DesktopEnvironmentProps> = ({
  onLockScreen,
  initialIntroNonce = 1,
}) => {
  const { reducedMotion, soundMuted, musicMuted, musicVolume, liveWallpaper } =
    usePortfolioSettings();
  const mutedRef = useRef<boolean>(soundMuted);
  mutedRef.current = soundMuted;

  useEffect(() => {
    syncSystemSfxMuted(soundMuted);
  }, [soundMuted]);

  useEffect(() => {
    syncSoundtrackPreferences(soundMuted || musicMuted, musicVolume);
  }, [soundMuted, musicMuted, musicVolume]);

  const [windows, setWindows] = useState<WindowInstance[]>(() => {
    if (typeof window === "undefined") return [];
    if (reducedMotion) {
      return INTRO_PREOPENED_APPS.map((id, idx) => ({
        id,
        zIndex: 20 + idx,
        ...computeIntroLayout(id, window.innerWidth, window.innerHeight),
        minimized: true,
        maximized: false,
        preOpened: true,
      }));
    }
    return buildPreOpenedWindows(window.innerWidth, window.innerHeight);
  });
  const [focusedId, setFocusedId] = useState<DesktopAppId | null>(
    reducedMotion ? null : "code-studio"
  );
  const [flashingDockIds, setFlashingDockIds] = useState<DesktopAppId[]>([]);
  const [showWelcome, setShowWelcome] = useState<boolean>(false);
  const [introDone, setIntroDone] = useState<boolean>(reducedMotion);
  const [introNonce, setIntroNonce] = useState<number>(initialIntroNonce);
  const [tourActive, setTourActive] = useState<boolean>(false);
  const [tourStepIndex, setTourStepIndex] = useState<number>(0);

  const zCounterRef = useRef<number>(30);
  const hasShownTourRef = useRef<boolean>(false);

  const bringToFront = useCallback((id: DesktopAppId) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, minimized: false } : w))
    );
    setFocusedId(id);
  }, []);

  const openOrFocusApp = useCallback((id: DesktopAppId) => {
    unlockAudio();
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      zCounterRef.current += 1;
      const nextZ = zCounterRef.current;

      if (existing) {
        if (existing.minimized) {
          playAppRestore(mutedRef.current);
        } else {
          playDockSelect(mutedRef.current);
        }
        setFocusedId(id);
        return prev.map((w) =>
          w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w
        );
      }

      playAppOpen(mutedRef.current);
      const meta = getAppMeta(id);
      const offset = (prev.length % 5) * 26;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const startX = Math.min(
        Math.max(120, Math.round((vw - meta.defaultSize.width) / 2) + offset),
        Math.max(16, vw - meta.defaultSize.width - 16)
      );
      const startY = Math.min(
        56 + offset,
        Math.max(42, vh - meta.defaultSize.height - 110)
      );

      const nextWin: WindowInstance = {
        id,
        zIndex: nextZ,
        x: startX,
        y: startY,
        width: meta.defaultSize.width,
        height: meta.defaultSize.height,
        minimized: false,
        maximized: false,
      };
      setFocusedId(id);
      return [...prev, nextWin];
    });
  }, []);

  const closeWindow = useCallback((id: DesktopAppId) => {
    unlockAudio();
    playWindowClose(mutedRef.current);
    setWindows((prev) => {
      const remaining = prev.filter((w) => w.id !== id);
      const visible = remaining.filter((w) => !w.minimized);
      if (visible.length > 0) {
        const top = visible.reduce((a, b) => (a.zIndex > b.zIndex ? a : b));
        setFocusedId(top.id);
      } else {
        setFocusedId(null);
      }
      return remaining;
    });
  }, []);

  const minimizeWindow = useCallback((id: DesktopAppId, silent = false) => {
    if (!silent) {
      unlockAudio();
      playMinimizeSound(mutedRef.current);
    }
    setWindows((prev) => {
      const next = prev.map((w) => (w.id === id ? { ...w, minimized: true } : w));
      const visible = next.filter((w) => !w.minimized);
      if (visible.length > 0) {
        const top = visible.reduce((a, b) => (a.zIndex > b.zIndex ? a : b));
        setFocusedId(top.id);
      } else {
        setFocusedId(null);
      }
      return next;
    });
  }, []);

  const toggleMaximize = useCallback((id: DesktopAppId) => {
    playDockTick(mutedRef.current);
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, maximized: !w.maximized, zIndex: nextZ } : w
      )
    );
    setFocusedId(id);
  }, []);

  const moveWindow = useCallback((id: DesktopAppId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  // All 5 active windows appear pre-opened simultaneously -> hold -> sequential minimize into dock (Code Studio LAST)
  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    const flashIcon = (id: DesktopAppId) => {
      setFlashingDockIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      schedule(() => {
        setFlashingDockIds((prev) => prev.filter((item) => item !== id));
      }, 760);
    };

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (reducedMotion) {
      const settled = INTRO_PREOPENED_APPS.map((id, idx) => ({
        id,
        zIndex: 20 + idx,
        ...computeIntroLayout(id, vw, vh),
        minimized: true,
        maximized: false,
        preOpened: true,
      }));
      setWindows(settled);
      setFocusedId(null);
      setIntroDone(true);
      if (!hasShownTourRef.current) {
        hasShownTourRef.current = true;
        schedule(() => {
          setTourStepIndex(0);
          setTourActive(true);
        }, 350);
      }
      return () => {
        cancelled = true;
        timers.forEach((t) => window.clearTimeout(t));
      };
    }

    // Ensure all 5 workspace windows are simultaneously visible from t = 0
    zCounterRef.current = 30;
    setWindows(buildPreOpenedWindows(vw, vh));
    setFocusedId("code-studio");
    setFlashingDockIds([]);
    setShowWelcome(false);
    setIntroDone(false);

    // Pause ~1.85s showing active populated workspace, then minimize 1..4 at ~760ms intervals, and Code Studio LAST
    const minimizeScheduleMs = [1850, 2610, 3370, 4130, 5230] as const;

    INTRO_MINIMIZE_ORDER.forEach((id, idx) => {
      schedule(() => {
        playMinimizeSound(mutedRef.current);
        minimizeWindow(id, true);
        flashIcon(id);
      }, minimizeScheduleMs[idx]);
    });

    // Reveal clean desktop wallpaper & launch interactive Guided Tour once windows minimize
    const finishAt = minimizeScheduleMs[minimizeScheduleMs.length - 1] + 580;
    schedule(() => {
      setIntroDone(true);
      if (!hasShownTourRef.current) {
        hasShownTourRef.current = true;
        schedule(() => {
          setTourStepIndex(0);
          setTourActive(true);
        }, 420);
      } else {
        setShowWelcome(true);
      }
    }, finishAt);

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [introNonce, reducedMotion, minimizeWindow]);

  const handleReplayDesktopIntro = useCallback(() => {
    setTourActive(false);
    setIntroNonce((n) => n + 1);
  }, []);

  const handleReplayTour = useCallback(() => {
    setShowWelcome(false);
    setTourStepIndex(0);
    setTourActive(true);
  }, []);

  const handleDockAppClick = useCallback(
    (id: DesktopAppId) => {
      if (tourActive) {
        setTourActive(false);
      }
      openOrFocusApp(id);
    },
    [tourActive, openOrFocusApp]
  );

  // Escape closes focused visible window
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusedId) {
        const focusedWin = windows.find((w) => w.id === focusedId && !w.minimized);
        if (focusedWin) {
          closeWindow(focusedId);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusedId, windows, closeWindow]);

  const activeAppLabel = focusedId ? getAppMeta(focusedId).shortTitle : null;
  const openIds = windows.map((w) => w.id);
  const minimizedIds = windows.filter((w) => w.minimized).map((w) => w.id);
  const calendarWindowOpen = windows.some((w) => w.id === "calendar" && !w.minimized);
  const clockWindowOpen = windows.some((w) => w.id === "clock" && !w.minimized);
  const highlightedTourId = tourActive
    ? GUIDED_TOUR_STEPS[tourStepIndex]?.targetId ?? null
    : null;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative h-[100dvh] w-full overflow-y-auto overflow-x-hidden md:h-auto md:min-h-screen md:overflow-hidden bg-[#04060C] text-white"
    >
      {/* Desktop Wallpaper (owned solely by desktop; unaffected by open application windows) */}
      <DesktopWallpaper reducedMotion={reducedMotion} liveWallpaper={liveWallpaper} />

      {/* Top macOS-inspired System Menu Bar */}
      <SystemMenuBar
        activeAppLabel={activeAppLabel}
        onLockScreen={onLockScreen}
        onReplayDesktopIntro={handleReplayDesktopIntro}
        onReplayTour={handleReplayTour}
      />

      {/* First-Time Non-Blocking Welcome Toast */}
      <WelcomeToast
        visible={showWelcome && !tourActive}
        onDismiss={() => setShowWelcome(false)}
        reducedMotion={reducedMotion}
      />

      {/* Balanced Desktop Layer: Upper-Left Profile Card + Right Clock/Calendar */}
      <main
        aria-label="SARAH PORTFOLIO Desktop Workspace"
        className="relative z-10 px-3 pt-11 pb-28 sm:px-6 sm:pt-14 md:pb-36"
      >
        <DesktopWidgets
          onOpenApp={openOrFocusApp}
          showCalendarWidget={introDone && !calendarWindowOpen}
          showFallbackClock={introDone && !clockWindowOpen}
        />
      </main>

      {/* Reusable Floating Window Manager */}
      <WindowManager
        windows={windows}
        focusedId={focusedId}
        reducedMotion={reducedMotion}
        onFocus={bringToFront}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onToggleMaximize={toggleMaximize}
        onMove={moveWindow}
        onReplayOpening={onLockScreen}
        onReplayDesktopIntro={handleReplayDesktopIntro}
        onReplayTour={handleReplayTour}
      />

      {/* Interactive Post-Minimize Desktop Guided Tour */}
      <DesktopGuidedTour
        active={tourActive}
        stepIndex={tourStepIndex}
        onStepChange={setTourStepIndex}
        onComplete={() => setTourActive(false)}
        onSkip={() => setTourActive(false)}
        reducedMotion={reducedMotion}
      />

      {/* Bottom Primary Navigation Dock (Portfolio Apps | System Utilities) */}
      <DesktopDock
        openIds={openIds}
        minimizedIds={minimizedIds}
        focusedId={focusedId}
        flashingIds={flashingDockIds}
        highlightedTourId={highlightedTourId}
        tourActive={tourActive}
        onAppClick={handleDockAppClick}
        reducedMotion={reducedMotion}
      />
    </motion.div>
  );
};
