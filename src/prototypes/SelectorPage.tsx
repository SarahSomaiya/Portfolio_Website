import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, FileText, Layers, Sparkles, Compass, Eye } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { usePortfolioSettings } from "../components/PortfolioContext";

interface PrototypeCardSpec {
  route: string;
  num: string;
  title: string;
  subtitle: string;
  palette: string[];
  typography: string;
  signature: string;
  accentClass: string;
  borderHoverClass: string;
  preview: React.ReactNode;
}

const CARDS: PrototypeCardSpec[] = [
  {
    route: "/01-portal",
    num: "01",
    title: "Digital Portal",
    subtitle: "Cinematic dark architectural gateway with glowing cyan/blue aperture & spatial chamber transitions.",
    palette: ["#050507", "#00E5FF", "#3B82F6"],
    typography: "Syne + Inter + JetBrains Mono",
    signature: "3D Portal Rings · Spatial Chamber Depth Reveals",
    accentClass: "text-[#00E5FF]",
    borderHoverClass: "hover:border-[#00E5FF]/50",
    preview: (
      <svg viewBox="0 0 400 220" className="h-full w-full bg-[#050507]" aria-hidden="true">
        <defs>
          <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#2563EB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#050507" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="220" fill="#050507" />
        <circle cx="235" cy="110" r="95" fill="url(#portalGlow)" />
        <circle cx="235" cy="110" r="64" fill="none" stroke="#00E5FF" strokeWidth="1.5" strokeOpacity="0.7" />
        <circle cx="235" cy="110" r="48" fill="none" stroke="#3B82F6" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="235" cy="110" r="30" fill="none" stroke="#E0F2FE" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M125 0 L125 220 M0 110 L400 110" stroke="#1E293B" strokeWidth="0.7" strokeOpacity="0.5" />
        <text x="26" y="88" fill="#F8FAFC" fontSize="22" fontWeight="700" fontFamily="Syne, sans-serif">
          ENTER
        </text>
        <text x="26" y="114" fill="#00E5FF" fontSize="22" fontWeight="700" fontFamily="Syne, sans-serif">
          CHAMBER
        </text>
        <text x="26" y="142" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
          01 CONTROL · 02 AGENTS · 03 FORENSICS
        </text>
      </svg>
    ),
  },
  {
    route: "/02-policy-lab",
    num: "02",
    title: "The Policy Lab",
    subtitle: "Matte obsidian state-action terrain with lidar cyan & signal amber pathways, RL sim & Lab Dock.",
    palette: ["#07090D", "#22D3EE", "#F59E0B"],
    typography: "Plus Jakarta Sans + JetBrains Mono",
    signature: "Isometric RL Manifold · Live DQN vs Fixed Baseline",
    accentClass: "text-[#22D3EE]",
    borderHoverClass: "hover:border-[#22D3EE]/50",
    preview: (
      <svg viewBox="0 0 400 220" className="h-full w-full bg-[#07090D]" aria-hidden="true">
        <rect width="400" height="220" fill="#07090D" />
        <g stroke="#1E2430" strokeWidth="0.7">
          <line x1="0" y1="55" x2="400" y2="55" />
          <line x1="0" y1="110" x2="400" y2="110" />
          <line x1="0" y1="165" x2="400" y2="165" />
          <line x1="100" y1="0" x2="100" y2="220" />
          <line x1="200" y1="0" x2="200" y2="220" />
          <line x1="300" y1="0" x2="300" y2="220" />
        </g>
        <polygon points="270,35 375,95 270,155 165,95" fill="#0B0E14" stroke="#1E293B" strokeWidth="1" />
        <path d="M185,95 Q235,55 270,95 T355,95" fill="none" stroke="#22D3EE" strokeWidth="1.6" />
        <path d="M270,48 Q245,95 270,142" fill="none" stroke="#F59E0B" strokeWidth="1.6" />
        <circle cx="270" cy="95" r="4" fill="#22D3EE" />
        <circle cx="220" cy="76" r="3" fill="#F59E0B" />
        <circle cx="320" cy="112" r="3" fill="#22D3EE" />
        <text x="24" y="84" fill="#F3F4F6" fontSize="16" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          POLICY LAB
        </text>
        <text x="24" y="106" fill="#F59E0B" fontSize="9" fontFamily="JetBrains Mono, monospace">
          15D STATE · 2x64 DQN · 10K REPLAY
        </text>
        <rect x="24" y="124" width="94" height="22" rx="4" fill="#0B0E14" stroke="#22D3EE" strokeOpacity="0.6" />
        <text x="33" y="138" fill="#22D3EE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          [ ENTER LAB ]
        </text>
      </svg>
    ),
  },
  {
    route: "/03-neural-universe",
    num: "03",
    title: "Neural Universe",
    subtitle: "3D interconnected cluster network mapping projects, RAG pipelines, and skills into interactive orbits.",
    palette: ["#060911", "#2DD4BF", "#FBBF24"],
    typography: "Space Grotesk + JetBrains Mono",
    signature: "3D Cluster Graph · Domain Filter & Node Inspector",
    accentClass: "text-[#2DD4BF]",
    borderHoverClass: "hover:border-[#2DD4BF]/50",
    preview: (
      <svg viewBox="0 0 400 220" className="h-full w-full bg-[#060911]" aria-hidden="true">
        <rect width="400" height="220" fill="#060911" />
        <g stroke="#2DD4BF" strokeOpacity="0.28" strokeWidth="1">
          <line x1="150" y1="90" x2="240" y2="65" />
          <line x1="240" y1="65" x2="310" y2="120" />
          <line x1="240" y1="65" x2="210" y2="150" />
          <line x1="150" y1="90" x2="210" y2="150" />
          <line x1="210" y1="150" x2="310" y2="120" />
          <line x1="310" y1="120" x2="345" y2="70" />
        </g>
        <circle cx="150" cy="90" r="8" fill="#2DD4BF" fillOpacity="0.25" stroke="#2DD4BF" />
        <circle cx="240" cy="65" r="11" fill="#FBBF24" fillOpacity="0.25" stroke="#FBBF24" />
        <circle cx="310" cy="120" r="9" fill="#2DD4BF" fillOpacity="0.25" stroke="#2DD4BF" />
        <circle cx="210" cy="150" r="7" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" />
        <circle cx="345" cy="70" r="5" fill="#FBBF24" />
        <text x="24" y="42" fill="#F1F5F9" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          SEMANTIC CLUSTERS
        </text>
        <text x="24" y="188" fill="#2DD4BF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          NODES: 6 SYSTEMS · 3 INTERNSHIPS · 1 PAPER
        </text>
      </svg>
    ),
  },
  {
    route: "/04-forensic-prism",
    num: "04",
    title: "Forensic Prism",
    subtitle: "Carbon-black editorial studio with refractive glass prism, serif poise & interactive split-lens views.",
    palette: ["#060709", "#34D399", "#FB7185"],
    typography: "Instrument Serif + Inter + JetBrains Mono",
    signature: "Refractive Prism · Draggable ELA & OCR Split-Lens",
    accentClass: "text-[#34D399]",
    borderHoverClass: "hover:border-[#34D399]/50",
    preview: (
      <svg viewBox="0 0 400 220" className="h-full w-full bg-[#060709]" aria-hidden="true">
        <rect width="400" height="220" fill="#060709" />
        <path d="M30 88 Q90 68 150 92 T185 95" fill="none" stroke="#FB7185" strokeWidth="1.2" strokeOpacity="0.8" />
        <path d="M30 112 Q100 132 165 104" fill="none" stroke="#FB7185" strokeWidth="1" strokeOpacity="0.5" />
        <polygon points="200,52 246,136 154,136" fill="#E5E7EB" fillOpacity="0.06" stroke="#E5E7EB" strokeOpacity="0.7" strokeWidth="1.2" />
        <line x1="226" y1="95" x2="365" y2="75" stroke="#34D399" strokeWidth="1.4" />
        <line x1="231" y1="104" x2="365" y2="104" stroke="#E5E7EB" strokeWidth="1" strokeOpacity="0.7" />
        <line x1="236" y1="114" x2="365" y2="132" stroke="#FB7185" strokeWidth="1.2" />
        <text x="115" y="182" fill="#F3F4F6" fontSize="22" fontFamily="Instrument Serif, Georgia, serif">
          Signal &amp; Evidence
        </text>
      </svg>
    ),
  },
];

