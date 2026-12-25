import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

interface PortfolioContextValue {
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  webglSupported: boolean;
  forceFallback: boolean;
  setForceFallback: (v: boolean) => void;
  shouldRender3D: boolean;
  soundMuted: boolean;
  setSoundMuted: React.Dispatch<React.SetStateAction<boolean>>;
  musicMuted: boolean;
  setMusicMuted: React.Dispatch<React.SetStateAction<boolean>>;
  musicVolume: number;
  setMusicVolume: React.Dispatch<React.SetStateAction<number>>;
  liveWallpaper: boolean;
  setLiveWallpaper: React.Dispatch<React.SetStateAction<boolean>>;
  resumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [forceFallback, setForceFallback] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [musicMuted, setMusicMuted] = useState<boolean>(false);
  const [musicVolume, setMusicVolume] = useState<number>(0.3);
  const [liveWallpaper, setLiveWallpaper] = useState<boolean>(true);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  useEffect(() => {
    setWebglSupported(detectWebGL());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      reducedMotion,
      setReducedMotion,
      webglSupported,
      forceFallback,
      setForceFallback,
      shouldRender3D: webglSupported && !forceFallback && !reducedMotion,
      soundMuted,
      setSoundMuted,
      musicMuted,
      setMusicMuted,
      musicVolume,
      setMusicVolume,
      liveWallpaper,
      setLiveWallpaper,
      resumeOpen,
      openResume: () => setResumeOpen(true),
      closeResume: () => setResumeOpen(false),
    }),
    [
      reducedMotion,
      webglSupported,
      forceFallback,
      soundMuted,
      musicMuted,
      musicVolume,
      liveWallpaper,
      resumeOpen,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export function usePortfolioSettings(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolioSettings must be used inside PortfolioProvider");
  return ctx;
}
