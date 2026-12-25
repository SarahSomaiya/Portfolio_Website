import React from "react";
import { ArrowRight } from "lucide-react";
import { ProjectWorldConfig } from "../projectsConfig";

export const ProjectArchitecture: React.FC<{ project: ProjectWorldConfig }> = ({ project }) => {
  return (
    <section className="space-y-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: project.accentHex }}>
        Technical Implementation &amp; Architecture
      </div>

      {/* Visual Pipeline / Workflow Diagram */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {project.workflowNodes.map((node, idx) => (
          <div
            key={node.step}
            className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#070B14]/80 p-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-jakarta text-sm font-semibold text-white">{node.title}</h3>
                {idx < project.workflowNodes.length - 1 && (
                  <ArrowRight className="hidden lg:inline h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-500" />
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{node.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Implementation Steps & Engineering Decisions */}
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
            Engineering Decisions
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