export const SelectorPage: React.FC = () => {
  const { openResume } = usePortfolioSettings();

  return (
    <div className="min-h-screen bg-[#060709] text-[#F3F4F6] pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Header */}
        <header className="flex flex-col gap-6 border-b border-[#1E2430] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1E2430] bg-[#0B0E14] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
              <Layers className="h-3.5 w-3.5" />
              Design Discovery &amp; Visual Prototyping Lab
            </div>
            <h1 className="mt-4 font-jakarta text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {PORTFOLIO_DATA.identity.name}
            </h1>
            <p className="mt-3 text-base text-slate-300 sm:text-lg">
              {PORTFOLIO_DATA.identity.role} · Manipal University Jaipur (B.Tech CSE, CGPA 9.28).
              Select any of the four live, interactive portfolio directions below to compare visual identity,
              3D mechanics, and technical storytelling side-by-side.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openResume}
              className="inline-flex items-center gap-2 rounded-xl border border-[#1E2430] bg-[#0B0E14] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
            >
              <FileText className="h-4 w-4 text-cyan-400" />
              Verified Resume Dossier
            </button>
          </div>
        </header>

        {/* Verification Ribbon */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-[#1E2430] bg-[#0B0E14]/70 px-4 py-3 font-mono text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" /> 100% Verified Resume Dataset
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-cyan-400" /> 6 Featured Systems + 3 Internships + ResearchGate Paper
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5 text-amber-400" /> Reduced-Motion &amp; Non-WebGL Fallbacks Included
          </span>
        </div>

        {/* 4 Prototype Cards */}
        <main className="mt-8 grid gap-6 md:grid-cols-2">
          {CARDS.map((card) => (
            <Link
              key={card.route}
              to={card.route}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#1E2430] bg-[#0B0E14] transition duration-300 hover:-translate-y-1 ${card.borderHoverClass}`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#1E2430]">
                {card.preview}
                <div className="absolute left-3 top-3 rounded-md bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur">
                  PROTOTYPE {card.num}
                </div>
                <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 backdrop-blur">
                  {card.palette.map((hex) => (
                    <span
                      key={hex}
                      className="h-2.5 w-2.5 rounded-full ring-1 ring-white/20"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-jakarta text-xl font-bold text-white group-hover:text-cyan-200 transition">
                      {card.title}
                    </h2>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider ${card.accentClass}`}
                    >
                      {card.route}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{card.subtitle}</p>
                </div>

                <div className="mt-5 space-y-1.5 border-t border-[#1E2430] pt-4 font-mono text-[11px] text-slate-400">
                  <div>
                    <span className="text-slate-500">TYPEFACE:</span> {card.typography}
                  </div>
                  <div>
                    <span className="text-slate-500">SIGNATURE:</span> {card.signature}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </main>
      </div>
    </div>
  );
};
