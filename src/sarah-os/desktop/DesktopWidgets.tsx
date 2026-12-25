import React from "react";
import { DesktopAppId } from "../types/workspace";
import { ClockApp } from "../apps/ClockApp";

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
  const today = new Date();
  const monthLabel = new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(today);
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const miniCells = [
    ...Array<null>(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="mx-auto mt-2 flex w-full max-w-[280px] flex-col gap-3 md:fixed md:right-10 lg:right-14 xl:right-16 md:top-14 lg:top-[60px] xl:top-[68px] [@media(min-width:768px)_and_(max-height:680px)]:top-11 [@media(min-width:768px)_and_(max-height:680px)]:scale-90 [@media(min-width:768px)_and_(max-height:680px)]:origin-top-right md:z-10 md:mx-0 md:mt-0 md:w-[280px] pointer-events-none">
      {/* Compact Clock widget shown on mobile or if user closed/minimized the Clock window */}
      {showFallbackClock && (
        <aside
          aria-label="Clock Desktop Widget"
          onClick={() => onOpenApp("clock")}
          className="pointer-events-auto cursor-pointer rounded-2xl border border-white/20 bg-[#070B14]/80 p-4 shadow-[0_18px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition hover:border-cyan-400/40"
        >
          <ClockApp />
        </aside>
      )}

      {showCalendarWidget && (
        <aside
          aria-label="Calendar Desktop Widget"
          onClick={() => onOpenApp("calendar")}
          className="pointer-events-auto cursor-pointer rounded-2xl border border-white/20 bg-[#070B14]/80 p-4 shadow-[0_18px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition hover:border-cyan-400/40"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-wider text-slate-200">
            <span>{monthLabel}</span>
            <span className="text-cyan-300">CALENDAR</span>
          </div>
          <div className="mt-2.5 grid grid-cols-7 gap-1 text-center font-mono text-[10px]">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d} className="pb-0.5 text-slate-500">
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
  );
};
