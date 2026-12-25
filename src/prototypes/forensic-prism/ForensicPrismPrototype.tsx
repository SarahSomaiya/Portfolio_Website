import React, { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Download, ExternalLink, Mail, MoveHorizontal, Phone, ScanSearch } from "lucide-react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { WebGLErrorBoundary } from "../../components/WebGLErrorBoundary";

const PrismCanvas = lazy(() =>
  import("./PrismCanvas").then((m) => ({ default: m.PrismCanvas }))
);

const PrismFallback: React.FC = () => (
  <svg viewBox="0 0 500 280" className="h-full w-full" aria-hidden="true">
    <path d="M20 130 Q100 100 185 135" fill="none" stroke="#FB7185" strokeWidth="1.6" strokeOpacity="0.8" />
    <path d="M20 152 Q110 175 190 144" fill="none" stroke="#FB7185" strokeWidth="1" strokeOpacity="0.45" />
    <polygon
      points="250,48 316,184 184,184"
      fill="#E5E7EB"
      fillOpacity="0.06"
      stroke="#E5E7EB"
      strokeOpacity="0.7"
      strokeWidth="1.4"
    />
    <line x1="285" y1="122" x2="480" y2="85" stroke="#34D399" strokeWidth="1.8" />
    <line x1="292" y1="138" x2="480" y2="138" stroke="#E5E7EB" strokeWidth="1.2" strokeOpacity="0.7" />
    <line x1="298" y1="154" x2="480" y2="190" stroke="#FB7185" strokeWidth="1.4" />
  </svg>
);

type LensMode = "ela" | "truthteller" | "ocr";

const LENS_CONFIG: Record<
  LensMode,
  {
    tab: string;
    title: string;
    stack: string;
    leftHeading: string;
    leftBody: string;
    leftMeta: string;
    rightHeading: string;
    rightBody: string;
    rightMeta: string;
  }
> = {
  ela: {
    tab: "01 // CV ELA Forgery",
    title: "CV-Based Document Forgery Detection",
    stack: "FastAPI · OpenCV · TensorFlow · ELA Detection · Canny Edges · Next.js",
    leftHeading: "RAW DOCUMENT INPUT",
    leftBody:
      "Uploaded scanned certificate or identity PDF appears visually consistent to the naked eye across text blocks and seal stamps.",
    leftMeta: "Visual RGB Layer · Uninspected",
    rightHeading: "FORENSIC ELA + CANNY OVERLAY",
    rightBody:
      "Error Level Analysis (ELA) surfaces compression anomalies, copy-move detection flags duplicated regions, and Canny Edge + texture filters isolate tampering boundaries.",
    rightMeta: "Forensic Residual Layer · FastAPI REST",
  },
  truthteller: {
    tab: "02 // TruthTeller HC3",
    title: "AI Content Detection System (TruthTeller)",
    stack: "React · Flask CORS · Hugging Face API · Scikit-learn · TF-IDF · Logistic Regression",
    leftHeading: "UNLABELED TEXT SUBMISSION",
    leftBody:
      "Multi-format document ingestion accepts plain text or uploaded files without metadata indicating whether prose was authored by a human or an LLM.",
    leftMeta: "Multi-Format Input · HC3 Pipeline",
    rightHeading: "CALIBRATED CONFIDENCE OUTPUT",
    rightBody:
      "TF-IDF feature extraction and Logistic Regression trained on real-world HC3 datasets classify AI-generated vs. human text and return calibrated confidence scores.",
    rightMeta: "Classification Score · SarahSom/truthteller-api",
  },
  ocr: {
    tab: "03 // 3-Stage OCR Grader",
    title: "AI Answer-Sheet Grading (RAG Genesis Global)",
    stack: "OCR · 3-Stage LLM Evaluation Pipeline · Gemini · Structured Grading",
    leftHeading: "HANDWRITTEN STUDENT SCRIPT",
    leftBody:
      "Raw scanned handwritten answer sheets contain varied penmanship, crossed-out lines, and unstructured paragraph layout.",
    leftMeta: "Image Capture · Unstructured Handwriting",
    rightHeading: "3-STAGE LLM EVALUATION OUTPUT",
    rightBody:
      "OCR extracts handwritten answers and routes them through a structured 3-stage LLM evaluation pipeline to verify rubric criteria and produce consistent grades.",
    rightMeta: "Structured Rubric Evaluation · RAG Genesis Global",
  },
};

