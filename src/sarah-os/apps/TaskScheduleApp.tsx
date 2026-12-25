import React, { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";

const WORKSPACE_TRACKS = [
  {
    id: "aiml",
    title: "AI/ML Development",
    detail: "Model architectures, feature engineering & evaluation pipelines",
  },
  {
    id: "research",
    title: "Research",
    detail: "Adversarial search, fuzzy logic & citation-backed synthesis",
  },
  {
    id: "projects",
    title: "Project Development",
    detail: "RL simulations, computer vision forensics & full-stack apps",
  },
  {
    id: "learning",
    title: "Learning",
    detail: "Reinforcement learning, multi-agent systems & parallel compute",
  },
  {
    id: "career",
    title: "Career Growth",
    detail: "AI/ML & Generative AI Engineering opportunities",
  },
] as const;

export const TaskScheduleApp: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("aiml");

  return (
    <div className="space-y-3 text-slate-200">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-teal-300">
          Workspace Categories
        </span>
        <span className="font-mono text-[10px] text-slate-500">5 ACTIVE</span>
      </div>

      <div className="space-y-2">
        {WORKSPACE_TRACKS.map((track) => {
          const active = track.id === selectedId;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedId(track.id)}
              className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                active
                  ? "border-teal-400/45 bg-teal-400/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
            >
              {active ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              )}
              <div>
                <div className="font-jakarta text-xs font-semibold text-white">{track.title}</div>
                <div className="mt-0.5 text-[11px] text-slate-400">{track.detail}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
