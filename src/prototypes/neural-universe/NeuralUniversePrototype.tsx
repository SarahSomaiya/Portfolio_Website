import React, { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Download, ExternalLink, Mail, Network, Phone, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA, ProjectItem } from "../../data/portfolioData";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { WebGLErrorBoundary } from "../../components/WebGLErrorBoundary";

const NeuralCanvas = lazy(() =>
  import("./NeuralCanvas").then((m) => ({ default: m.NeuralCanvas }))
);

const NeuralFallback: React.FC<{ selectedCluster: string }> = ({ selectedCluster }) => (
  <svg viewBox="0 0 460 320" className="h-full w-full" aria-hidden="true">
    <g stroke="#2DD4BF" strokeOpacity="0.3" strokeWidth="1.2">
      <line x1="110" y1="85" x2="230" y2="60" />
      <line x1="230" y1="60" x2="345" y2="120" />
      <line x1="230" y1="60" x2="185" y2="205" />
      <line x1="110" y1="85" x2="185" y2="205" />
      <line x1="185" y1="205" x2="345" y2="120" />
      <line x1="345" y1="120" x2="310" y2="240" />
      <line x1="110" y1="85" x2="90" y2="225" />
    </g>
    {[
      { x: 110, y: 85, r: 12, c: "#FBBF24", label: "RL Control" },
      { x: 230, y: 60, r: 14, c: "#2DD4BF", label: "AskLumenAI" },
      { x: 345, y: 120, r: 12, c: "#2DD4BF", label: "RAG Genesis" },
      { x: 310, y: 240, r: 10, c: "#38BDF8", label: "Forensics" },
      { x: 185, y: 205, r: 10, c: "#38BDF8", label: "TruthTeller" },
      { x: 90, y: 225, r: 9, c: "#A7F3D0", label: "Captioning" },
    ].map((n) => (
      <g key={n.label}>
        <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} fillOpacity="0.24" stroke={n.c} strokeWidth="1.5" />
        <text x={n.x + n.r + 6} y={n.y + 4} fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
          {n.label}
        </text>
      </g>
    ))}
    <text x="20" y="302" fill="#2DD4BF" fontSize="10" fontFamily="JetBrains Mono, monospace">
      CLUSTER FILTER: {selectedCluster.toUpperCase()}
    </text>
  </svg>
);

const CLUSTERS = ["all", "RL & Control", "GenAI & RAG", "Forensics & CV", "Deep Learning"] as const;

