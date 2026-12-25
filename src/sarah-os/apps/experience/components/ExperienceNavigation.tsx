import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EXPERIENCES, ExperienceConfig, ExperienceId } from "../experienceConfig";

interface ExperienceNavigationProps {
  experience: ExperienceConfig;
  onBack: () => void;
  onSelect: (id: ExperienceId) => void;
}

export const ExperienceNavigation: React.FC<ExperienceNavigationProps> = ({
  experience,
  onBack,
  onSelect,
}) => {
  const idx = EXPERIENCES.findIndex((e) => e.id === experience.id);
  const prev = idx > 0 ? EXPERIENCES[idx - 1] : EXPERIENCES[EXPERIENCES.length - 1];
  const next = idx < EXPERIENCES.length - 1 ? EXPERIENCES[idx + 1] : EXPERIENCES[0];

  return (
    <section className="space-y-4 border-t border-white/10 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelect(prev.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-left transition hover:border-white/25"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-slate-400" />
          <div>
            <div className="font-mono text-[9px] uppercase text-slate-500">Previous Chapter</div>
            <div className="font-jakarta text-xs font-semibold text-white">
              {prev.company}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition hover:border-violet-400/60 hover:bg-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO EXPERIENCE</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect(next.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-right transition hover:border-white/25"
        >
          <div>
            <div className="font-mono text-[9px] uppercase text-slate-500">Next Chapter</div>
            <div className="font-jakarta text-xs font-semibold text-white">
              {next.company}
            </div>
          </div>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
        </button>
      </div>
    </section>
  );
};
