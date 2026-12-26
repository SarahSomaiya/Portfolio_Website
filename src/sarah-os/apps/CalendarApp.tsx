import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getLocalizedWeekdayLabels, useLocalClock } from "../hooks/useDeviceStatus";

export const CalendarApp: React.FC = () => {
  const { now: today, timeZone, locale } = useLocalClock("minute");
  const weekdays = getLocalizedWeekdayLabels(locale, timeZone);
  const [viewDate, setViewDate] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone,
  }).format(viewDate);

  const cells: (number | null)[] = [
    ...Array<null>(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const isCurrentMonth =
    year === today.getFullYear() && month === today.getMonth();

  return (
    <div className="flex h-full flex-col justify-between text-slate-200">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-jakarta text-sm font-semibold text-white">{monthLabel}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setViewDate(new Date(year, month - 1, 1))}
            aria-label="Previous month"
            className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewDate(new Date(year, month + 1, 1))}
            aria-label="Next month"
            className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center font-mono text-[10px]">
        {weekdays.map((d, idx) => (
          <div key={`${d}-${idx}`} className="pb-1 text-slate-500">
            {d}
          </div>
        ))}
        {cells.map((day, idx) => {
          const isToday = isCurrentMonth && day === today.getDate();
          return (
            <div
              key={idx}
              className={`flex h-7 items-center justify-center rounded-lg text-[11px] tabular-nums ${
                day === null
                  ? ""
                  : isToday
                  ? "bg-cyan-400 font-bold text-[#05070C] shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              {day ?? ""}
            </div>
          );
        })}
      </div>

      <div className="mt-3 border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
        TODAY:{" "}
        <span className="text-cyan-300">
          {new Intl.DateTimeFormat(locale, {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone,
          }).format(today)}
        </span>
      </div>
    </div>
  );
};
