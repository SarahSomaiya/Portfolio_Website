import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECT_WORLDS } from "../projectsConfig";

interface ProjectStackNavigationProps {
  activeIndex: number;
  total: number;
  accentHex: string;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (idx: number) => void;
}

export const ProjectStackNavigation: React.FC<ProjectStackNavigationProps> = ({
  activeIndex,
  total,
  accentHex,
  onPrev,
  onNext,
  onSelectIndex,
}) => {
  void accentHex;
  void total;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
      {/* Navigation Arrows */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous project in vault"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-white/40 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next project in vault"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-white/40 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Interactive Index Dots */}
      <div className="flex items-center gap-2">
        {PROJECT_WORLDS.map((proj, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-label={`Select ${proj.title}`}
              className="group flex items-center gap-1.5 rounded-full px-2 py-1 transition hover:bg-white/5"
            >
              <span
                className="h-2 rounded-full transition-all"
                style={{
                  width: active ? 22 : 8,
                  backgroundColor: active ? proj.accentHex : "rgba(148,163,184,0.35)",
                  boxShadow: active ? `0 0 10px ${proj.accentHex}` : undefined,
                }}
              />
            </button>
          );
        })}
      </div>

      <div className="hidden sm:block font-mono text-[10px] uppercase tracking-widest text-slate-500">
        SCROLL · ARROWS · ENTER TO OPEN
      </div>
    </div>
  );
};
