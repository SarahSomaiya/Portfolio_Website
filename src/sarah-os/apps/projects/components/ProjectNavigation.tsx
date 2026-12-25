import React from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { PROJECT_WORLDS, ProjectWorldConfig, ProjectWorldId } from "../projectsConfig";

interface ProjectNavigationProps {
  project: ProjectWorldConfig;
  onBack: () => void;
  onSelectProject: (id: ProjectWorldId) => void;
}

export const ProjectNavigation: React.FC<ProjectNavigationProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const currentIdx = PROJECT_WORLDS.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0 ? PROJECT_WORLDS[currentIdx - 1] : PROJECT_WORLDS[PROJECT_WORLDS.length - 1];
  const nextProject =
    currentIdx < PROJECT_WORLDS.length - 1 ? PROJECT_WORLDS[currentIdx + 1] : PROJECT_WORLDS[0];

  return (
    <section className="space-y-6 border-t border-white/10 pt-6">
      {/* Project Links */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#070B14]/80 p-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
            Project Links &amp; Artifacts
          </div>
          {project.links.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2.5">
              {project.links.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    borderColor: `${project.accentHex}66`,
                    color: project.accentHex,
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs transition hover:bg-white/10"
                >
                  <span>{lnk.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-1.5 font-mono text-xs text-slate-400">
              {project.linksNote ?? "No external links provided for this project."}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition hover:border-cyan-400/50 hover:bg-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO PROJECTS</span>
        </button>
      </div>

      {/* Previous / Next World Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelectProject(prevProject.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#070B14]/70 px-4 py-2.5 text-left transition hover:border-white/25"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-slate-400" />
          <div>
            <div className="font-mono text-[9px] uppercase text-slate-500">Previous World</div>
            <div className="font-jakarta text-xs font-semibold text-white">
              {prevProject.title}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectProject(nextProject.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#070B14]/70 px-4 py-2.5 text-right transition hover:border-white/25"
        >
          <div>
            <div className="font-mono text-[9px] uppercase text-slate-500">Next World</div>
            <div className="font-jakarta text-xs font-semibold text-white">
              {nextProject.title}
            </div>
          </div>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
        </button>
      </div>
    </section>
  );
};
