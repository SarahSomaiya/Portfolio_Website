import React, { useEffect, useRef, useState } from "react";
import { motion, MotionStyle } from "framer-motion";
import { ChevronLeft, Maximize2, Minimize2, Minus, X } from "lucide-react";
import { DesktopAppId, getAppMeta } from "../types/workspace";
import { AppGlyph } from "./AppGlyph";

export interface WindowInstance {
  id: DesktopAppId;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  preOpened?: boolean;
  lastAction?: "open" | "minimize" | "close";
}

interface ApplicationWindowProps {
  win: WindowInstance;
  focused: boolean;
  reducedMotion: boolean;
  onFocus: (id: DesktopAppId) => void;
  onClose: (id: DesktopAppId) => void;
  onMinimize: (id: DesktopAppId) => void;
  onToggleMaximize: (id: DesktopAppId) => void;
  onMove: (id: DesktopAppId, x: number, y: number) => void;
  children: React.ReactNode;
}

export const ApplicationWindow: React.FC<ApplicationWindowProps> = ({
  win,
  focused,
  reducedMotion,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}) => {
  const meta = getAppMeta(win.id);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const useFullViewportFrame = isMobile || win.maximized;

  const handlePointerDownTitle = (e: React.PointerEvent<HTMLDivElement>) => {
    onFocus(win.id);
    if (useFullViewportFrame) return;
    if ((e.target as HTMLElement).closest("button")) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
  };

  const handlePointerMoveTitle = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || useFullViewportFrame) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const maxW = Math.max(80, window.innerWidth - 180);
    const maxH = Math.max(80, window.innerHeight - 130);
    const nextX = Math.max(8, Math.min(maxW, dragRef.current.origX + dx));
    const nextY = Math.max(38, Math.min(maxH, dragRef.current.origY + dy));
    onMove(win.id, nextX, nextY);
  };

  const handlePointerUpTitle = () => {
    dragRef.current = null;
  };

  const windowStyle: MotionStyle = useFullViewportFrame
    ? {
        zIndex: win.zIndex,
        left: isMobile ? 6 : 14,
        top: isMobile ? 38 : 40,
        width: isMobile ? "calc(100vw - 12px)" : "calc(100vw - 28px)",
        height: isMobile ? "calc(100dvh - 134px)" : "calc(100vh - 148px)",
      }
    : {
        zIndex: win.zIndex,
        left: win.x,
        top: win.y,
        width: Math.min(win.width, window.innerWidth - 24),
        height: Math.min(win.height, window.innerHeight - 150),
      };

  // Calculate realistic Mac-style minimize/open trajectory toward the dock
  const centerX = typeof window !== "undefined" ? window.innerWidth / 2 : 640;
  const bottomY = typeof window !== "undefined" ? window.innerHeight - 40 : 720;
  const isDesktop = typeof window !== "undefined" ? window.innerWidth >= 768 : true;
  const isUtilityGroup =
    win.id === "ai-assistant" ||
    win.id === "code-studio" ||
    win.id === "terminal" ||
    win.id === "calendar" ||
    win.id === "clock" ||
    win.id === "tasks" ||
    win.id === "settings";
  const dockAnchorX =
    isDesktop && isUtilityGroup
      ? centerX + 215
      : win.id === "about" && isDesktop
      ? centerX - 280
      : centerX;
  const winCenterX = win.x + win.width / 2;
  const winCenterY = win.y + win.height / 2;
  const dockShiftX = Math.round(dockAnchorX - winCenterX);
  const dockShiftY = Math.round(bottomY - winCenterY);

  const isMinimized = win.minimized;
  const isFullBleedEditorial = win.id === "about";
  const isFullBleedProjects = win.id === "projects";
  const isFullBleedExperience = win.id === "experience";
  const isFullBleedSkills = win.id === "skills";
  const isFullBleedEducation = win.id === "education";
  const isFullBleedResearch = win.id === "research";

  return (
    <motion.section
      role="dialog"
      aria-hidden={isMinimized}
      aria-label={`${meta.shortTitle} window`}
      initial={
        reducedMotion || win.preOpened
          ? false
          : {
              opacity: 0,
              scale: 0.22,
              x: dockShiftX,
              y: dockShiftY,
            }
      }
      animate={
        isMinimized
          ? reducedMotion
            ? { opacity: 0 }
            : {
                opacity: 0,
                scale: 0.16,
                x: dockShiftX,
                y: dockShiftY,
                boxShadow: `0 0 42px ${meta.glowTint}`,
              }
          : { opacity: 1, scale: 1, x: 0, y: 0 }
      }
      exit={
        reducedMotion
          ? undefined
          : { opacity: 0, scale: 0.94, y: 10, transition: { duration: 0.18 } }
      }
      transition={{
        duration: isMinimized ? 0.54 : 0.38,
        ease: isMinimized ? [0.36, 0, 0.22, 1] : [0.16, 1, 0.3, 1],
      }}
      onMouseDown={() => {
        if (!isMinimized) onFocus(win.id);
      }}
      style={windowStyle}
      className={`fixed flex flex-col overflow-hidden rounded-2xl border backdrop-blur-2xl transition-shadow ${
        isMinimized ? "pointer-events-none" : ""
      } ${
        focused
          ? "border-white/25 bg-[#090E18]/92 shadow-[0_28px_85px_rgba(0,0,0,0.85),0_0_38px_rgba(34,211,238,0.08)]"
          : "border-white/12 bg-[#070B12]/88 shadow-[0_18px_50px_rgba(0,0,0,0.68)]"
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handlePointerDownTitle}
        onPointerMove={handlePointerMoveTitle}
        onPointerUp={handlePointerUpTitle}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize(win.id);
        }}
        className={`flex shrink-0 items-center justify-between border-b border-white/10 bg-white/[0.035] select-none ${
          isMobile ? "h-11 px-2.5" : "h-9 px-3.5"
        } ${useFullViewportFrame ? "" : "cursor-grab active:cursor-grabbing"}`}
      >
        {isMobile ? (
          <>
            <button
              type="button"
              onClick={() => onMinimize(win.id)}
              aria-label={`Back from ${meta.shortTitle}`}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 font-manrope text-[11.5px] font-medium text-slate-100 active:bg-white/15"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            <div className="flex items-center gap-1.5 min-w-0 px-2">
              <span style={{ color: meta.accent }}>
                <AppGlyph id={win.id} className="h-3.5 w-3.5" />
              </span>
              <span className="truncate font-mono text-[11px] font-medium tracking-wider text-slate-100">
                {meta.label}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onClose(win.id)}
              aria-label={`Close ${meta.shortTitle}`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-400/30 bg-rose-500/15 text-rose-200 active:bg-rose-500/30"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onClose(win.id)}
                aria-label={`Close ${meta.shortTitle}`}
                title="Close"
                className="group flex h-3 w-3 items-center justify-center rounded-full bg-rose-500/85 text-black transition hover:bg-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-400/60"
              >
                <X className="h-2 w-2 opacity-0 group-hover:opacity-100" />
              </button>
              <button
                type="button"
                onClick={() => onMinimize(win.id)}
                aria-label={`Minimize ${meta.shortTitle}`}
                title="Minimize to Dock"
                className="group flex h-3 w-3 items-center justify-center rounded-full bg-amber-400/85 text-black transition hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/60"
              >
                <Minus className="h-2 w-2 opacity-0 group-hover:opacity-100" />
              </button>
              <button
                type="button"
                onClick={() => onToggleMaximize(win.id)}
                aria-label={win.maximized ? `Restore ${meta.shortTitle}` : `Maximize ${meta.shortTitle}`}
                title={win.maximized ? "Restore" : "Maximize"}
                className="group flex h-3 w-3 items-center justify-center rounded-full bg-emerald-400/85 text-black transition hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/60"
              >
                {win.maximized ? (
                  <Minimize2 className="h-2 w-2 opacity-0 group-hover:opacity-100" />
                ) : (
                  <Maximize2 className="h-2 w-2 opacity-0 group-hover:opacity-100" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 min-w-0">
              <span style={{ color: meta.accent }}>
                <AppGlyph id={win.id} className="h-3.5 w-3.5" />
              </span>
              <span className="truncate font-mono text-[11px] font-medium tracking-wider text-slate-100">
                {meta.label}
              </span>
            </div>

            <span className="hidden sm:inline w-10" aria-hidden="true" />
          </>
        )}
      </div>

      {/* Scrollable Window Body */}
      <div
        className={
          isFullBleedEditorial
            ? "flex-1 overflow-y-auto md:overflow-hidden bg-[#F7F4EE]"
            : isFullBleedProjects
            ? "flex-1 overflow-hidden bg-[#050811]/82 backdrop-blur-xl"
            : isFullBleedExperience
            ? "flex-1 overflow-hidden bg-[#06040D]"
            : isFullBleedSkills
            ? "flex-1 overflow-hidden bg-[#0A1D1C]"
            : isFullBleedEducation
            ? "flex-1 overflow-hidden bg-[#080C17]"
            : isFullBleedResearch
            ? "flex-1 overflow-hidden bg-[#0B080A]"
            : "flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5"
        }
      >
        {children}
      </div>
    </motion.section>
  );
};
