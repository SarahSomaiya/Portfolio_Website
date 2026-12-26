import React, { useEffect, useRef, useState } from "react";
import { LayoutGrid, X } from "lucide-react";
import {
  DOCK_UTILITY_IDS,
  DesktopAppId,
  PORTFOLIO_APPS,
  getAppMeta,
} from "../types/workspace";
import { AppGlyph } from "./AppGlyph";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { playDockHover, playDockTick } from "../utils/soundEngine";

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
  const [mobileMoreOpen, setMobileMoreOpen] = useState<boolean>(false);
  const [isUltraNarrow, setIsUltraNarrow] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 430 : false
  );

  useEffect(() => {
    const onResize = () => setIsUltraNarrow(window.innerWidth < 430);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!mobileMoreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMoreOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMoreOpen]);

  const primaryPortfolioApps = PORTFOLIO_APPS.filter((app) => app.id !== "goals");
  const mobileBarApps = isUltraNarrow
    ? primaryPortfolioApps.slice(0, 4)
    : primaryPortfolioApps;
  const mobileOverflowPortfolioApps = isUltraNarrow
    ? primaryPortfolioApps.slice(4)
    : [];
  const hasMoreActiveDot =
    mobileOverflowPortfolioApps.some((a) => openIds.includes(a.id)) ||
    DOCK_UTILITY_IDS.some((id) => openIds.includes(id));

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

    // Enlarged (~22-25%) rounded-square containers for the 6 portfolio thumbnails; scales smoothly for 768px & 1024px without clipping
    const sizeClasses = isUtility
      ? "h-11 w-11 md:h-[40px] md:w-[40px] lg:h-[52px] lg:w-[52px] xl:h-[60px] xl:w-[60px] rounded-xl lg:rounded-2xl"
      : "h-[52px] w-[52px] md:h-[48px] md:w-[48px] lg:h-[66px] lg:w-[66px] xl:h-[76px] xl:w-[76px] rounded-[24%] overflow-hidden";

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

      {/* Desktop macOS-Style Floating Dock (md and up — preserved unchanged) */}
      <div className="hidden md:flex items-end gap-1.5 lg:gap-2.5 xl:gap-3.5 overflow-x-auto rounded-[28px] border border-white/15 bg-[#070B14]/80 px-3.5 lg:px-5 pb-2.5 pt-3 shadow-[0_26px_70px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
        {/* Primary Portfolio Applications (Goals removed from dock per workspace layout) */}
        {primaryPortfolioApps.map((app) => renderDockButton(app.id, false))}

        {/* Divider separating Portfolio Applications from System Utilities */}
        <div aria-hidden="true" className="mx-1 lg:mx-1.5 mb-3 h-10 lg:h-12 w-px shrink-0 bg-white/15" />

        {/* System Utilities & Widgets */}
        {DOCK_UTILITY_IDS.map((id) => renderDockButton(id, true))}
      </div>

      {/* Mobile "More" Drawer Popover (remaining apps + system utilities) */}
      {mobileMoreOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMoreOpen(false)}
            className="fixed inset-0 z-40 bg-black/45 md:hidden"
          />
          <div
            role="dialog"
            aria-label="More SARAH PORTFOLIO applications"
            className="fixed bottom-[86px] left-1/2 z-50 w-[calc(100vw-1rem)] max-w-sm -translate-x-1/2 rounded-3xl border border-white/15 bg-[#070B14]/95 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl md:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                All Apps &amp; Utilities
              </span>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(false)}
                aria-label="Close More menu"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 active:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mobileOverflowPortfolioApps.length > 0 && (
              <div className="mb-3.5">
                <p className="mb-2 font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
                  Portfolio
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {mobileOverflowPortfolioApps.map((app) => {
                    const thumb = !failedImages[app.id] ? TASKBAR_THUMBNAILS[app.id] : undefined;
                    const isAppOpen = openIds.includes(app.id);
                    const isAppMin = minimizedIds.includes(app.id);
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => {
                          setMobileMoreOpen(false);
                          onAppClick(app.id);
                        }}
                        className="flex min-h-[52px] items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.04] px-2.5 py-2 text-left transition active:scale-[0.98]"
                      >
                        <span
                          className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border"
                          style={{ borderColor: app.borderTint, background: "#0A0F1A" }}
                        >
                          {thumb ? (
                            <img src={thumb} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center" style={{ color: app.accent }}>
                              <AppGlyph id={app.id} className="h-5 w-5" />
                            </span>
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-manrope text-xs font-semibold text-white">
                            {app.shortTitle}
                          </div>
                          {isAppOpen && (
                            <div className="font-mono text-[9px]" style={{ color: isAppMin ? "#FBBF24" : app.accent }}>
                              {isAppMin ? "Minimized" : "Active"}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <p className="mb-2 font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
                Workspace Utilities
              </p>
              <div className="grid grid-cols-4 gap-2">
                {DOCK_UTILITY_IDS.map((id) => {
                  const meta = getAppMeta(id);
                  const isOpen = openIds.includes(id);
                  const isMin = minimizedIds.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setMobileMoreOpen(false);
                        onAppClick(id);
                      }}
                      className="flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-1 py-2 text-center active:scale-[0.97]"
                    >
                      <span
                        className="relative flex h-8 w-8 items-center justify-center rounded-lg border"
                        style={{
                          color: meta.accent,
                          borderColor: meta.borderTint,
                          background: meta.bgGradient,
                        }}
                      >
                        <AppGlyph id={id} className="h-4 w-4" />
                        {isOpen && (
                          <span
                            className="absolute -bottom-1 h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: isMin ? "#FBBF24" : meta.accent }}
                          />
                        )}
                      </span>
                      <span className="max-w-full truncate font-manrope text-[10px] text-slate-200">
                        {meta.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Compact Mobile Bottom Navigation Bar (< md) */}
      <div className="flex md:hidden items-center justify-center gap-2 sm:gap-2.5 rounded-[24px] border border-white/15 bg-[#070B14]/88 px-3 py-2 shadow-[0_22px_60px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
        {mobileBarApps.map((app) => {
          const meta = getAppMeta(app.id);
          const isOpen = openIds.includes(app.id);
          const isMin = minimizedIds.includes(app.id);
          const isFocused = focusedId === app.id && !isMin;
          const isTourTarget = tourActive && highlightedTourId === app.id;
          const thumb = !failedImages[app.id] ? TASKBAR_THUMBNAILS[app.id] : undefined;
          return (
            <button
              key={app.id}
              type="button"
              data-tour-id={app.id}
              onClick={() => {
                setMobileMoreOpen(false);
                onAppClick(app.id);
              }}
              aria-label={`${isMin ? "Restore" : "Open"} ${meta.shortTitle}`}
              className="relative flex flex-col items-center gap-1 focus:outline-none touch-manipulation"
            >
              <span
                style={{
                  borderColor: isTourTarget ? "#F5F1FF" : isFocused ? meta.accent : meta.borderTint,
                  boxShadow: isFocused
                    ? `0 0 16px ${meta.glowTint}`
                    : `0 6px 14px rgba(0,0,0,0.45)`,
                }}
                className="flex h-11 w-11 min-[360px]:h-12 min-[360px]:w-12 items-center justify-center overflow-hidden rounded-[24%] border bg-[#0A0F1A] transition active:scale-95"
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt=""
                    width={96}
                    height={96}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [app.id]: true }))
                    }
                    className="h-full w-full select-none object-cover"
                  />
                ) : (
                  <span style={{ color: meta.accent }}>
                    <AppGlyph id={app.id} className="h-5 w-5" />
                  </span>
                )}
              </span>
              <span className="max-w-[52px] truncate font-manrope text-[9.5px] font-medium text-slate-300">
                {meta.shortTitle}
              </span>
              {isOpen && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 right-0.5 h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: isMin ? "#FBBF24" : meta.accent,
                    boxShadow: `0 0 6px ${isMin ? "#FBBF24" : meta.accent}`,
                  }}
                />
              )}
            </button>
          );
        })}

        {/* Mobile "More" Drawer Button */}
        <button
          type="button"
          data-tour-id="more"
          aria-expanded={mobileMoreOpen}
          aria-label="More applications and utilities"
          onClick={() => {
            playDockTick(soundMuted);
            setMobileMoreOpen((o) => !o);
          }}
          className="relative flex flex-col items-center gap-1 focus:outline-none touch-manipulation"
        >
          <span
            className={`flex h-11 w-11 min-[360px]:h-12 min-[360px]:w-12 items-center justify-center rounded-[24%] border transition active:scale-95 ${
              mobileMoreOpen
                ? "border-[#B99AFF] bg-[#8B5CF6]/25 text-white shadow-[0_0_16px_rgba(139,92,246,0.45)]"
                : "border-white/20 bg-white/[0.06] text-slate-200"
            }`}
          >
            <LayoutGrid className="h-5 w-5" />
          </span>
          <span className="font-manrope text-[9.5px] font-medium text-slate-300">More</span>
          {hasMoreActiveDot && (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-[#B99AFF]"
            />
          )}
        </button>
      </div>
    </nav>
  );
};
