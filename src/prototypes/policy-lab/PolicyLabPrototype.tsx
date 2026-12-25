import React, { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Award,
  BookOpen,
  Command,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Search,
  Sliders,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA, ProjectItem } from "../../data/portfolioData";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { WebGLErrorBoundary } from "../../components/WebGLErrorBoundary";

const PolicyManifoldCanvas = lazy(() =>
  import("./PolicyManifoldCanvas").then((m) => ({ default: m.PolicyManifoldCanvas }))
);

const PolicyTerrainFallback: React.FC = () => (
  <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
    <rect width="480" height="340" fill="transparent" />
    <g stroke="#1E2430" strokeWidth="1">
      {[40, 100, 160, 220, 280].map((y) => (
        <line key={y} x1="20" y1={y} x2="460" y2={y} />
      ))}
      {[80, 160, 240, 320, 400].map((x) => (
        <line key={x} x1={x} y1="20" x2={x} y2="320" />
      ))}
    </g>
    <polygon points="240,42 425,150 240,260 55,150" fill="#0B0E14" stroke="#22D3EE" strokeOpacity="0.45" />
    <path d="M95,150 Q180,90 240,150 T385,150" fill="none" stroke="#22D3EE" strokeWidth="2.2" />
    <path d="M240,68 Q205,150 240,234" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
    <circle cx="240" cy="150" r="6" fill="#22D3EE" />
    <circle cx="170" cy="122" r="4" fill="#F59E0B" />
    <circle cx="315" cy="176" r="4" fill="#22D3EE" />
  </svg>
);

