export type MilestoneId = "class-x" | "class-xii" | "university";

export type AcademicEmblemKind = "scholarship" | "progression" | "deans-list";

export interface StageAchievement {
  title: string;
  subtitle: string;
  description: string;
  emblem: AcademicEmblemKind;
}

export interface AcademicMilestoneData {
  id: MilestoneId;
  index: 1 | 2 | 3;
  code: string;
  progressStep: string;
  stageTitle: string;
  stageSubtitle: string;
  institution: string;
  boardOrDegree: string;
  period: string;
  location: string;
  metricValue: string;
  metricStart: number;
  metricTarget: number;
  metricDecimals: number;
  metricSuffix: string;
  metricUnit: string;
  metricLabel: string;
  stageDurationMs: number;
  summary: string;
  progressionNote: string;
  emblem: AcademicEmblemKind;
  accentHex: string;
  achievement?: StageAchievement;
}

export const TIMELINE_INTRO_MS = 1000;

export const EDUCATION_MILESTONES: AcademicMilestoneData[] = [
  {
    id: "class-x",
    index: 1,
    code: "01",
    progressStep: "School",
    stageTitle: "Class X",
    stageSubtitle: "Secondary Education",
    institution: "Delhi Public School Modern Indian School",
    boardOrDegree: "CBSE Board · Secondary",
    period: "Apr 2011 – Apr 2023",
    location: "Doha, Qatar",
    metricValue: "97.8%",
    metricStart: 78.0,
    metricTarget: 97.8,
    metricDecimals: 1,
    metricSuffix: "%",
    metricUnit: "Aggregate",
    metricLabel: "Class X Result",
    stageDurationMs: 4000,
    summary:
      "Completed secondary schooling under the CBSE curriculum in Doha, establishing a strong analytical and mathematical foundation.",
    progressionNote:
      "Consistent school academic standing sustained across six consecutive scholarship years.",
    emblem: "scholarship",
    accentHex: "#E5C17A",
    achievement: {
      title: "Scholarship Recognition",
      subtitle: "Six-Year School Honours",
      description:
        "Awarded scholarship recognition spanning six years of school academic excellence.",
      emblem: "scholarship",
    },
  },
  {
    id: "class-xii",
    index: 2,
    code: "02",
    progressStep: "Senior Secondary",
    stageTitle: "Class XII",
    stageSubtitle: "Senior Secondary Progression",
    institution: "Delhi Public School Modern Indian School",
    boardOrDegree: "CBSE Board · Senior Secondary",
    period: "Apr 2011 – Apr 2023",
    location: "Doha, Qatar",
    metricValue: "95.6%",
    metricStart: 78.0,
    metricTarget: 95.6,
    metricDecimals: 1,
    metricSuffix: "%",
    metricUnit: "Aggregate",
    metricLabel: "Class XII Result",
    stageDurationMs: 4000,
    summary:
      "Advanced from secondary foundations into senior secondary studies under CBSE, building core quantitative and computing readiness.",
    progressionNote:
      "Bridged school excellence in Doha with preparation for undergraduate engineering in Computer Science.",
    emblem: "progression",
    accentHex: "#D4B883",
  },
  {
    id: "university",
    index: 3,
    code: "03",
    progressStep: "University",
    stageTitle: "Undergraduate Education",
    stageSubtitle: "B.Tech in Computer Science and Engineering",
    institution: "Manipal University Jaipur",
    boardOrDegree: "B.Tech in Computer Science and Engineering",
    period: "August 2023 – Present",
    location: "Jaipur, Rajasthan",
    metricValue: "9.28",
    metricStart: 7.2,
    metricTarget: 9.28,
    metricDecimals: 2,
    metricSuffix: "",
    metricUnit: "CGPA",
    metricLabel: "Current CGPA",
    stageDurationMs: 5000,
    summary:
      "Pursuing undergraduate studies in Computer Science and Engineering with hands-on focus across AI/ML, Generative AI, RAG systems, and Reinforcement Learning.",
    progressionNote:
      "Sustained academic distinction across undergraduate coursework alongside applied engineering and research.",
    emblem: "deans-list",
    accentHex: "#F3D999",
    achievement: {
      title: "Dean’s List: Academic Excellence",
      subtitle: "Manipal University Jaipur",
      description:
        "Recognized on the Dean’s List for academic excellence across the previous four semesters.",
      emblem: "deans-list",
    },
  },
];
