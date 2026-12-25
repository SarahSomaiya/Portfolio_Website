import React from "react";
import { ProjectWorldConfig } from "../projectsConfig";

export const ProjectFeatures: React.FC<{ project: ProjectWorldConfig }> = ({ project }) => {
  return (
    <section className="space-y-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: project.accentHex }}>
        Key Features
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        {project.keyFeatures.map((feat) => (
          <div
            key={feat.title}
            className="rounded-xl border border-white/10 bg-[#070B14]/75 p-4 transition hover:border-white/25"
          >
            <h3 className="font-jakarta text-sm font-semibold text-white">{feat.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{feat.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
