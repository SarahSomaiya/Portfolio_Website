import React, { Suspense, lazy, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, BookOpen, Download, ExternalLink, Mail, MapPin, Phone, Terminal } from "lucide-react";
import { PORTFOLIO_DATA, ProjectItem } from "../../data/portfolioData";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { WebGLErrorBoundary } from "../../components/WebGLErrorBoundary";

const PortalCanvas = lazy(() =>
  import("./PortalCanvas").then((m) => ({ default: m.PortalCanvas }))
);

const PortalFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden" aria-hidden="true">
    <div className="h-64 w-64 rounded-full border-2 border-[#00E5FF]/60 shadow-[0_0_90px_rgba(0,229,255,0.28)] sm:h-80 sm:w-80 flex items-center justify-center">
      <div className="h-48 w-48 rounded-full border border-dashed border-blue-400/60 flex items-center justify-center sm:h-60 sm:w-60">
        <div className="h-32 w-32 rounded-full border border-cyan-200/40 bg-gradient-to-br from-[#00E5FF]/20 to-blue-600/10 sm:h-40 sm:w-40" />
      </div>
    </div>
  </div>
);

const CHAMBERS = [
  { id: "all", label: "Chamber 00 · All Systems" },
  { id: "RL & Control", label: "Chamber 01 · RL & Control" },
  { id: "GenAI & RAG", label: "Chamber 02 · Multi-Agent RAG" },
  { id: "Forensics & CV", label: "Chamber 03 · Forensics & CV" },
  { id: "Deep Learning", label: "Chamber 04 · Vision & NLP" },
] as const;

