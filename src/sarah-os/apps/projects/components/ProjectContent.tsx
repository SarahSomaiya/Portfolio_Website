import React from "react";
import { ProjectWorldConfig } from "../projectsConfig";

export const ProjectContent: React.FC<{ project: ProjectWorldConfig }> = ({ project }) => {
  return (
    <section className="space-y-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: project.accentHex }}>
        Implementation &amp; Engineering Decisions
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-white/10 bg-[#070B14]/75 p-5 lg:col-span-7">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
            Implementation Pipeline
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            {project.implementation.architectureSummary}
          </p>
          <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-slate-200">
            {project.implementation.steps.map((step) => (
              <li key={step} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: project.accentHex }}
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#070B14]/75 p-5 lg:col-span-5">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
            Key Engineering Decisions
          </h3>
          <ul className="mt-3 space-y-3 text-xs leading-relaxed text-slate-200">
            {project.implementation.engineeringDecisions.map((dec) => (
              <li
                key={dec}
                className="rounded-lg border border-white/10 bg-black/35 p-3"
              >
                {dec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