export const ForensicPrismPrototype: React.FC = () => {
  const { shouldRender3D, reducedMotion, openResume } = usePortfolioSettings();
  const [lensMode, setLensMode] = useState<LensMode>("ela");
  const [splitPct, setSplitPct] = useState<number>(52);
  const activeLens = LENS_CONFIG[lensMode];

  return (
    <div className="min-h-screen bg-[#060709] text-[#E5E7EB] pb-28">
      {/* Editorial Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060709]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-white">
            {PORTFOLIO_DATA.identity.name}
          </span>
          <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-widest text-slate-400">
            <a href="#fp-lens" className="hover:text-[#34D399]">Split-Lens</a>
            <a href="#fp-systems" className="hover:text-[#34D399]">Systems</a>
            <a href="#fp-experience" className="hover:text-[#34D399]">Experience</a>
            <a href="#fp-about" className="hover:text-[#34D399]">About</a>
            <a href="#fp-contact" className="hover:text-[#34D399]">Contact</a>
          </nav>
          <button
            type="button"
            onClick={openResume}
            className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white hover:border-[#34D399] hover:text-[#34D399] transition"
          >
            <Download className="h-3.5 w-3.5" /> Dossier
          </button>
        </div>
      </header>

      {/* 1. EDITORIAL HERO + OPTICAL PRISM */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            <span>Prototype 04 // Forensic Prism</span>
            <span className="text-[#34D399]">Verifiable AI · Forensics · Multi-Agent RAG</span>
          </div>

          <div className="mt-8 h-[240px] sm:h-[300px] border border-white/10 bg-[#0A0C10]">
            {shouldRender3D ? (
              <WebGLErrorBoundary fallback={<PrismFallback />}>
                <Suspense fallback={<PrismFallback />}>
                  <PrismCanvas />
                </Suspense>
              </WebGLErrorBoundary>
            ) : (
              <PrismFallback />
            )}
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-10 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-7">
              <h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-white sm:text-7xl">
                Signal <span className="italic text-[#34D399]">&amp;</span> Evidence
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm leading-relaxed text-slate-300">
                {PORTFOLIO_DATA.identity.tagline}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#fp-lens"
                  className="border border-[#34D399] bg-[#34D399]/10 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#34D399] hover:bg-[#34D399] hover:text-[#060709] transition"
                >
                  Inspect Split-Lens →
                </a>
                <button
                  type="button"
                  onClick={openResume}
                  className="border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white hover:border-white transition"
                >
                  Resume
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INTERACTIVE SPLIT-SCREEN FORENSIC COMPARISON */}
      <section id="fp-lens" className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#34D399]">
                01 // Biphasic Split-Lens Comparison
              </p>
              <h2 className="mt-2 font-serif text-4xl text-white">Inspecting Hidden Signal Layers</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(LENS_CONFIG) as LensMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLensMode(mode)}
                  className={`border px-3 py-1.5 font-mono text-[11px] uppercase transition ${
                    lensMode === mode
                      ? "border-[#34D399] bg-[#34D399]/15 text-[#34D399]"
                      : "border-white/15 text-slate-400 hover:text-white"
                  }`}
                >
                  {LENS_CONFIG[mode].tab}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Split-Comparison Frame */}
          <div className="mt-8 border border-white/15 bg-[#0A0C10]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3 font-mono text-xs">
              <span className="text-white font-semibold">{activeLens.title}</span>
              <span className="text-slate-400">{activeLens.stack}</span>
            </div>

            <div className="relative h-[300px] sm:h-[320px] overflow-hidden select-none">
              {/* Right Layer (Forensic / Analyzed) */}
              <div className="absolute inset-0 flex flex-col justify-between bg-[#081210] p-6 sm:p-10">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#34D399]">
                  <span>{activeLens.rightHeading}</span>
                  <span>{activeLens.rightMeta}</span>
                </div>
                <div className="my-auto max-w-2xl border-l-2 border-[#34D399] pl-5">
                  <div className="font-mono text-xs uppercase text-[#34D399]">Extracted Signal</div>
                  <p className="mt-2 text-base sm:text-lg leading-relaxed text-white">{activeLens.rightBody}</p>
                </div>
                <div className="flex gap-3 font-mono text-[11px] text-[#34D399]/80">
                  <span>[ VERIFIED PIPELINE ]</span>
                  <span>[ RESIDUAL LAYER ACTIVE ]</span>
                </div>
              </div>

              {/* Left Layer (Raw Artifact) clipped by slider */}
              <div
                className="absolute inset-0 flex flex-col justify-between bg-[#0D0E12] p-6 sm:p-10"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#FB7185]">
                  <span>{activeLens.leftHeading}</span>
                  <span>{activeLens.leftMeta}</span>
                </div>
                <div className="my-auto max-w-2xl border-l-2 border-[#FB7185] pl-5">
                  <div className="font-mono text-xs uppercase text-[#FB7185]">Unprocessed Input</div>
                  <p className="mt-2 text-base sm:text-lg leading-relaxed text-slate-300">{activeLens.leftBody}</p>
                </div>
                <div className="flex gap-3 font-mono text-[11px] text-[#FB7185]/80">
                  <span>[ RAW ARTIFACT ]</span>
                  <span>[ DRAG DIVIDER TO INSPECT → ]</span>
                </div>
              </div>

              {/* Divider Line */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#34D399] shadow-[0_0_16px_#34D399]"
                style={{ left: `${splitPct}%` }}
              >
                <div className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#34D399] bg-[#060709] text-[#34D399]">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Accessible Slider Control */}
            <div className="flex items-center gap-4 border-t border-white/10 bg-[#060709] px-5 py-3">
              <ScanSearch className="h-4 w-4 text-[#34D399]" />
              <label htmlFor="split-lens-range" className="font-mono text-[11px] uppercase text-slate-400">
                Lens Position ({splitPct}%)
              </label>
              <input
                id="split-lens-range"
                type="range"
                min={10}
                max={90}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                className="flex-1 accent-[#34D399]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL 6 FEATURED ENGINEERING SYSTEMS (EDITORIAL INDEX) */}
      <section id="fp-systems" className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#34D399]">
            02 // Complete Engineering Catalogue
          </p>
          <h2 className="mt-2 font-serif text-4xl text-white">Selected Systems &amp; Architectures</h2>

          <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
            {PORTFOLIO_DATA.projects.map((p) => (
              <article key={p.id} className="grid gap-6 py-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="font-mono text-xs text-[#34D399]">
                    {p.code} · {p.category}
                  </div>
                  <h3 className="mt-1 font-serif text-2xl text-white">{p.title}</h3>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">{p.origin}</div>
                </div>
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm leading-relaxed text-slate-300">{p.summary}</p>
                  <ul className="space-y-1 text-xs text-slate-400">
                    {p.architectureSteps.slice(0, 2).map((s) => (
                      <li key={s}>— {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end gap-3">
                  <div className="flex flex-wrap lg:justify-end gap-1.5">
                    {p.techStack.map((t) => (
                      <span key={t} className="border border-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.links?.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#34D399] hover:underline"
                    >
                      {l.label} <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERNSHIPS */}
      <section id="fp-experience" className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#34D399]">
            03 // Industry Experience
          </p>
          <h2 className="mt-2 font-serif text-4xl text-white">Internships</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PORTFOLIO_DATA.internships.map((job) => (
              <div key={job.id} className="border border-white/10 bg-[#0A0C10] p-6">
                <div className="font-mono text-[11px] text-[#FB7185]">{job.period}</div>
                <h3 className="mt-2 font-serif text-2xl text-white">{job.company}</h3>
                <p className="font-mono text-xs text-[#34D399]">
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
        </div>
      </section>

      {/* 5. ABOUT, RESEARCH, SKILLS & CERTIFICATIONS */}
      <section id="fp-about" className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#34D399]">04 // Profile &amp; Research</p>
              <h2 className="font-serif text-4xl text-white">Academic Foundation</h2>
              {PORTFOLIO_DATA.education.map((edu) => (
                <div key={edu.institution} className="border-t border-white/10 pt-3">
                  <div className="font-mono text-xs text-[#34D399]">{edu.metric}</div>
                  <div className="font-medium text-white">{edu.institution}</div>
                  <div className="text-xs text-slate-400">
                    {edu.degree} · {edu.period}
                  </div>
                </div>
              ))}
              <div className="pt-2 space-y-1.5">
                {PORTFOLIO_DATA.achievements.map((a) => (
                  <div key={a.title} className="inline-flex items-center gap-2 text-xs text-slate-200 mr-4">
                    <Award className="h-3.5 w-3.5 text-[#34D399]" /> {a.title}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="border border-white/15 bg-[#0A0C10] p-6">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#34D399]">
                  <BookOpen className="h-4 w-4" /> ResearchGate Publication
                </div>
                <h3 className="mt-2 font-serif text-2xl text-white">{PORTFOLIO_DATA.publication.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{PORTFOLIO_DATA.publication.description}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {PORTFOLIO_DATA.researchInterests.map((ri) => (
                  <div key={ri.title} className="border border-white/10 p-4">
                    <h4 className="font-mono text-xs font-semibold text-white">{ri.title}</h4>
                    <p className="mt-1.5 text-xs text-slate-400">{ri.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-10">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#34D399]">
              05 // Skills &amp; Certifications
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PORTFOLIO_DATA.skillGroups.map((grp) => (
                <div key={grp.id} className="border border-white/10 bg-[#0A0C10] p-4">
                  <div className="font-mono text-[11px] uppercase text-white">{grp.title}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{grp.items.join(" · ")}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-xs text-slate-400">
              <span className="text-[#34D399]">CERTIFICATIONS:</span> {PORTFOLIO_DATA.certifications.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* 6. CONTACT & RESUME */}
      <footer id="fp-contact" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col justify-between gap-6 border border-white/15 bg-[#0A0C10] p-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase text-[#34D399]">06 // Direct Disclosure</p>
            <h2 className="mt-1 font-serif text-3xl text-white">Contact Sarah K Somaiya</h2>
            <div className="mt-3 flex flex-wrap gap-5 font-mono text-xs text-slate-300">
              <a href={`mailto:${PORTFOLIO_DATA.identity.email}`} className="inline-flex items-center gap-1.5 hover:text-[#34D399]">
                <Mail className="h-3.5 w-3.5 text-[#34D399]" /> {PORTFOLIO_DATA.identity.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#FB7185]" /> {PORTFOLIO_DATA.identity.phone}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={PORTFOLIO_DATA.identity.github} target="_blank" rel="noreferrer" className="border border-white/20 px-4 py-2 font-mono text-xs hover:border-[#34D399]">
              GitHub
            </a>
            <a href={PORTFOLIO_DATA.identity.linkedin} target="_blank" rel="noreferrer" className="border border-white/20 px-4 py-2 font-mono text-xs hover:border-[#34D399]">
              LinkedIn
            </a>
            <button
              type="button"
              onClick={openResume}
              className="inline-flex items-center gap-1.5 bg-[#34D399] px-5 py-2 font-mono text-xs font-bold uppercase text-[#060709] hover:bg-emerald-300"
            >
              <Download className="h-3.5 w-3.5" /> Resume
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
