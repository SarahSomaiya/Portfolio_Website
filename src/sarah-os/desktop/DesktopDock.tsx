import React, { useRef, useState } from "react";
import {
  DOCK_UTILITY_IDS,
  DesktopAppId,
  PORTFOLIO_APPS,
  getAppMeta,
} from "../types/workspace";
import { AppGlyph } from "./AppGlyph";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { playDockHover } from "../utils/soundEngine";

const TASKBAR_THUMBNAILS: Partial<Record<DesktopAppId, string>> = {
  about: "/assets/taskbar/about-me.webp",
  experience: "/assets/taskbar/experience.webp",
  projects: "/assets/taskbar/projects.webp",
  research: "/assets/taskbar/research.webp",
  skills: "/assets/taskbar/skills.webp",
  education: "/assets/taskbar/education.webp",
};

interface DesktopDockProps {
  openIds: DesktopAppId[];
  minimizedIds: DesktopAppId[];
  focusedId: DesktopAppId | null;
  flashingIds?: DesktopAppId[];
  highlightedTourId?: DesktopAppId | null;
  tourActive?: boolean;
  onAppClick: (id: DesktopAppId) => void;
  reducedMotion: boolean;
}

export const DesktopDock: React.FC<DesktopDockProps> = ({
  openIds,
  minimizedIds,
  focusedId,
  flashingIds = [],
  highlightedTourId = null,
  tourActive = false,
  onAppClick,
  reducedMotion,
}) => {
  const { soundMuted } = usePortfolioSettings();
  const navRef = useRef<HTMLElement>(null);
  const lastHoveredIdRef = useRef<DesktopAppId | null>(null);
  const [tooltip, setTooltip] = useState<{ label: string; x: number } | null>(null);
  const [failedImages, setFailedImages] = useState<Partial<Record<DesktopAppId, boolean>>>({});

  const handleEnter = (id: DesktopAppId, el: HTMLButtonElement, playSound = false) => {
    if (playSound && lastHoveredIdRef.current !== id) {
      lastHoveredIdRef.current = id;
      playDockHover(soundMuted);
    }
    const meta = getAppMeta(id);
    const isMinimized = minimizedIds.includes(id);
    const navRect = navRef.current?.getBoundingClientRect();
    const btnRect = el.getBoundingClientRect();
    const x = navRect ? btnRect.left - navRect.left + btnRect.width / 2 : 0;
    setTooltip({
      label: `${meta.shortTitle}${isMinimized ? " · Minimized" : ""}`,
      x,
    });
  };

  const renderDockButton = (id: DesktopAppId, isUtility = false) => {
    const meta = getAppMeta(id);
    const isOpen = openIds.includes(id);
    const isMinimized = minimizedIds.includes(id);
    const isFocused = focusedId === id && !isMinimized;
    const isFlashing = flashingIds.includes(id);
    const isTourTarget = tourActive && highlightedTourId === id;
    const isDimmedByTour = tourActive && highlightedTourId !== null && !isTourTarget;
    const thumbnailSrc = !isUtility && !failedImages[id] ? TASKBAR_THUMBNAILS[id] : undefined;

    // Enlarged (~22-25%) rounded-square containers for the 6 portfolio thumbnails; proportional utility icons
    const sizeClasses = isUtility
      ? "h-11 w-11 sm:h-[52px] sm:w-[52px] lg:h-[60px] lg:w-[60px] rounded-2xl"
      : "h-[56px] w-[56px] sm:h-[64px] sm:w-[64px] lg:h-[76px] lg:w-[76px] rounded-[24%] overflow-hidden";

    const glyphClasses = isUtility
      ? "h-5 w-5 lg:h-[22px] lg:w-[22px]"
      : "h-6 w-6 lg:h-[30px] lg:w-[30px]";

    return (
      <div
        key={id}
        className={`relative flex shrink-0 flex-col items-center transition-opacity duration-300 ${
          isDimmedByTour ? "opacity-35" : "opacity-100"
        }`}
      >
        {isTourTarget && !reducedMotion && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[26%] border border-[#B99AFF]/80 bg-[#8B5CF6]/20 blur-[3px] animate-pulse"
          />
        )}
        <button
          type="button"
          data-tour-id={id}
          onClick={() => onAppClick(id)}
          onMouseEnter={(e) => handleEnter(id, e.currentTarget, true)}
          onMouseLeave={() => {
            lastHoveredIdRef.current = null;
            setTooltip(null);
          }}
          onFocus={(e) => handleEnter(id, e.currentTarget, false)}
          onBlur={() => setTooltip(null)}
          aria-label={`${isMinimized ? "Restore" : "Open"} ${meta.shortTitle}`}
          style={{
            color: meta.accent,
            background: thumbnailSrc ? "#0A0F1A" : meta.bgGradient,
            borderColor: isTourTarget
              ? "#F5F1FF"
              : isFlashing
              ? "#E9D5FF"
              : isFocused
              ? meta.accent
              : meta.borderTint,
            boxShadow: isTourTarget
              ? `0 0 34px ${meta.accent}, 0 0 18px rgba(196,167,255,0.9), inset 0 1px 0 rgba(255,255,255,0.5)`
              : isFlashing
              ? `0 0 28px ${meta.accent}, 0 0 12px rgba(233,213,255,0.85), inset 0 1px 0 rgba(255,255,255,0.45)`
              : isFocused
              ? `0 0 22px ${meta.glowTint}, 0 10px 24px rgba(0,0,0,0.55)`
              : thumbnailSrc
              ? `0 8px 20px rgba(0,0,0,0.55), 0 0 14px ${meta.glowTint}`
              : `0 8px 18px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.16)`,
          }}
          className={`group relative flex ${sizeClasses} items-center justify-center border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-300/70 ${
            (isFlashing || isTourTarget) && !reducedMotion ? "-translate-y-2.5 scale-[1.12]" : ""
          } ${
            !reducedMotion
              ? "hover:-translate-y-2.5 hover:scale-[1.12] hover:brightness-[1.12] active:scale-[0.98]"
              : "hover:brightness-125"
          }`}
        >
          {thumbnailSrc ? (
            <img
              src={thumbnailSrc}
              alt=""
              width={296}
              height={296}
              loading="eager"
              decoding="async"
              draggable={false}
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [id]: true }))
              }
              className={`h-full w-full select-none object-cover transition-all duration-200 ${
                reducedMotion ? "" : "group-hover:scale-[1.06] group-hover:brightness-110"
              }`}
            />
          ) : (
            <AppGlyph id={id} className={glyphClasses} />
          )}
        </button>

        {/* Enlarged Active / Minimized Indicator Dot */}
        <div className="mt-2 flex h-2 items-center justify-center">
          {isOpen && (
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full transition-colors"
              style={{
                backgroundColor: isMinimized ? "#FBBF24" : meta.accent,
                boxShadow: `0 0 10px ${isMinimized ? "#FBBF24" : meta.accent}`,
              }}
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <nav
      ref={navRef}
      aria-label="SARAH PORTFOLIO Application Dock"
      className={`fixed bottom-3 left-1/2 max-w-[calc(100vw-1rem)] -translate-x-1/2 ${
        tourActive ? "z-50" : "z-40"
      }`}
    >
      {/* Floating Tooltip outside scroll overflow container */}
      {tooltip && (
        <span
          style={{ left: tooltip.x }}
          className="pointer-events-none absolute -top-12 z-50 -translate-x-1/2 whitespace-nowrap rounded-xl border border-white/20 bg-[#060911]/95 px-3.5 py-1.5 font-manrope text-[12px] font-medium tracking-normal text-white shadow-[0_12px_30px_rgba(0,0,0,0.78)] backdrop-blur-xl"
        >
          {tooltip.label}
        </span>
      )}

      <div className="flex items-end gap-2.5 sm:gap-3 lg:gap-3.5 overflow-x-auto rounded-[28px] border border-white/15 bg-[#070B14]/80 px-4 sm:px-5 pb-2.5 pt-3 shadow-[0_26px_70px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
        {/* Primary Portfolio Applications (Goals removed from dock per workspace layout) */}
        {PORTFOLIO_APPS.filter((app) => app.id !== "goals").map((app) =>
          renderDockButton(app.id, false)
        )}

        {/* Divider separating Portfolio Applications from System Utilities */}
        <div aria-hidden="true" className="mx-1.5 mb-3 h-11 lg:h-12 w-px shrink-0 bg-white/15" />

        {/* System Utilities & Widgets */}
        {DOCK_UTILITY_IDS.map((id) => renderDockButton(id, true))}
      </div>
    </nav>
  );
};
