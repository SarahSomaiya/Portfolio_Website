import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AudioLines,
  Boxes,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Info,
  Layers,
  Network,
  ScanSearch,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from "lucide-react";
import {
  SKILL_DOMAINS,
  SkillDomainConfig,
  SkillDomainId,
  SkillEntry,
} from "./skills/skillsConfig";
import { DomainConstellation } from "./skills/components/DomainConstellation";
import { EmeraldLabBackdrop } from "./skills/components/EmeraldLabBackdrop";

interface SkillsAppProps {
  reducedMotion?: boolean;
}

const DOMAIN_ICONS: Record<SkillDomainId, React.ComponentType<{ className?: string }>> = {
  "programming-web": Code2,
  "ai-ml": BrainCircuit,
  "genai-rag": Sparkles,
  "databases-systems": Database,
  "tools-engineering": Wrench,
};

function getSkillIcon(
  skillName: string,
  domainId: SkillDomainId
): React.ComponentType<{ className?: string }> {
  const lower = skillName.toLowerCase();
  if (lower.includes("python") || lower.includes("c++") || lower === "c" || lower === "java") {
    return Terminal;
  }
  if (lower.includes("react") || lower.includes("next") || lower.includes("html") || lower.includes("css")) {
    return Globe;
  }
  if (lower.includes("flask") || lower.includes("fastapi") || lower.includes("rest")) {
    return Server;
  }
  if (lower.includes("typescript") || lower.includes("javascript")) {
    return FileCode2;
  }
  if (lower.includes("rag") || lower.includes("semantic") || lower.includes("citation") || lower.includes("tavily")) {
    return ScanSearch;
  }
  if (lower.includes("langchain") || lower.includes("langgraph") || lower.includes("multi-agent")) {
    return Workflow;
  }
  if (lower.includes("vector") || lower.includes("pinecone") || lower.includes("faiss")) {
    return Layers;
  }
  if (lower.includes("whisper") || lower.includes("diarization") || lower.includes("webrtc")) {
    return AudioLines;
  }
  if (lower.includes("git") || lower.includes("three")) {
    return GitBranch;
  }
  if (lower.includes("forensic") || lower.includes("ela") || lower.includes("opencv") || lower.includes("cyber")) {
    return ShieldCheck;
  }
  if (lower.includes("cuda") || lower.includes("parallel") || lower.includes("reinforcement")) {
    return Cpu;
  }
  if (lower.includes("sql") || lower.includes("postgres") || lower.includes("redis") || lower.includes("mongo")) {
    return Database;
  }
  if (lower.includes("transformer") || lower.includes("hugging") || lower.includes("attention") || lower.includes("gemini") || lower.includes("mistral")) {
    return Network;
  }
  if (lower.includes("oop") || lower.includes("modular") || lower.includes("blockchain")) {
    return Boxes;
  }
  return DOMAIN_ICONS[domainId];
}

