// SARAH.OS Workspace, Portfolio Apps & System Utilities Registry

export type OpeningPhase =
  | "closed"
  | "activating"
  | "opening"
  | "keyboard-sweep"
  | "booting"
  | "login"
  | "entering"
  | "desktop";

export type PortfolioAppId =
  | "about"
  | "experience"
  | "projects"
  | "research"
  | "skills"
  | "education"
  | "goals";

export type SystemUtilityId =
  | "ai-assistant"
  | "code-studio"
  | "terminal"
  | "calendar"
  | "clock"
  | "tasks"
  | "settings";

export type DesktopAppId = PortfolioAppId | SystemUtilityId;

export interface DesktopAppMeta {
  id: DesktopAppId;
  code: string;
  label: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  bgGradient: string;
  borderTint: string;
  glowTint: string;
  group: "portfolio" | "utility";
  defaultSize: { width: number; height: number };
}

// Dock sequence: About Me | Experience | Projects | Research | Skills | Education
export const PORTFOLIO_APPS: readonly DesktopAppMeta[] = [
  {
    id: "about",
    code: "01",
    label: "ABOUT ME",
    shortTitle: "About Me",
    subtitle: "Personal introduction, resume & contact",
    accent: "#60A5FA",
    bgGradient: "linear-gradient(145deg, rgba(59,130,246,0.34), rgba(30,58,138,0.22))",
    borderTint: "rgba(96,165,250,0.45)",
    glowTint: "rgba(59,130,246,0.32)",
    group: "portfolio",
    defaultSize: { width: 880, height: 590 },
  },
  {
    id: "experience",
    code: "02",
    label: "EXPERIENCE",
    shortTitle: "Experience",
    subtitle: "Internships & applied engineering roles",
    accent: "#A78BFA",
    bgGradient: "linear-gradient(145deg, rgba(139,92,246,0.35), rgba(76,29,149,0.22))",
    borderTint: "rgba(167,139,250,0.46)",
    glowTint: "rgba(139,92,246,0.32)",
    group: "portfolio",
    defaultSize: { width: 1120, height: 680 },
  },
  {
    id: "projects",
    code: "03",
    label: "PROJECTS",
    shortTitle: "Projects",
    subtitle: "Technical systems & AI/ML engineering builds",
    accent: "#22D3EE",
    bgGradient: "linear-gradient(145deg, rgba(6,182,212,0.36), rgba(14,116,144,0.22))",
    borderTint: "rgba(34,211,238,0.48)",
    glowTint: "rgba(6,182,212,0.34)",
    group: "portfolio",
    defaultSize: { width: 1120, height: 680 },
  },
  {
    id: "research",
    code: "04",
    label: "RESEARCH",
    shortTitle: "Research",
    subtitle: "The Research Archive · Academic papers & inquiries",
    accent: "#C084FC",
    bgGradient: "linear-gradient(145deg, rgba(147,51,234,0.34), rgba(88,28,135,0.26))",
    borderTint: "rgba(192,132,252,0.48)",
    glowTint: "rgba(168,85,247,0.32)",
    group: "portfolio",
    defaultSize: { width: 1120, height: 680 },
  },
  {
    id: "skills",
    code: "05",
    label: "SKILL ATLAS",
    shortTitle: "Skill Atlas",
    subtitle: "Sarah's Technical Ecosystem",
    accent: "#34D399",
    bgGradient: "linear-gradient(145deg, rgba(16,185,129,0.36), rgba(6,95,70,0.26))",
    borderTint: "rgba(52,211,153,0.48)",
    glowTint: "rgba(16,185,129,0.32)",
    group: "portfolio",
    defaultSize: { width: 1020, height: 640 },
  },
  {
    id: "education",
    code: "06",
    label: "EDUCATION",
    shortTitle: "Education",
    subtitle: "School journey, university & academic honours",
    accent: "#FBBF24",
    bgGradient: "linear-gradient(145deg, rgba(245,158,11,0.34), rgba(146,64,14,0.22))",
    borderTint: "rgba(251,191,36,0.46)",
    glowTint: "rgba(245,158,11,0.30)",
    group: "portfolio",
    defaultSize: { width: 1120, height: 680 },
  },
  {
    id: "goals",
    code: "07",
    label: "MY GOALS",
    shortTitle: "Goals",
    subtitle: "Career direction & future aspirations",
    accent: "#2DD4BF",
    bgGradient: "linear-gradient(145deg, rgba(20,184,166,0.34), rgba(17,94,89,0.22))",
    borderTint: "rgba(45,212,191,0.46)",
    glowTint: "rgba(20,184,166,0.30)",
    group: "portfolio",
    defaultSize: { width: 640, height: 460 },
  },
] as const;