export const NeuralUniversePrototype: React.FC = () => {
  const { shouldRender3D, reducedMotion, openResume } = usePortfolioSettings();
  const [selectedCluster, setSelectedCluster] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<ProjectItem>(PORTFOLIO_DATA.projects[0]);

  const visibleProjects =
    selectedCluster === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCluster);

  const handleSelectById = (id: string) => {
    const found = PORTFOLIO_DATA.projects.find((p) => p.id === id);
    if (found) setActiveProject(found);
  };

  return (
    <div className="min-h-screen bg-[#060911] text-[#F1F5F9] pb-28">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-teal-500/15 bg-[#060911]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2.5">
            <Network className="h-4 w-4 text-[#2DD4BF]" />
            <span className="font-space text-sm font-bold tracking-wide text-white">
              {PORTFOLIO_DATA.identity.shortName} · Neural Universe
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 font-mono text-xs text-slate-400">
            <a href="#nu-explorer" className="hover:text-[#2DD4BF]">Clusters</a>
            <a href="#nu-about" className="hover:text-[#2DD4BF]">About</a>
            <a href="#nu-experience" className="hover:text-[#2DD4BF]">Experience</a>
            <a href="#nu-research" className="hover:text-[#2DD4BF]">Research</a>
            <a href="#nu-skills" className="hover:text-[#2DD4BF]">Skills</a>
            <a href="#nu-contact" className="hover:text-[#2DD4BF]">Contact</a>
          </nav>
          <button
            type="button"
            onClick={openResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2DD4BF]/40 bg-[#2DD4BF]/10 px-3 py-1.5 font-mono text-xs text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#060911] transition"
          >
            <Download className="h-3.5 w-3.5" /> Resume
          </button>
        </div>
      </header>

      {/* 1. HERO + INTERACTIVE 3D CLUSTER UNIVERSE */}
      <section className="relative border-b border-teal-500/15 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_40%,rgba(45,212,191,0.12),transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8 py-14 lg:grid-cols-12 lg:py-20">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3 py-1 font-mono text-[11px] text-[#FBBF24]">
              <Sparkles className="h-3 w-3" /> Prototype 03 // Semantic Cluster Network
            </span>
            <h1 className="mt-4 font-space text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl">
              Mapping Connected Intelligence Across{" "}
              <span className="text-[#2DD4BF]">RL, RAG &amp; Vision</span>.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {PORTFOLIO_DATA.identity.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#nu-explorer"
                className="rounded-xl bg-[#2DD4BF] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#060911] hover:bg-teal-300 transition"
              >
                Explore Node Clusters
              </a>
              <button
                type="button"
                onClick={openResume}
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white hover:border-[#2DD4BF]/50 transition"
              >
                Open Resume
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-teal-500/20 bg-[#0A0F1C]/90 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-500/15 px-4 py-2.5">
                <span className="font-mono text-[11px] text-[#2DD4BF]">
                  CLICK A 3D NODE TO INSPECT · FILTER BY CLUSTER:
                </span>
                <div className="flex flex-wrap gap-1">
                  {CLUSTERS.map((cl) => (
                    <button
                      key={cl}
                      type="button"
                      onClick={() => {
                        setSelectedCluster(cl);
                        const first =
                          cl === "all"
                            ? PORTFOLIO_DATA.projects[0]
                            : PORTFOLIO_DATA.projects.find((p) => p.category === cl);
                        if (first) setActiveProject(first);
                      }}
                      className={`rounded px-2 py-0.5 font-mono text-[10px] transition ${
                        selectedCluster === cl
                          ? "bg-[#2DD4BF] text-[#060911] font-bold"
                          : "bg-white/5 text-slate-400 hover:text-white"
                      }`}
                    >
                      {cl === "all" ? "All" : cl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-[310px] sm:h-[360px]">
                {shouldRender3D ? (
                  <WebGLErrorBoundary fallback={<NeuralFallback selectedCluster={selectedCluster} />}>
                    <Suspense fallback={<NeuralFallback selectedCluster={selectedCluster} />}>
                      <NeuralCanvas
                        selectedCluster={selectedCluster}
                        selectedProjectId={activeProject.id}
                        onSelectProject={handleSelectById}
                      />
                    </Suspense>
                  </WebGLErrorBoundary>
                ) : (
                  <NeuralFallback selectedCluster={selectedCluster} />
                )}
              </div>

              <div className="border-t border-teal-500/15 bg-[#070B14] px-4 py-2.5 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                <span>
                  SELECTED NODE: <strong className="text-[#FBBF24]">{activeProject.title}</strong>
                </span>
                <a href="#nu-explorer" className="text-[#2DD4BF] hover:underline">
                  Inspect Cluster Details ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CLUSTER & PROJECT EXPLORER */}
      <section id="nu-explorer" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-teal-500/15">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
              Node Network Explorer
            </p>
            <h2 className="mt-1 font-space text-3xl font-bold text-white">
              Project Clusters &amp; Architecture
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CLUSTERS.map((cl) => (
              <button
                key={cl}
                type="button"
                onClick={() => setSelectedCluster(cl)}
                className={`rounded-full px-3 py-1 font-mono text-xs transition ${
                  selectedCluster === cl
                    ? "bg-[#2DD4BF] text-[#060911] font-semibold"
                    : "border border-white/10 bg-[#0B1120] text-slate-300 hover:border-[#2DD4BF]/50"
                }`}
              >
                {cl === "all" ? "All Clusters" : cl}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {visibleProjects.map((proj) => {
              const selected = activeProject.id === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProject(proj)}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition ${
                    selected
                      ? "border-[#2DD4BF] bg-[#0C1829]"
                      : "border-white/10 bg-[#0A0F1C] hover:border-teal-500/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#2DD4BF]">{proj.category}</span>
                      <span className="text-[#FBBF24]">#{proj.code}</span>
                    </div>
                    <h3 className="mt-2 font-space text-lg font-bold text-white">{proj.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">{proj.subtitle}</p>
                  </div>
                  <div className="mt-4 font-mono text-[11px] text-slate-500">{proj.origin}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#2DD4BF]/30 bg-[#0B1222] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[#FBBF24]">CLUSTER: {activeProject.category.toUpperCase()}</span>
              <span className="text-slate-400">{activeProject.origin}</span>
            </div>
            <h3 className="mt-3 font-space text-2xl font-bold text-white">{activeProject.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeProject.summary}</p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {activeProject.verifiedSpecs.map((sp) => (
                <div key={sp.label} className="rounded-xl border border-white/10 bg-[#060911] p-3">
                  <div className="font-mono text-[10px] uppercase text-slate-400">{sp.label}</div>
                  <div className="mt-1 font-mono text-xs font-semibold text-[#2DD4BF]">{sp.value}</div>
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-xs leading-relaxed text-slate-300">
              {activeProject.architectureSteps.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBBF24]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.techStack.map((t) => (
                  <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
              {activeProject.links?.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#2DD4BF] hover:underline"
                >
                  {l.label} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT */}
      <section id="nu-about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-teal-500/15">
        <p className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">Origin &amp; Education</p>
        <h2 className="mt-1 font-space text-3xl font-bold text-white">About {PORTFOLIO_DATA.identity.shortName}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PORTFOLIO_DATA.education.map((e) => (
            <div key={e.institution} className="rounded-2xl border border-white/10 bg-[#0A0F1C] p-5">
              <div className="font-mono text-xs text-[#FBBF24]">{e.metric}</div>
              <h3 className="mt-1 font-space text-lg font-bold text-white">{e.institution}</h3>
              <p className="mt-1 text-xs text-slate-300">{e.degree}</p>
              <p className="mt-2 font-mono text-[11px] text-slate-500">
                {e.period} · {e.location}
              </p>
            </div>
          ))}
          <div className="rounded-2xl border border-[#2DD4BF]/30 bg-[#0A1622] p-5">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#2DD4BF]">
              <Award className="h-4 w-4" /> Honors
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {PORTFOLIO_DATA.achievements.map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong>
                  <div className="text-xs text-slate-400">{a.issuer}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. INTERNSHIPS & EXPERIENCE */}
      <section id="nu-experience" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-teal-500/15">
        <p className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">Industry Graph</p>
        <h2 className="mt-1 font-space text-3xl font-bold text-white">Internships &amp; Applied AI</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {PORTFOLIO_DATA.internships.map((job) => (
            <div key={job.id} className="rounded-2xl border border-white/10 bg-[#0A0F1C] p-6">
              <span className="font-mono text-xs text-[#FBBF24]">{job.period}</span>
              <h3 className="mt-1 font-space text-xl font-bold text-white">{job.company}</h3>
              <p className="text-xs font-medium text-[#2DD4BF]">
                {job.role} · {job.mode}
              </p>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300">
                {job.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RESEARCH & TECHNICAL INTERESTS */}
      <section id="nu-research" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-teal-500/15">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#FBBF24]/30 bg-[#121218] p-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FBBF24]">
              <BookOpen className="h-4 w-4" /> ResearchGate Publication
            </div>
            <h2 className="mt-3 font-space text-2xl font-bold text-white">{PORTFOLIO_DATA.publication.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{PORTFOLIO_DATA.publication.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PORTFOLIO_DATA.researchInterests.map((r) => (
              <div key={r.title} className="rounded-2xl border border-white/10 bg-[#0A0F1C] p-5">
                <h3 className="font-space text-base font-bold text-white">{r.title}</h3>
                <p className="mt-2 text-xs text-slate-400">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SKILLS & CERTIFICATIONS */}
      <section id="nu-skills" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-teal-500/15">
        <p className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">Capabilities</p>
        <h2 className="mt-1 font-space text-3xl font-bold text-white">Skills &amp; Certifications</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.skillGroups.map((g) => (
            <div key={g.id} className="rounded-2xl border border-white/10 bg-[#0A0F1C] p-5">
              <h3 className="font-mono text-xs text-[#2DD4BF]">{g.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((i) => (
                  <span key={i} className="rounded bg-white/5 px-2 py-0.5 text-xs text-slate-300">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {PORTFOLIO_DATA.certifications.map((c) => (
            <span key={c} className="rounded-full border border-teal-500/20 bg-[#0A0F1C] px-3 py-1 font-mono text-xs text-slate-300">
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* 7. CONTACT & RESUME */}
      <footer id="nu-contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-teal-500/25 bg-[#0A1220] p-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-space text-2xl font-bold text-white">Connect With {PORTFOLIO_DATA.identity.shortName}</h2>
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-slate-300">
              <a href={`mailto:${PORTFOLIO_DATA.identity.email}`} className="inline-flex items-center gap-1.5 hover:text-[#2DD4BF]">
                <Mail className="h-3.5 w-3.5 text-[#2DD4BF]" /> {PORTFOLIO_DATA.identity.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#FBBF24]" /> {PORTFOLIO_DATA.identity.phone}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={PORTFOLIO_DATA.identity.github} target="_blank" rel="noreferrer" className="rounded-xl border border-white/15 px-4 py-2 font-mono text-xs hover:border-[#2DD4BF]">
              GitHub
            </a>
            <a href={PORTFOLIO_DATA.identity.linkedin} target="_blank" rel="noreferrer" className="rounded-xl border border-white/15 px-4 py-2 font-mono text-xs hover:border-[#2DD4BF]">
              LinkedIn
            </a>
            <button
              type="button"
              onClick={openResume}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2DD4BF] px-4 py-2 font-mono text-xs font-bold text-[#060911] hover:bg-teal-300"
            >
              <Download className="h-3.5 w-3.5" /> Resume
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