export const SkillsApp: React.FC<SkillsAppProps> = ({
  reducedMotion = false,
}) => {
  const [selectedId, setSelectedId] = useState<SkillDomainId>("programming-web");
  const [inspectedSkill, setInspectedSkill] = useState<SkillEntry | null>(null);

  const selectedDomain: SkillDomainConfig =
    SKILL_DOMAINS.find((d) => d.id === selectedId) ?? SKILL_DOMAINS[0];

  const handleSelectDomain = (id: SkillDomainId) => {
    setSelectedId(id);
    setInspectedSkill(null);
  };

  const handleSidebarKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = SKILL_DOMAINS[(currentIndex + 1) % SKILL_DOMAINS.length];
      handleSelectDomain(next.id);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        SKILL_DOMAINS[(currentIndex - 1 + SKILL_DOMAINS.length) % SKILL_DOMAINS.length];
      handleSelectDomain(prev.id);
    }
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A1D1C] text-[#F7F4EA]">
      {/* Scoped Emerald Engineering Lab Atmosphere */}
      <EmeraldLabBackdrop
        accentHex={selectedDomain.accentHex}
        reducedMotion={reducedMotion}
      />

      {/* Distinct SKILL ATLAS Window Top Strip */}
      <header className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#A4F0D0]/14 bg-[#0B201F]/80 px-4 py-2.5 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-3">
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-500 ${
              reducedMotion ? "" : "animate-pulse"
            }`}
            style={{
              backgroundColor: selectedDomain.accentHex,
              boxShadow: `0 0 10px ${selectedDomain.accentHex}`,
            }}
          />
          <div>
            <h2 className="font-instrument text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#F7F4EA]">
              SKILL ATLAS
            </h2>
            <p className="font-mono text-[9.5px] tracking-wider text-[#A4F0D0]/70">
              Sarah&apos;s Technical Ecosystem · Emerald Lab
            </p>
          </div>
        </div>
      </header>

      {/* Mobile Compact Horizontal Category Selector */}
      <div
        role="tablist"
        aria-label="Engineering Domains"
        className="relative z-10 flex shrink-0 gap-1.5 overflow-x-auto border-b border-[#A4F0D0]/12 bg-[#0E2726]/85 px-3 py-2.5 backdrop-blur-md md:hidden"
      >
        {SKILL_DOMAINS.map((domain, idx) => {
          const active = domain.id === selectedDomain.id;
          const Icon = DOMAIN_ICONS[domain.id];
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectDomain(domain.id)}
              onKeyDown={(e) => handleSidebarKeyDown(e, idx)}
              style={
                active
                  ? {
                      borderColor: `${domain.accentHex}85`,
                      backgroundColor: `${domain.accentHex}1F`,
                      color: "#F7F4EA",
                    }
                  : undefined
              }
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[10.5px] transition focus:outline-none ${
                active
                  ? "font-semibold"
                  : "border-[#A4F0D0]/12 bg-[#102C2A]/55 text-[#CBE3DB]/75"
              }`}
            >
              <span style={{ color: domain.accentHex }}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span>{domain.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Main Two-Panel macOS System Settings-Inspired Layout */}
      <div className="relative z-10 flex flex-1 min-h-0">
        {/* LEFT PANEL — CATEGORY NAVIGATION (Desktop / Tablet) */}
        <aside
          aria-label="Engineering Domains Navigation"
          className="hidden md:flex w-60 lg:w-72 shrink-0 flex-col border-r border-[#A4F0D0]/14 bg-[#0C2322]/75 p-3.5 backdrop-blur-md overflow-y-auto"
        >
          <p className="px-2 pb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A4F0D0]/70">
            ENGINEERING DOMAINS
          </p>

          <nav role="tablist" aria-orientation="vertical" className="space-y-1.5">
            {SKILL_DOMAINS.map((domain, idx) => {
              const active = domain.id === selectedDomain.id;
              const Icon = DOMAIN_ICONS[domain.id];

              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectDomain(domain.id)}
                  onKeyDown={(e) => handleSidebarKeyDown(e, idx)}
                  style={
                    active
                      ? {
                          borderColor: `${domain.accentHex}75`,
                          background: `linear-gradient(135deg, ${domain.accentHex}24 0%, rgba(18,59,58,0.68) 100%)`,
                          boxShadow: `0 10px 26px rgba(4,14,14,0.42), 0 0 18px ${domain.accentHex}1F`,
                        }
                      : undefined
                  }
                  className={`group relative flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38C9A2]/55 ${
                    active
                      ? "text-[#F7F4EA]"
                      : "border-transparent bg-transparent text-[#CBE3DB]/75 hover:border-[#A4F0D0]/14 hover:bg-[#123B3A]/55 hover:text-[#F7F4EA]"
                  }`}
                >
                  {/* Active left illumination bar */}
                  {active && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "skill-atlas-active-bar"}
                      aria-hidden="true"
                      className="absolute bottom-2.5 left-0 top-2.5 w-1 rounded-r-full"
                      style={{
                        backgroundColor: domain.accentHex,
                        boxShadow: `0 0 10px ${domain.accentHex}`,
                      }}
                    />
                  )}

                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#A4F0D0]/14 bg-[#0B201F]/90 transition-transform duration-200 group-hover:scale-105"
                    style={{
                      color: domain.accentHex,
                      borderColor: active ? `${domain.accentHex}65` : undefined,
                      boxShadow: active ? `0 0 14px ${domain.accentHex}26` : undefined,
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="truncate font-dm text-[13px] font-semibold text-[#F7F4EA]">
                        {domain.title}
                      </div>
                      <span className="shrink-0 font-mono text-[9.5px] text-[#A4F0D0]/55">
                        {domain.skills.length}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 font-dm text-[11px] text-[#CBE3DB]/60">
                      {domain.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Compact Lab Credential Footer inside Sidebar */}
          <div className="mt-auto pt-4">
            <div className="rounded-xl border border-[#A4F0D0]/14 bg-[#091A19]/80 px-3 py-2.5 font-mono text-[10px] leading-relaxed text-[#A4F0D0]/65">
              Verified technologies from Sarah&apos;s academic, project &amp; internship records.
            </div>
          </div>
        </aside>

        {/* RIGHT PANEL — SELECTED DOMAIN SKILLS DISPLAY */}
        <main
          role="tabpanel"
          aria-label={selectedDomain.title}
          className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-7"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDomain.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex h-full max-w-3xl flex-col justify-between space-y-5"
            >
              <div className="space-y-5">
                {/* Domain Header + Animated Constellation Visual */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A4F0D0]/14 pb-5">
                  <div className="max-w-lg space-y-1.5">
                    <span
                      className="inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
                      style={{ color: selectedDomain.accentHex }}
                    >
                      ENGINEERING DOMAIN
                    </span>
                    <h3 className="font-instrument text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F7F4EA]">
                      {selectedDomain.title}
                    </h3>
                    <p className="font-dm text-xs sm:text-[13px] leading-relaxed text-[#CBE3DB]/80">
                      {selectedDomain.intro}
                    </p>
                  </div>

                  <div className="hidden min-[400px]:block">
                    <DomainConstellation
                      accentHex={selectedDomain.accentHex}
                      seed={selectedDomain.constellationSeed}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                </div>

                {/* Redesigned Dark Emerald Glass Skill Cards Grid */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {selectedDomain.skills.map((skill, idx) => {
                    const isInspected = inspectedSkill?.name === skill.name;
                    const SkillIcon = getSkillIcon(skill.name, selectedDomain.id);
                    return (
                      <motion.div
                        key={skill.name}
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: reducedMotion ? 0 : Math.min(idx * 0.025, 0.28),
                        }}
                        onClick={() => setInspectedSkill(skill)}
                        onMouseEnter={() => setInspectedSkill(skill)}
                        onMouseLeave={() => setInspectedSkill(null)}
                        onFocus={() => setInspectedSkill(skill)}
                        onBlur={() => setInspectedSkill(null)}
                        tabIndex={0}
                        role="button"
                        style={{
                          borderColor: isInspected
                            ? `${selectedDomain.accentHex}85`
                            : "rgba(164, 240, 208, 0.13)",
                          boxShadow: isInspected
                            ? `0 12px 28px rgba(4,14,14,0.52), 0 0 20px ${selectedDomain.accentHex}24`
                            : "0 4px 14px rgba(4,14,14,0.28)",
                        }}
                        className="group relative flex flex-col justify-center overflow-hidden rounded-xl border bg-[linear-gradient(145deg,rgba(18,59,58,0.58)_0%,rgba(11,33,31,0.82)_100%)] px-3.5 py-2.5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(145deg,rgba(22,74,71,0.7)_0%,rgba(14,41,39,0.9)_100%)] focus:outline-none focus:ring-2 focus:ring-[#38C9A2]/50"
                      >
                        {/* Subtle top-edge category-colored highlight */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-4 top-0 h-[1px] opacity-35 transition-opacity duration-200 group-hover:opacity-90"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${selectedDomain.accentHex}, transparent)`,
                          }}
                        />

                        <div className="flex items-center gap-2.5">
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#A4F0D0]/16 bg-[#0A1F1E]/90 transition-colors"
                            style={{
                              color: selectedDomain.accentHex,
                              borderColor: isInspected ? `${selectedDomain.accentHex}55` : undefined,
                            }}
                          >
                            <SkillIcon className="h-3.5 w-3.5" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="truncate font-dm text-[13px] font-semibold text-[#F7F4EA]">
                              {skill.name}
                            </div>
                            <div className="truncate font-mono text-[9.5px] text-[#CBE3DB]/55 group-hover:text-[#CBE3DB]/85">
                              {skill.contextNote ? skill.contextNote : selectedDomain.shortTitle}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Verified Context Inspector Bar (never invents undocumented descriptions) */}
              <div
                className="rounded-xl border bg-[#091C1B]/85 px-4 py-3 backdrop-blur-md transition-colors duration-300"
                style={{
                  borderColor: inspectedSkill
                    ? `${selectedDomain.accentHex}50`
                    : "rgba(164, 240, 208, 0.14)",
                }}
              >
                <div className="flex items-start gap-2.5">
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 transition-colors"
                    style={{ color: selectedDomain.accentHex }}
                  />
                  {inspectedSkill ? (
                    <div className="font-dm text-xs leading-relaxed text-[#F7F4EA]/90">
                      <span
                        className="font-mono text-[10.5px] font-semibold uppercase tracking-wider"
                        style={{ color: selectedDomain.accentHex }}
                      >
                        {inspectedSkill.name}:
                      </span>{" "}
                      {inspectedSkill.contextNote
                        ? inspectedSkill.contextNote
                        : `Verified under ${selectedDomain.title} in Sarah's resume profile.`}
                    </div>
                  ) : (
                    <p className="font-mono text-[10.5px] text-[#CBE3DB]/65">
                      Tap, hover, or focus any skill tile to inspect documented context across Sarah&apos;s projects and internships.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