export const PortalPrototype: React.FC = () => {
  const { shouldRender3D, reducedMotion, openResume } = usePortfolioSettings();
  const [activeChamber, setActiveChamber] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem>(PORTFOLIO_DATA.projects[0]);

  const filteredProjects =
    activeChamber === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeChamber);

  const handleChamberChange = (chamberId: string) => {
    setActiveChamber(chamberId);
    const match =
      chamberId === "all"
        ? PORTFOLIO_DATA.projects[0]
        : PORTFOLIO_DATA.projects.find((p) => p.category === chamberId);
    if (match) setSelectedProject(match);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F8FAFC] pb-28">
      {/* Top Architectural Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050507]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />
            <span className="font-syne text-sm font-bold tracking-wider uppercase">
              {PORTFOLIO_DATA.identity.shortName}
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-slate-400">
            <a href="#portal-about" className="hover:text-[#00E5FF] transition">About</a>
            <a href="#portal-chambers" className="hover:text-[#00E5FF] transition">Chambers</a>
            <a href="#portal-experience" className="hover:text-[#00E5FF] transition">Experience</a>
            <a href="#portal-research" className="hover:text-[#00E5FF] transition">Research</a>
            <a href="#portal-skills" className="hover:text-[#00E5FF] transition">Skills</a>
            <a href="#portal-contact" className="hover:text-[#00E5FF] transition">Contact</a>
          </nav>
          <button
            type="button"
            onClick={openResume}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3.5 py-1.5 font-mono text-xs text-[#00E5FF] transition hover:bg-[#00E5FF] hover:text-[#050507]"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </button>
        </div>
      </header>

      {/* 1. HERO & PORTAL GATEWAY */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(0,229,255,0.12),transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:px-8 py-16 lg:grid-cols-12 lg:py-24">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 lg:col-span-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#00E5FF]">
              Prototype 01 // Digital Portal
            </p>
            <h1 className="mt-4 font-syne text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl">
              ENTER THE INTELLIGENT{" "}
              <span className="bg-gradient-to-r from-[#00E5FF] to-[#3B82F6] bg-clip-text text-transparent">
                ARCHITECTURE
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PORTFOLIO_DATA.identity.tagline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#portal-chambers"
                className="inline-flex items-center gap-2 rounded-full bg-[#00E5FF] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#050507] shadow-[0_0_30px_rgba(0,229,255,0.35)] transition hover:bg-cyan-300"
              >
                Enter Project Chambers
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={openResume}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-mono text-xs uppercase tracking-wider text-white transition hover:border-[#00E5FF]/60"
              >
                View Resume Dossier
              </button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 font-mono">
              <div>
                <div className="text-xl font-bold text-white">9.28</div>
                <div className="text-[11px] uppercase text-slate-400">B.Tech CGPA</div>
              </div>
              <div>
                <div className="text-xl font-bold text-[#00E5FF]">35+</div>
                <div className="text-[11px] uppercase text-slate-400">Agent Tools</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white">3</div>
                <div className="text-[11px] uppercase text-slate-400">AI Internships</div>
              </div>
            </div>
          </motion.div>

          <div className="relative h-[320px] sm:h-[420px] lg:col-span-6">
            {shouldRender3D ? (
              <WebGLErrorBoundary fallback={<PortalFallback />}>
                <Suspense fallback={<PortalFallback />}>
                  <PortalCanvas />
                </Suspense>
              </WebGLErrorBoundary>
            ) : (
              <PortalFallback />
            )}
          </div>
        </div>
      </section>

      {/* 2. ABOUT */}
      <section id="portal-about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">01 // Identity &amp; Academics</p>
            <h2 className="mt-2 font-syne text-3xl font-bold text-white">
              Engineering Depth Meets Creative Intelligence
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Pursuing B.Tech in Computer Science and Engineering at Manipal University Jaipur (CGPA 9.28),
              with roots in Doha, Qatar (DPS Modern Indian School). Recognized on the Dean’s List and
              awarded the Scholar Badge for sustained academic excellence.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PORTFOLIO_DATA.education.map((edu) => (
              <div key={edu.institution} className="rounded-2xl border border-white/10 bg-[#0B0E17] p-5">
                <div className="font-mono text-[11px] uppercase text-[#00E5FF]">{edu.period}</div>
                <h3 className="mt-1 font-syne text-lg font-bold text-white">{edu.institution}</h3>
                <p className="mt-1 text-sm text-slate-300">{edu.degree}</p>
                <p className="mt-3 font-mono text-xs text-blue-300">{edu.metric}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3 w-3" /> {edu.location}
                </p>
              </div>
            ))}
            <div className="sm:col-span-2 flex flex-wrap gap-3">
              {PORTFOLIO_DATA.achievements.map((ach) => (
                <div
                  key={ach.title}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#00E5FF]/25 bg-[#00E5FF]/5 px-4 py-2.5 text-xs text-cyan-100"
                >
                  <Award className="h-4 w-4 text-[#00E5FF]" />
                  <span>
                    <strong>{ach.title}</strong> — {ach.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS VIA SPATIAL CHAMBERS */}
      <section id="portal-chambers" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">02 // Dimensional Chambers</p>
            <h2 className="mt-2 font-syne text-3xl font-bold text-white">Featured Engineering Systems</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CHAMBERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleChamberChange(ch.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                  activeChamber === ch.id
                    ? "bg-[#00E5FF] text-[#050507] font-semibold"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:border-[#00E5FF]/50"
                }`}
              >
                {ch.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Chamber index list */}
          <div className="space-y-3 lg:col-span-5">
            {filteredProjects.map((proj) => {
              const active = selectedProject.id === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#00E5FF] bg-[#0B1624] shadow-[0_0_25px_rgba(0,229,255,0.12)]"
                      : "border-white/10 bg-[#0A0C12] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase">
                    <span className="text-[#00E5FF]">
                      {proj.code} // {proj.category}
                    </span>
                    <span className="text-slate-500">{proj.origin}</span>
                  </div>
                  <div className="mt-1.5 font-syne text-lg font-bold text-white">{proj.title}</div>
                  <div className="mt-1 text-xs text-slate-400">{proj.subtitle}</div>
                </button>
              );
            })}
          </div>

          {/* Spatial Transition Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={selectedProject.id}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.35 }}
                className="relative h-full overflow-hidden rounded-3xl border border-[#00E5FF]/30 bg-gradient-to-br from-[#0B111E] via-[#07090F] to-[#050507] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[11px] text-[#00E5FF]">
                    ACTIVE CHAMBER · {selectedProject.code}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{selectedProject.origin}</span>
                </div>

                <h3 className="mt-4 font-syne text-2xl font-bold text-white sm:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{selectedProject.summary}</p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {selectedProject.verifiedSpecs.map((spec) => (
                    <div key={spec.label} className="rounded-xl border border-white/10 bg-black/40 p-3">
                      <div className="font-mono text-[10px] uppercase text-slate-400">{spec.label}</div>
                      <div className="mt-1 font-mono text-xs font-semibold text-[#00E5FF]">{spec.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    System Architecture
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {selectedProject.architectureSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5FF]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {selectedProject.links?.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#00E5FF] hover:underline"
                    >
                      {lnk.label} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. INTERNSHIPS & EXPERIENCE */}
      <section id="portal-experience" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">03 // Industry Experience</p>
        <h2 className="mt-2 font-syne text-3xl font-bold text-white">Engineering Internships</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {PORTFOLIO_DATA.internships.map((job) => (
            <div key={job.id} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0C12] p-6">
              <div>
                <div className="font-mono text-xs text-[#00E5FF]">{job.period} · {job.mode}</div>
                <h3 className="mt-2 font-syne text-xl font-bold text-white">{job.company}</h3>
                <p className="text-sm font-medium text-blue-300">{job.role}</p>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00E5FF]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {job.stack.map((s) => (
                  <span key={s} className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RESEARCH & TECHNICAL INTERESTS */}
      <section id="portal-research" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#00E5FF]/30 bg-[#08121E] p-7 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#00E5FF]">
              <BookOpen className="h-4 w-4" /> Published Research · {PORTFOLIO_DATA.publication.venue}
            </div>
            <h2 className="mt-3 font-syne text-2xl font-bold text-white">
              {PORTFOLIO_DATA.publication.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {PORTFOLIO_DATA.publication.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {PORTFOLIO_DATA.publication.topics.map((t) => (
                <span key={t} className="rounded-full border border-[#00E5FF]/30 px-3 py-1 font-mono text-[11px] text-cyan-200">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PORTFOLIO_DATA.researchInterests.map((ri) => (
              <div key={ri.title} className="rounded-2xl border border-white/10 bg-[#0A0C12] p-5">
                <h3 className="font-syne text-base font-bold text-white">{ri.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{ri.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SKILLS & CERTIFICATIONS */}
      <section id="portal-skills" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">05 // Capability Matrix</p>
        <h2 className="mt-2 font-syne text-3xl font-bold text-white">Skills &amp; Certifications</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.skillGroups.map((grp) => (
            <div key={grp.id} className="rounded-2xl border border-white/10 bg-[#0A0C12] p-5">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
                <Terminal className="h-3.5 w-3.5" /> {grp.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {grp.items.map((item) => (
                  <span key={item} className="rounded bg-white/5 px-2 py-1 text-xs text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {PORTFOLIO_DATA.certifications.map((cert) => (
            <span
              key={cert}
              className="rounded-full border border-white/10 bg-[#0B0E17] px-3.5 py-1.5 font-mono text-xs text-slate-300"
            >
              {cert}
            </span>
          ))}
        </div>
      </section>

      {/* 7. CONTACT & RESUME */}
      <footer id="portal-contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-[#00E5FF]/30 bg-gradient-to-r from-[#091422] to-[#07090F] p-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">06 // Open Portal</p>
            <h2 className="mt-2 font-syne text-3xl font-bold text-white">Connect With Sarah</h2>
            <div className="mt-4 flex flex-wrap gap-5 font-mono text-xs text-slate-300">
              <a href={`mailto:${PORTFOLIO_DATA.identity.email}`} className="inline-flex items-center gap-1.5 hover:text-[#00E5FF]">
                <Mail className="h-4 w-4 text-[#00E5FF]" /> {PORTFOLIO_DATA.identity.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-4 w-4 text-[#00E5FF]" /> {PORTFOLIO_DATA.identity.phone}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={PORTFOLIO_DATA.identity.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-4 py-2.5 font-mono text-xs text-white hover:border-[#00E5FF]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.identity.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-4 py-2.5 font-mono text-xs text-white hover:border-[#00E5FF]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={openResume}
              className="inline-flex items-center gap-2 rounded-full bg-[#00E5FF] px-5 py-2.5 font-mono text-xs font-bold text-[#050507] hover:bg-cyan-300"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
