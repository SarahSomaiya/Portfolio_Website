export type ResearchPaperId = "adversarial-fuzzy-racing" | "aco-recommendation";

export interface ResearchPaperConfig {
  id: ResearchPaperId;
  folioNumber: string;
  classification: string;
  category: string;
  title: string;
  isProvisionalTitle: boolean;
  publicationStatusLabel: string;
  publicationBadgeNote: string;
  documentScopeLabel: string;
  abstract: string;
  keywords: string[];
  accentTheme: "burgundy" | "emerald";
  accentHex: string;
  paperTintHex: string;
  sections: {
    researchProblem: string;
    methodologySummary: string;
    technicalConcepts?: string[];
    experimentalSetup?: {
      raceLength: string;
      simulationCount: string;
      considerations: string[];
    };
    archiveNote: string;
  };
}

export const RESEARCH_PAPERS: ResearchPaperConfig[] = [
  {
    id: "adversarial-fuzzy-racing",
    folioNumber: "FOLIO 01",
    classification: "RESEARCHGATE PREPRINT // ARCHIVAL OVERVIEW",
    category: "Multi-Agent Systems · Adversarial Search · Fuzzy Logic",
    title:
      "Adversarial Search-Based Strategy Optimisation in Multi-Car Racing Simulations Incorporating Fuzzy Logic",
    isProvisionalTitle: false,
    publicationStatusLabel: "ResearchGate Preprint",
    publicationBadgeNote: "Preprint record (distinct from a peer-reviewed journal publication)",
    documentScopeLabel: "Verified Research Overview · ResearchGate Preprint",
    abstract:
      "This research explores a hybrid AI strategy framework for multi-car racing simulations, combining adversarial search with hierarchical fuzzy inference systems. The work investigates how AI agents can adapt racing strategies in dynamic environments involving opponent behaviour, tyre wear, braking conditions, risk, and uncertainty.",
    keywords: [
      "MCTS",
      "HIERARCHICAL FUZZY INFERENCE",
      "RISK-ADJUSTED UTILITY",
      "MULTI-AGENT STRATEGY",
      "H-FIS",
      "RACING STRATEGY OPTIMISATION",
    ],
    accentTheme: "burgundy",
    accentHex: "#9F1239",
    paperTintHex: "#F7F1E7",
    sections: {
      researchProblem:
        "Autonomous and multi-agent racing scenarios require sequential strategic decisions under coupled uncertainties: competing agents adapt dynamically while vehicle subsystems degrade over long stints. Pure deterministic search struggles with continuous mechanical variables such as tyre wear and braking stress, whereas standalone fuzzy rules lack forward-looking adversarial evaluation.",
      methodologySummary:
        "The framework couples lookahead strategic tree search with hierarchical fuzzy rule evaluation, using fuzzy modelling of vehicle and race conditions alongside risk-adjusted utility scoring to evaluate multi-agent racing strategies.",
      technicalConcepts: [
        "Hybrid Monte Carlo Tree Search",
        "Hierarchical Fuzzy Inference Systems (H-FIS)",
        "Risk-Adjusted Utility",
        "Multi-Agent Adversarial Strategy Evaluation",
        "Racing Strategy Optimisation",
        "Fuzzy Modelling of Vehicle and Race Conditions",
      ],
      experimentalSetup: {
        raceLength: "50-lap races",
        simulationCount: "10 full-race simulations",
        considerations: [
          "DNF rate",
          "Tyre life",
          "Brake-temperature variance",
          "Race strategy robustness",
        ],
      },
      archiveNote:
        "This record summarizes verified methodology, setup parameters, and classification details from the ResearchGate preprint. Full manuscript prose, tables, and numerical outcome benchmarks are not manufactured beyond verified records.",
    },
  },
  {
    id: "aco-recommendation",
    folioNumber: "FOLIO 02",
    classification: "RESEARCH OVERVIEW // PROVISIONAL TITLE",
    category: "Swarm Intelligence · Optimization · Recommendation Systems",
    title: "Recommendation System Using Ant Colony Optimization",
    isProvisionalTitle: true,
    publicationStatusLabel: "Research Overview Record",
    publicationBadgeNote: "Provisional display title (modifiable until full manuscript record is attached)",
    documentScopeLabel: "Verified Topic Overview · Provisional Title",
    abstract:
      "An investigation into swarm-intelligence-driven recommendation systems utilizing Ant Colony Optimization (ACO), exploring how decentralized path traversal and collective reinforcement metaphors inspire adaptive recommendation pathways.",
    keywords: [
      "ANT COLONY OPTIMIZATION",
      "RECOMMENDATION SYSTEMS",
      "SWARM INTELLIGENCE",
      "OPTIMIZATION",
    ],
    accentTheme: "emerald",
    accentHex: "#10B981",
    paperTintHex: "#F5F2EA",
    sections: {
      researchProblem:
        "This research area examines applying Ant Colony Optimization — a probabilistic metaheuristic inspired by foraging pheromone trails — to recommendation problems where relationships between items or preferences can be explored as weighted pathways.",
      methodologySummary:
        "Full algorithmic implementation details, dataset specifications, evaluation metrics, and experimental results are intentionally omitted here until the archived source manuscript is linked.",
      archiveNote:
        "Displayed with a provisional title and verified topic-level summary only. No dataset, accuracy score, publication status, or experimental claims are fabricated.",
    },
  },
];

export function getResearchPaper(id: ResearchPaperId): ResearchPaperConfig {
  return RESEARCH_PAPERS.find((p) => p.id === id) ?? RESEARCH_PAPERS[0];
}