export const PolicyLabPrototype: React.FC = () => {
  const { shouldRender3D, reducedMotion, openResume } = usePortfolioSettings();
  const [activeProject, setActiveProject] = useState<ProjectItem>(PORTFOLIO_DATA.projects[0]);
  const [policyMode, setPolicyMode] = useState<"dqn" | "fixed">("dqn");
  const [emergencyMode, setEmergencyMode] = useState<boolean>(false);
  const [fastDossier, setFastDossier] = useState<boolean>(false);
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [cmdQuery, setCmdQuery] = useState<string>("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sections = [
    { id: "lab-manifold", label: "00 // Policy Manifold", hint: "Hero & Telemetry" },
    { id: "lab-benches", label: "01 // Engineering Benches", hint: "6 Featured Systems" },
    { id: "lab-internships", label: "02 // Internships", hint: "RAG Genesis · AskLumenAI · 1Stop" },
    { id: "lab-about", label: "03 // About & Research", hint: "MUJ 9.28 · ResearchGate" },
    { id: "lab-skills", label: "04 // Skills & Certs", hint: "Stack & Certifications" },
    { id: "lab-contact", label: "05 // Contact & CV", hint: "Email & Resume" },
  ];

  const filteredCmd = sections.filter(
    (s) =>
      s.label.toLowerCase().includes(cmdQuery.toLowerCase()) ||
      s.hint.toLowerCase().includes(cmdQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F3F4F6] pb-28">
      {/* Hairline Architectural Header */}
      <header className="sticky top-0 z-30 border-b border-[#1E2430] bg-[#07090D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
            <span className="font-mono text-xs font-semibold tracking-wider text-white">
              SOMAIYA // POLICY LAB
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            <a href="#lab-benches" className="hover:text-[#22D3EE]">01 Benches</a>
            <a href="#lab-internships" className="hover:text-[#22D3EE]">02 Internships</a>
            <a href="#lab-about" className="hover:text-[#22D3EE]">03 Research</a>
            <a href="#lab-skills" className="hover:text-[#22D3EE]">04 Skills</a>
            <a href="#lab-contact" className="hover:text-[#22D3EE]">05 Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFastDossier((v) => !v)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                fastDossier
                  ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                  : "border-[#1E2430] bg-[#0B0E14] text-slate-300 hover:border-slate-500"
              }`}
            >
              {fastDossier ? "FAST DOSSIER: ON" : "3D LAB: ON"}
            </button>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#0B0E14] px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-[#22D3EE]/60"
            >
              <Command className="h-3 w-3 text-[#22D3EE]" />
              <span>CMD+K</span>
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO: POLICY MANIFOLD */}
      <section
        id="lab-manifold"
        className="relative border-b border-[#1E2430] bg-[linear-gradient(to_right,#1E243022_1px,transparent_1px),linear-gradient(to_bottom,#1E243022_1px,transparent_1px)] bg-[size:48px_48px]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8 py-14 lg:grid-cols-12 lg:py-20">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded border border-[#1E2430] bg-[#0B0E14] px-2.5 py-1 font-mono text-[11px] text-[#F59E0B]">
              <Activity className="h-3.5 w-3.5" />
              PROTOTYPE 02 // STATE-ACTION MANIFOLD
            </div>

            <h1 className="mt-5 font-jakarta text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineering Intelligent Systems Under Real-World Signals.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              {PORTFOLIO_DATA.identity.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#lab-benches"
                className="rounded-md border border-[#22D3EE]/60 bg-[#22D3EE]/10 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#22D3EE] transition hover:bg-[#22D3EE] hover:text-[#07090D]"
              >
                [ Enter Policy Lab ]
              </a>
              <button
                type="button"
                onClick={openResume}
                className="inline-flex items-center gap-2 rounded-md border border-[#1E2430] bg-[#0B0E14] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-slate-200 transition hover:border-slate-500"
              >
                <Download className="h-3.5 w-3.5 text-[#F59E0B]" />
                Resume Dossier
              </button>
            </div>

            {/* Verified Telemetry Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#1E2430] pt-6 font-mono text-xs sm:grid-cols-4">
              <div>
                <div className="text-[10px] text-slate-500">DQN STATE</div>
                <div className="mt-0.5 text-[#22D3EE]">15D Vector</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500">REPLAY BUFFER</div>
                <div className="mt-0.5 text-[#F59E0B]">10,000 Steps</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500">AGENT ECOSYSTEM</div>
                <div className="mt-0.5 text-white">35+ Tools</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500">ACADEMICS</div>
                <div className="mt-0.5 text-white">9.28 CGPA</div>
              </div>
            </div>
          </motion.div>

          {/* Isometric 3D Terrain */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-[#1E2430] bg-[#0B0E14]">
              <div className="flex items-center justify-between border-b border-[#1E2430] px-4 py-2 font-mono text-[11px] text-slate-400">
                <span>MANIFOLD // LIVE SIGNAL CORRIDOR</span>
                <button
                  type="button"
                  onClick={() => setEmergencyMode((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] transition ${
                    emergencyMode
                      ? "bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/40"
                      : "bg-[#151B26] text-[#F59E0B] hover:bg-[#1E2636]"
                  }`}
                >
                  <AlertTriangle className="h-3 w-3" />
                  {emergencyMode ? "Emergency Priority: ON" : "Trigger Emergency Signal"}
                </button>
              </div>
              <div className="h-[300px] sm:h-[360px]">
                {shouldRender3D && !fastDossier ? (
                  <WebGLErrorBoundary fallback={<PolicyTerrainFallback />}>
                    <Suspense fallback={<PolicyTerrainFallback />}>
                      <PolicyManifoldCanvas emergencyMode={emergencyMode} />
                    </Suspense>
                  </WebGLErrorBoundary>
                ) : (
                  <PolicyTerrainFallback />
                )}
              </div>
              <div className="flex items-center justify-between border-t border-[#1E2430] px-4 py-2 font-mono text-[10px] text-slate-500">
                <span>CYAN: OPTIMAL POLICY · AMBER: EXPLORATION / QUEUE</span>
                <span>MOVE CURSOR TO PERTURB STATE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ENGINEERING BENCHES */}
      <section id="lab-benches" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-[#1E2430]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
              01 // Modular Engineering Benches
            </p>
            <h2 className="mt-1 font-jakarta text-3xl font-bold text-white">Featured AI &amp; ML Systems</h2>
          </div>
          <p className="font-mono text-xs text-slate-400">
            Select any module below to inspect architecture &amp; verified parameters
          </p>
        </div>

        {/* Bench Selector Tabs */}
        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.projects.map((p) => {
            const active = p.id === activeProject.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveProject(p)}
                className={`rounded-lg border p-3.5 text-left transition ${
                  active
                    ? "border-[#22D3EE] bg-[#0D1622]"
                    : "border-[#1E2430] bg-[#0B0E14] hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className={active ? "text-[#22D3EE]" : "text-slate-500"}>
                    {p.code} // {p.category.toUpperCase()}
                  </span>
                  <span className="text-[#F59E0B]">{p.origin}</span>
                </div>
                <div className="mt-1 font-jakarta text-sm font-semibold text-white">{p.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Bench Split Workspace */}
        <div className="mt-6 grid gap-6 rounded-xl border border-[#1E2430] bg-[#0B0E14] p-6 lg:grid-cols-12">
          {/* Interactive Bench Left Panel */}
          <div className="flex flex-col justify-between rounded-lg border border-[#1E2430] bg-[#07090D] p-5 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#22D3EE]">BENCH TELEMETRY // {activeProject.code}</span>
                <span className="text-slate-500">{activeProject.category}</span>
              </div>

              {activeProject.id === "rl-traffic" ? (
                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#1E2430] bg-[#0B0E14] p-3">
                    <span className="font-mono text-xs text-slate-300">Controller Mode</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPolicyMode("dqn")}
                        className={`rounded px-2.5 py-1 font-mono text-[11px] ${
                          policyMode === "dqn"
                            ? "bg-[#22D3EE] text-[#07090D] font-bold"
                            : "bg-[#151B26] text-slate-400"
                        }`}
                      >
                        DQN Agent
                      </button>
                      <button
                        type="button"
                        onClick={() => setPolicyMode("fixed")}
                        className={`rounded px-2.5 py-1 font-mono text-[11px] ${
                          policyMode === "fixed"
                            ? "bg-[#F59E0B] text-[#07090D] font-bold"
                            : "bg-[#151B26] text-slate-400"
                        }`}
                      >
                        Fixed-Time Baseline
                      </button>
                    </div>
                  </div>
                  <div className="rounded-md border border-[#1E2430] p-4 font-mono text-xs">
                    <div className="text-slate-400">
                      Active Controller:{" "}
                      <span className={policyMode === "dqn" ? "text-[#22D3EE]" : "text-[#F59E0B]"}>
                        {policyMode === "dqn"
                          ? "Adaptive DQN (2×64 Hidden Layers, Epsilon-Greedy)"
                          : "Static Fixed-Time Signal Cycle Baseline"}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                      {policyMode === "dqn"
                        ? "Evaluates 15-dimensional state vector (lane queues, wait times, density, emergency vehicle awareness) sampled from a 10,000-transition replay buffer with target network synchronization."
                        : "Cycles green/red phases on a rigid timer without observing queue length, vehicle waiting time, or emergency vehicle awareness—used directly for benchmarking DQN policy gains."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2.5">
                  <div className="font-mono text-[11px] uppercase text-slate-400">
                    Verified Pipeline Flow
                  </div>
                  {activeProject.architectureSteps.map((step, idx) => (
                    <div
                      key={step}
                      className="flex items-start gap-3 rounded-md border border-[#1E2430] bg-[#0B0E14] p-3 text-xs text-slate-200"
                    >
                      <span className="font-mono text-[#22D3EE]">0{idx + 1}</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#1E2430] pt-4">
              {activeProject.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded border border-[#1E2430] bg-[#0B0E14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Swiss Engineering Spec Right Panel */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="font-mono text-xs uppercase text-[#F59E0B]">{activeProject.origin}</div>
              <h3 className="mt-1 font-jakarta text-2xl font-bold text-white">{activeProject.title}</h3>
              <p className="mt-1 font-mono text-xs text-slate-400">{activeProject.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{activeProject.summary}</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {activeProject.verifiedSpecs.map((spec) => (
                  <div key={spec.label} className="rounded-lg border border-[#1E2430] bg-[#07090D] p-3">
                    <div className="font-mono text-[10px] uppercase text-slate-500">{spec.label}</div>
                    <div className="mt-1 font-mono text-xs font-semibold text-white">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {activeProject.links && (
              <div className="mt-6 border-t border-[#1E2430] pt-4">
                {activeProject.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE] hover:underline"
                  >
                    Inspect {lnk.label} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. INTERNSHIPS */}
      <section id="lab-internships" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-[#1E2430]">
        <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">02 // Industry Log</p>
        <h2 className="mt-1 font-jakarta text-3xl font-bold text-white">Internships &amp; Applied Systems</h2>
        <div className="mt-8 space-y-4">
          {PORTFOLIO_DATA.internships.map((job) => (
            <div key={job.id} className="rounded-xl border border-[#1E2430] bg-[#0B0E14] p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1E2430] pb-3">
                <div>
                  <h3 className="font-jakarta text-xl font-bold text-white">{job.company}</h3>
                  <p className="font-mono text-xs text-[#22D3EE]">{job.role}</p>
                </div>
                <span className="font-mono text-xs text-[#F59E0B]">
                  {job.mode} · {job.period}
                </span>
              </div>
              <ul className="mt-4 grid gap-2.5 text-sm text-slate-300 md:grid-cols-2">
                {job.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 rounded-lg border border-[#1E2430] bg-[#07090D] p-3 text-xs leading-relaxed">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ABOUT & RESEARCH */}
      <section id="lab-about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-[#1E2430]">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">03 // Academic Dossier</p>
            <h2 className="font-jakarta text-3xl font-bold text-white">About &amp; Publication</h2>
            {PORTFOLIO_DATA.education.map((edu) => (
              <div key={edu.institution} className="rounded-xl border border-[#1E2430] bg-[#0B0E14] p-4">
                <div className="flex items-center justify-between font-mono text-xs text-[#F59E0B]">
                  <span>{edu.period}</span>
                  <span>{edu.metric}</span>
                </div>
                <div className="mt-1 font-jakarta text-base font-bold text-white">{edu.institution}</div>
                <div className="text-xs text-slate-400">
                  {edu.degree} · {edu.location}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_DATA.achievements.map((a) => (
                <span
                  key={a.title}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3 py-1.5 font-mono text-xs text-[#F59E0B]"
                >
                  <Award className="h-3.5 w-3.5" /> {a.title}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-[#22D3EE]/40 bg-[#09131C] p-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#22D3EE]">
                <BookOpen className="h-4 w-4" /> PUBLICATION // {PORTFOLIO_DATA.publication.venue}
              </div>
              <h3 className="mt-2 font-jakarta text-xl font-bold text-white">
                {PORTFOLIO_DATA.publication.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{PORTFOLIO_DATA.publication.description}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {PORTFOLIO_DATA.researchInterests.map((ri) => (
                <div key={ri.title} className="rounded-xl border border-[#1E2430] bg-[#0B0E14] p-4">
                  <h4 className="font-jakarta text-sm font-bold text-white">{ri.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{ri.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SKILLS & CERTIFICATIONS */}
      <section id="lab-skills" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-[#1E2430]">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
          <Sliders className="h-3.5 w-3.5" /> 04 // Technical Matrix
        </div>
        <h2 className="mt-1 font-jakarta text-3xl font-bold text-white">Skills &amp; Certifications</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {PORTFOLIO_DATA.skillGroups.map((g) => (
            <div key={g.id} className="rounded-xl border border-[#1E2430] bg-[#0B0E14] p-5">
              <h3 className="font-mono text-xs uppercase text-[#F59E0B]">{g.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <span key={item} className="rounded border border-[#1E2430] bg-[#07090D] px-2.5 py-1 text-xs text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {PORTFOLIO_DATA.certifications.map((cert) => (
            <span
              key={cert}
              className="rounded-md border border-[#1E2430] bg-[#0B0E14] px-3 py-1 font-mono text-xs text-slate-300"
            >
              {cert}
            </span>
          ))}
        </div>
      </section>

      {/* 6. CONTACT & RESUME */}
      <footer id="lab-contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#1E2430] bg-[#0B0E14] p-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase text-[#22D3EE]">05 // Contact &amp; Dossier</p>
            <h2 className="mt-1 font-jakarta text-2xl font-bold text-white">
              Ready for AI/ML &amp; Generative AI Engineering Roles
            </h2>
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-slate-300">
              <a href={`mailto:${PORTFOLIO_DATA.identity.email}`} className="inline-flex items-center gap-1.5 hover:text-[#22D3EE]">
                <Mail className="h-3.5 w-3.5 text-[#22D3EE]" /> {PORTFOLIO_DATA.identity.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#F59E0B]" /> {PORTFOLIO_DATA.identity.phone}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={PORTFOLIO_DATA.identity.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-[#1E2430] px-4 py-2 font-mono text-xs text-slate-200 hover:border-[#22D3EE]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.identity.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-[#1E2430] px-4 py-2 font-mono text-xs text-slate-200 hover:border-[#22D3EE]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={openResume}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#22D3EE] px-4 py-2 font-mono text-xs font-bold text-[#07090D] hover:bg-cyan-300"
            >
              <Download className="h-3.5 w-3.5" /> Resume PDF / MD
            </button>
          </div>
        </div>
      </footer>

      {/* CMD+K Command Palette */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-24 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Policy Lab Command Palette"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-xl border border-[#1E2430] bg-[#0B0E14] shadow-2xl">
            <div className="flex items-center gap-2 border-b border-[#1E2430] px-4 py-3">
              <Search className="h-4 w-4 text-[#22D3EE]" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to lab section..."
                className="w-full bg-transparent font-mono text-xs text-white outline-none placeholder:text-slate-500"
              />
              <button type="button" onClick={() => setCmdOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="divide-y divide-[#1E2430]">
              {filteredCmd.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setCmdOpen(false)}
                  className="flex items-center justify-between px-4 py-3 font-mono text-xs text-slate-200 hover:bg-[#131924]"
                >
                  <span>{sec.label}</span>
                  <span className="text-[11px] text-slate-500">{sec.hint}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
