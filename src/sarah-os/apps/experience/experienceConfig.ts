export type ExperienceId = "rag-genesis" | "asklumenai" | "onestop";

export interface ExperienceContributionItem {
  number: string;
  title: string;
  summary: string;
  technicalDetail: string;
  tags: string[];
}

export interface ExperienceConfig {
  id: ExperienceId;
  number: string;
  company: string;
  role: string;
  duration: string;
  mode: string;
  themeTitle: string;
  shortDescription: string;
  intro: string;
  accentHex: string;
  secondaryHex: string;
  glowRgba: string;
  tiltDeg: number;
  contributions: ExperienceContributionItem[];
  technologies: string[];
  keyLearning: string[];
}

export const EXPERIENCES: readonly ExperienceConfig[] = [
  {
    id: "rag-genesis",
    number: "01",
    company: "RAG Genesis Global Pvt. Ltd.",
    role: "AI Engineering Intern",
    duration: "July 2026 – November 2026",
    mode: "Remote",
    themeTitle: "AI Systems & Intelligent Architecture",
    shortDescription:
      "Handwritten OCR 3-stage LLM grading, WebRTC voice-enabled RAG chatbot, WhisperX speaker diarization, and automated backend outreach.",
    intro:
      "Engineered end-to-end applied Generative AI systems spanning multi-stage LLM evaluation, real-time WebRTC audio pipelines, and speaker-diarized speech intelligence.",
    accentHex: "#A855F7",
    secondaryHex: "#22D3EE",
    glowRgba: "rgba(168, 85, 247, 0.24)",
    tiltDeg: -1.1,
    contributions: [
      {
        number: "01",
        title: "AI-Based Answer-Sheet Grading System",
        summary:
          "OCR extracts handwritten student answers into a structured three-stage LLM evaluation pipeline to produce grades.",
        technicalDetail:
          "Designed a staged evaluation workflow separating handwritten text extraction from structured rubric-aligned LLM assessment stages for consistent grading outputs.",
        tags: ["OCR", "3-Stage LLM Pipeline", "Gemini"],
      },
      {
        number: "02",
        title: "Voice-Enabled RAG Chatbot over WebRTC",
        summary:
          "Integrated retrieval-augmented generation with WebRTC-based real-time communication working with ICE and an SFU.",
        technicalDetail:
          "Connected real-time peer audio transport (Interactive Connectivity Establishment and Selective Forwarding Unit routing) with RAG retrieval for conversational responses.",
        tags: ["RAG", "WebRTC", "ICE / SFU"],
      },
      {
        number: "03",
        title: "WhisperX Transcription & Speaker Diarization",
        summary:
          "Implemented WhisperX transcription and speaker diarization in an AI-powered interview room to distinguish speakers in conversations.",
        technicalDetail:
          "Separated multi-speaker interview audio streams into attributed transcript turns using WhisperX alignment and speaker diarization.",
        tags: ["WhisperX", "Speaker Diarization", "Audio AI"],
      },
      {
        number: "04",
        title: "Automated Email Delivery & Follow-Up APIs",
        summary:
          "Built an automated email delivery system with scheduled follow-ups, integrating backend APIs for outreach workflow automation.",
        technicalDetail:
          "Implemented backend scheduling and API integrations to automate outbound communication and timed follow-up sequences.",
        tags: ["Backend APIs", "Python", "Automation"],
      },
    ],
    technologies: [
      "OCR",
      "WhisperX",
      "Speaker Diarization",
      "WebRTC",
      "Gemini",
      "RAG",
      "Python",
      "Backend APIs",
    ],
    keyLearning: [
      "Decomposing complex LLM grading tasks into structured multi-stage evaluation pipelines rather than single fragile prompts.",
      "Integrating real-time WebRTC audio communication (ICE and SFU) with Retrieval-Augmented Generation.",
      "Applying WhisperX transcription and speaker diarization to attribute multi-speaker conversational audio.",
    ],
  },
  {
    id: "asklumenai",
    number: "02",
    company: "AskLumenAI",
    role: "AI/ML Engineering Intern",
    duration: "April 2026 – June 2026",
    mode: "Remote",
    themeTitle: "Language Intelligence & Knowledge Systems",
    shortDescription:
      "Multi-agent RAG workflows integrating 35+ tools, semantic citation networks in PostgreSQL, and fine-tuned literature synthesis.",
    intro:
      "Architected scalable RAG pipelines, multi-agent orchestration graphs, and citation-backed semantic search powering automated academic research workflows.",
    accentHex: "#3B82F6",
    secondaryHex: "#22D3EE",
    glowRgba: "rgba(59, 130, 246, 0.24)",
    tiltDeg: 1.1,
    contributions: [
      {
        number: "01",
        title: "Multi-Agent Research Automation (35+ Tools)",
        summary:
          "Built Retrieval-Augmented Generation (RAG) pipelines and multi-agent AI workflows using LangChain, Pinecone, and FastAPI integrating 35+ tools.",
        technicalDetail:
          "Coordinated LangGraph and LangChain tool-calling agents over FastAPI services, combining Pinecone vector search with Tavily web/academic retrieval.",
        tags: ["LangChain", "LangGraph", "Pinecone", "FastAPI", "35+ Tools"],
      },
      {
        number: "02",
        title: "Semantic Search & Citation Network Systems",
        summary:
          "Engineered semantic search and citation network systems leveraging vector embeddings and PostgreSQL for citation-backed literature synthesis and research-gap analysis.",
        technicalDetail:
          "Paired dense vector embeddings with relational citation graphs in PostgreSQL and Redis caching to trace provenance across synthesized literature.",
        tags: ["PostgreSQL", "Vector Embeddings", "Citation Networks", "Redis"],
      },
      {
        number: "03",
        title: "Scalable Architectures & LLM Fine-Tuning",
        summary:
          "Designed scalable AI architectures spanning vector databases and academic API integrations, applying LLM fine-tuning for automated literature review and research writing.",
        technicalDetail:
          "Unified vector storage, external academic APIs, Mistral AI, and fine-tuned language model workflows to support structured research writing.",
        tags: ["LLM Fine-tuning", "Mistral AI", "Tavily", "Academic APIs"],
      },
    ],
    technologies: [
      "PostgreSQL",
      "Redis",
      "LangChain",
      "LangGraph",
      "Mistral AI",
      "Tavily",
      "Pinecone",
      "FastAPI",
      "LLM Fine-tuning",
    ],
    keyLearning: [
      "Designing multi-agent LangGraph workflows that reliably route across 35+ heterogeneous tools.",
      "Combining semantic vector retrieval (Pinecone) with structured PostgreSQL citation graphs for verifiable literature synthesis.",
      "Applying LLM fine-tuning and caching (Redis) to support research automation workflows.",
    ],
  },
  {
    id: "onestop",
    number: "03",
    company: "1Stop",
    role: "Machine Learning Trainee Intern",
    duration: "2025",
    mode: "Remote",
    themeTitle: "Machine Learning & Data Intelligence",
    shortDescription:
      "Supervised and unsupervised ML models, K-Means customer segmentation on 10,000+ records, and 15% performance improvement via feature engineering & PCA.",
    intro:
      "Developed foundational supervised and unsupervised machine learning workflows, focusing on large-scale clustering, dimensionality reduction, and feature engineering.",
    accentHex: "#14B8A6",
    secondaryHex: "#34D399",
    glowRgba: "rgba(20, 184, 166, 0.24)",
    tiltDeg: -0.9,
    contributions: [
      {
        number: "01",
        title: "Customer Segmentation on 10,000+ Records",
        summary:
          "Built supervised and unsupervised ML models and performed customer segmentation on 10,000+ records using K-Means Clustering.",
        technicalDetail:
          "Applied data preprocessing and unsupervised K-Means Clustering to group over 10,000 customer records into coherent behavioral segments.",
        tags: ["K-Means Clustering", "Unsupervised ML", "10,000+ Records"],
      },
      {
        number: "02",
        title: "15% Performance Gain via Feature Engineering & PCA",
        summary:
          "Improved overall model performance by 15% through feature engineering and PCA dimensionality reduction.",
        technicalDetail:
          "Reduced feature collinearity and noise using Principal Component Analysis (PCA) alongside engineered domain features to boost evaluation performance by 15%.",
        tags: ["PCA", "Feature Engineering", "Scikit-learn"],
      },
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "K-Means Clustering",
      "PCA",
      "Feature Engineering",
      "Pandas",
      "NumPy",
    ],
    keyLearning: [
      "Translating raw tabular datasets of 10,000+ records into meaningful unsupervised customer clusters using K-Means.",
      "Using Principal Component Analysis (PCA) and feature engineering to measurably improve downstream model performance.",
    ],
  },
] as const;

export function getExperience(id: ExperienceId): ExperienceConfig {
  return EXPERIENCES.find((e) => e.id === id) ?? EXPERIENCES[0];
}
