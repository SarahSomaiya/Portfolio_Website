import React, { useEffect, useState } from "react";
import { CalendarDays, ChevronDown, ChevronUp, Clock3 } from "lucide-react";
import { DesktopAppId } from "../types/workspace";
import { ClockApp } from "../apps/ClockApp";
import { getLocalizedWeekdayLabels, useLocalClock } from "../hooks/useDeviceStatus";

interface DesktopWidgetsProps {
  onOpenApp: (id: DesktopAppId) => void;
  showCalendarWidget: boolean;
  showFallbackClock: boolean;
}

export const DesktopWidgets: React.FC<DesktopWidgetsProps> = ({
  onOpenApp,
  showCalendarWidget,
  showFallbackClock,
}) => {
  const [mobileExpanded, setMobileExpanded] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.innerHeight >= 640;
  });

  const { now: today, timeZone, locale } = useLocalClock("minute");
  const weekdays = getLocalizedWeekdayLabels(locale, timeZone);

  useEffect(() => {
    const onResize = () => {
      if (window.innerHeight < 620) {
        setMobileExpanded(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!showCalendarWidget && !showFallbackClock) {
    return null;
  }

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone,
  }).format(today);
  const shortDateLabel = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone,
  }).format(today);
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const miniCells = [
    ...Array<null>(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="mx-auto mt-1 flex w-full max-w-[min(280px,calc(100vw-24px))] flex-col gap-2.5 sm:gap-3 md:fixed md:right-10 lg:right-14 xl:right-16 md:top-14 lg:top-[60px] xl:top-[68px] [@media(min-width:768px)_and_(max-height:680px)]:top-11 [@media(min-width:768px)_and_(max-height:680px)]:scale-90 [@media(min-width:768px)_and_(max-height:680px)]:origin-top-right md:z-10 md:mx-0 md:mt-0 md:w-[280px] pointer-events-none">
      {/* Mobile-only Compact Collapse / Expand Bar (avoids covering navigation bar on tight screens like 320x568) */}
      <div className="pointer-events-auto flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#070B14]/82 px-3 py-1.5 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-2 min-w-0 font-mono text-[10.5px] text-slate-200">
          <Clock3 className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <span className="truncate">{shortDateLabel}</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          aria-label={mobileExpanded ? "Hide desktop widgets" : "Show desktop widgets"}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300 active:bg-white/15"
        >
          <CalendarDays className="h-3 w-3" />
          <span>{mobileExpanded ? "Hide" : "Widgets"}</span>
          {mobileExpanded ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )}
        </button>
      </div>

      <div
        className={`${
          mobileExpanded ? "flex" : "hidden md:flex"
        } flex-col gap-2.5 sm:gap-3`}
      >
        {/* Compact Clock widget shown on mobile or if user closed/minimized the Clock window */}
        {showFallbackClock && (
          <aside
            aria-label="Clock Desktop Widget"
            onClick={() => onOpenApp("clock")}
            className="pointer-events-auto cursor-pointer rounded-2xl border border-white/20 bg-[#070B14]/80 p-3.5 sm:p-4 shadow-[0_18px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition hover:border-cyan-400/40"
          >
            <ClockApp />
          </aside>
        )}

        {showCalendarWidget && (
          <aside
            aria-label="Calendar Desktop Widget"
            onClick={() => onOpenApp("calendar")}
            className="pointer-events-auto cursor-pointer rounded-2xl border border-white/20 bg-[#070B14]/80 p-3.5 sm:p-4 shadow-[0_18px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition hover:border-cyan-400/40"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-wider text-slate-200">
              <span>{monthLabel}</span>
              <span className="text-cyan-300">CALENDAR</span>
            </div>
            <div className="mt-2.5 grid grid-cols-7 gap-1 text-center font-mono text-[10px]">
              {weekdays.map((d, idx) => (
                <div key={`${d}-${idx}`} className="pb-0.5 text-slate-500">
                  {d}
                </div>
              ))}
              {miniCells.map((day, idx) => (
                <div
                  key={idx}
                  className={`flex h-6 items-center justify-center rounded-md text-[11px] tabular-nums ${
                    day === today.getDate()
                      ? "bg-cyan-400 font-bold text-[#05070C] shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                      : day
                      ? "text-slate-300"
                      : ""
                  }`}
                >
                  {day ?? ""}
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
