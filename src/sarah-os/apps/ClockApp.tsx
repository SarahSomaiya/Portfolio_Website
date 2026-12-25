import React, { useEffect, useState } from "react";

export const ClockApp: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  const timeString = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(now);

  const dateString = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(now);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-slate-200">
      {/* Minimal Dark Analog Dial */}
      <div className="relative h-28 w-28 rounded-full border border-white/15 bg-[#060911] shadow-inner">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {/* Hour ticks */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="8"
              x2="50"
              y2={i % 3 === 0 ? "15" : "12"}
              stroke={i % 3 === 0 ? "#94A3B8" : "#334155"}
              strokeWidth={i % 3 === 0 ? "1.6" : "1"}
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
          {/* Hour hand */}
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="27"
            stroke="#F8FAFC"
            strokeWidth="2.4"
            strokeLinecap="round"
            transform={`rotate(${hourDeg} 50 50)`}
          />
          {/* Minute hand */}
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="18"
            stroke="#CBD5E1"
            strokeWidth="1.7"
            strokeLinecap="round"
            transform={`rotate(${minDeg} 50 50)`}
          />
          {/* Second hand */}
          <line
            x1="50"
            y1="55"
            x2="50"
            y2="14"
            stroke="#22D3EE"
            strokeWidth="1"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 50 50)`}
          />
          <circle cx="50" cy="50" r="2.6" fill="#22D3EE" />
        </svg>
      </div>

      <div>
        <div className="font-mono text-xl font-semibold tracking-wider text-white tabular-nums">
          {timeString}
        </div>
        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
          {dateString}
        </div>
      </div>
    </div>
  );
};
