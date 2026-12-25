import React from "react";
import { ProjectWorldConfig } from "../projectsConfig";

export const ProjectOverview: React.FC<{ project: ProjectWorldConfig }> = ({ project }) => {
  const blocks = [
    { label: "What It Does", text: project.overview.whatItDoes },
    { label: "Why It Was Built", text: project.overview.whyBuilt },
    { label: "Problem Addressed", text: project.overview.problemAddressed },
  ];

  return (
    <section className="space-y-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: project.accentHex }}>
        Overview
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {blocks.map((block) => (
          <div
            key={block.label}
            className="rounded-xl border border-white/10 bg-[#070B14]/75 p-4 backdrop-blur-md"
          >
            <h2 className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              {block.label}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">{block.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