export const UTILITY_APPS: readonly DesktopAppMeta[] = [
  {
    id: "ai-assistant",
    code: "AI",
    label: "AI ASSISTANT",
    shortTitle: "AI Assistant",
    subtitle: "Simulated AI/ML research assistant",
    accent: "#22D3EE",
    bgGradient: "linear-gradient(145deg, rgba(34,211,238,0.22), rgba(15,23,42,0.45))",
    borderTint: "rgba(34,211,238,0.35)",
    glowTint: "rgba(34,211,238,0.22)",
    group: "utility",
    defaultSize: { width: 470, height: 390 },
  },
  {
    id: "code-studio",
    code: "DEV",
    label: "CODE STUDIO",
    shortTitle: "Code Studio",
    subtitle: "Simulated dark engineering IDE",
    accent: "#38BDF8",
    bgGradient: "linear-gradient(145deg, rgba(56,189,248,0.22), rgba(15,23,42,0.45))",
    borderTint: "rgba(56,189,248,0.35)",
    glowTint: "rgba(56,189,248,0.22)",
    group: "utility",
    defaultSize: { width: 560, height: 410 },
  },
  {
    id: "terminal",
    code: "TTY",
    label: "TERMINAL",
    shortTitle: "Terminal",
    subtitle: "SARAH PORTFOLIO interactive shell",
    accent: "#34D399",
    bgGradient: "linear-gradient(145deg, rgba(52,211,153,0.22), rgba(15,23,42,0.45))",
    borderTint: "rgba(52,211,153,0.35)",
    glowTint: "rgba(52,211,153,0.22)",
    group: "utility",
    defaultSize: { width: 450, height: 280 },
  },
  {
    id: "calendar",
    code: "CAL",
    label: "CALENDAR",
    shortTitle: "Calendar",
    subtitle: "Live month & date overview",
    accent: "#60A5FA",
    bgGradient: "linear-gradient(145deg, rgba(96,165,250,0.22), rgba(15,23,42,0.45))",
    borderTint: "rgba(96,165,250,0.35)",
    glowTint: "rgba(96,165,250,0.22)",
    group: "utility",
    defaultSize: { width: 340, height: 330 },
  },
  {
    id: "clock",
    code: "CLK",
    label: "CLOCK",
    shortTitle: "Clock",
    subtitle: "Live local time & analog dial",
    accent: "#CBD5E1",
    bgGradient: "linear-gradient(145deg, rgba(203,213,225,0.20), rgba(15,23,42,0.45))",
    borderTint: "rgba(203,213,225,0.32)",
    glowTint: "rgba(203,213,225,0.20)",
    group: "utility",
    defaultSize: { width: 280, height: 272 },
  },
  {
    id: "tasks",
    code: "TSK",
    label: "TASK SCHEDULE",
    shortTitle: "Tasks",
    subtitle: "Workspace focus categories",
    accent: "#2DD4BF",
    bgGradient: "linear-gradient(145deg, rgba(45,212,191,0.22), rgba(15,23,42,0.45))",
    borderTint: "rgba(45,212,191,0.35)",
    glowTint: "rgba(45,212,191,0.22)",
    group: "utility",
    defaultSize: { width: 360, height: 330 },
  },
  {
    id: "settings",
    code: "SYS",
    label: "SETTINGS",
    shortTitle: "Settings",
    subtitle: "SARAH PORTFOLIO audio, motion & replay controls",
    accent: "#94A3B8",
    bgGradient: "linear-gradient(145deg, rgba(148,163,184,0.22), rgba(15,23,42,0.50))",
    borderTint: "rgba(148,163,184,0.35)",
    glowTint: "rgba(148,163,184,0.20)",
    group: "utility",
    defaultSize: { width: 520, height: 430 },
  },
] as const;

export const DOCK_UTILITY_IDS: readonly SystemUtilityId[] = [
  "ai-assistant",
  "code-studio",
  "terminal",
  "calendar",
  "clock",
  "tasks",
  "settings",
];

const ALL_APPS: readonly DesktopAppMeta[] = [...PORTFOLIO_APPS, ...UTILITY_APPS];

export function getAppMeta(id: DesktopAppId): DesktopAppMeta {
  return ALL_APPS.find((a) => a.id === id) ?? PORTFOLIO_APPS[0];
}
