import React from "react";
import { Download, Printer, X, Mail, Phone, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { usePortfolioSettings } from "./PortfolioContext";

function buildMarkdownResume(): string {
  const { identity, education, internships, projects, publication, achievements, skillGroups, certifications } =
    PORTFOLIO_DATA;
  return [
    `# ${identity.name}`,
    `${identity.phone} | ${identity.email} | ${identity.linkedin} | ${identity.github}`,
    "",
    `## CAREER OBJECTIVE`,
    identity.tagline,
    "",
    `## EDUCATION`,
    ...education.map((e) => `- **${e.institution}** — ${e.degree} (${e.metric}) | ${e.period} | ${e.location}`),
    "",
    `## INTERNSHIPS`,
    ...internships.flatMap((i) => [
      `### ${i.role} — ${i.company} (${i.mode} | ${i.period})`,
      ...i.highlights.map((h) => `- ${h}`),
      "",
    ]),
    `## FEATURED PROJECTS`,
    ...projects.flatMap((p) => [
      `### ${p.title} (${p.techStack.join(", ")})`,
      p.summary,
      ...p.architectureSteps.map((s) => `- ${s}`),
      "",
    ]),
    `## PUBLICATIONS`,
    `- **${publication.title}** — ${publication.venue}. ${publication.description}`,
    "",
    `## ACHIEVEMENTS`,
    ...achievements.map((a) => `- **${a.title}** — ${a.issuer}`),
    "",
    `## TECHNICAL SKILLS`,
    ...skillGroups.map((g) => `- **${g.title}:** ${g.items.join(", ")}`),
    "",
    `## CERTIFICATIONS`,
    certifications.map((c) => `- ${c}`).join("\n"),
  ].join("\n");
}

export const ResumeModal: React.FC = () => {
  const { resumeOpen, closeResume } = usePortfolioSettings();

  if (!resumeOpen) return null;

  const handleDownloadMd = () => {
    const content = buildMarkdownResume();
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Sarah_K_Somaiya_Resume.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Sarah K Somaiya Verified Resume"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#1E2430] bg-[#0B0E14] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2430] bg-[#07090D] px-6 py-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Verified Resume Dossier
            </p>
            <h2 className="font-jakarta text-lg font-semibold text-white">
              {PORTFOLIO_DATA.identity.name}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2430] bg-[#111622] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadMd}
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 font-mono text-xs font-semibold text-[#060709] transition hover:bg-cyan-300"
            >
              <Download className="h-3.5 w-3.5" />
              Download .MD
            </button>
            <button
              type="button"
              onClick={closeResume}
              aria-label="Close resume modal"
              className="rounded-lg border border-[#1E2430] p-1.5 text-slate-400 transition hover:border-slate-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div id="printable-resume-sheet" className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-slate-300">
          <div className="border-b border-[#1E2430] pb-4">
            <h3 className="font-jakarta text-2xl font-bold text-white">{PORTFOLIO_DATA.identity.name}</h3>
            <p className="mt-1 text-slate-300">{PORTFOLIO_DATA.identity.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-cyan-400" /> {PORTFOLIO_DATA.identity.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-cyan-400" /> {PORTFOLIO_DATA.identity.phone}
              </span>
              <a
                href={PORTFOLIO_DATA.identity.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-cyan-400 hover:underline"
              >
                GitHub <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={PORTFOLIO_DATA.identity.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-cyan-400 hover:underline"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-400">Education & Honors</h4>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {PORTFOLIO_DATA.education.map((edu) => (
                <div key={edu.institution} className="rounded-lg border border-[#1E2430] bg-[#07090D] p-3">
                  <div className="font-semibold text-white">{edu.institution}</div>
                  <div className="text-xs text-slate-400">{edu.degree}</div>
                  <div className="mt-1 font-mono text-xs text-amber-400">{edu.metric}</div>
                  <div className="text-xs text-slate-500">{edu.period} · {edu.location}</div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              <strong className="text-slate-200">Achievements:</strong>{" "}
              {PORTFOLIO_DATA.achievements.map((a) => `${a.title} (${a.issuer})`).join(" · ")}
            </p>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-400">Internships</h4>
            <div className="mt-2 space-y-3">
              {PORTFOLIO_DATA.internships.map((job) => (
                <div key={job.id} className="rounded-lg border border-[#1E2430] bg-[#07090D] p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-white">
                      {job.role} — {job.company}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {job.mode} | {job.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-300">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-400">Publication</h4>
            <div className="mt-2 rounded-lg border border-[#1E2430] bg-[#07090D] p-3 text-xs">
              <span className="font-semibold text-white">{PORTFOLIO_DATA.publication.title}</span> —{" "}
              <span className="text-cyan-400">{PORTFOLIO_DATA.publication.venue}</span>.{" "}
              {PORTFOLIO_DATA.publication.description}
            </div>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-400">Skills & Certifications</h4>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {PORTFOLIO_DATA.skillGroups.map((grp) => (
                <div key={grp.id} className="rounded-lg border border-[#1E2430] bg-[#07090D] p-3">
                  <div className="font-mono text-xs font-semibold text-slate-200">{grp.title}</div>
                  <div className="mt-1 text-xs text-slate-400">{grp.items.join(" · ")}</div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              <strong className="text-slate-200">Certifications:</strong>{" "}
              {PORTFOLIO_DATA.certifications.join(" | ")}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
