export type SkillDomainId =
  | "programming-web"
  | "ai-ml"
  | "genai-rag"
  | "databases-systems"
  | "tools-engineering";

export interface SkillEntry {
  name: string;
  /** Verified usage note strictly backed by Sarah's resume/portfolioData; omitted when no specific narrative exists */
  contextNote?: string;
}

export interface SkillDomainConfig {
  id: SkillDomainId;
  number: string;
  title: string;
  shortTitle: string;
  accentHex: string;
  tagline: string;
  intro: string;
  constellationSeed: number;
  skills: SkillEntry[];
}

export const SKILL_DOMAINS: SkillDomainConfig[] = [
  {
    id: "programming-web",
    number: "01",
    title: "Programming & Web",
    shortTitle: "Programming",
    accentHex: "#5CF2C7",
    tagline: "Core languages & full-stack application frameworks",
    intro:
      "General-purpose programming languages and modern web frameworks powering APIs, interactive frontends, and 3D/ML applications.",
    constellationSeed: 1,
    skills: [
      {
        name: "Python",
        contextNote: "Primary language across ML pipelines, FastAPI/Flask services, and Deep Q-Network systems.",
      },
      { name: "Java" },
      { name: "C" },
      { name: "C++" },
      { name: "JavaScript" },
      {
        name: "TypeScript",
        contextNote: "Used in RL Traffic Light Simulator and the CV-Based Document Forgery Detection client.",
      },
      { name: "HTML" },
      { name: "CSS" },
      {
        name: "React",
        contextNote: "Frontend interface for TruthTeller AI Content Detection and interactive web systems.",
      },
      {
        name: "Flask",
        contextNote: "Served the REST API backend for the TruthTeller AI Content Detection System.",
      },
      {
        name: "FastAPI",
        contextNote: "Backend service powering AskLumenAI workflows and CV Document Forgery Detection.",
      },
      {
        name: "Next.js",
        contextNote: "TypeScript web client connected to FastAPI for real-time document authenticity checks.",
      },
    ],
  },
  {
    id: "ai-ml",
    number: "02",
    title: "AI / Machine Learning",
    shortTitle: "AI / ML",
    accentHex: "#38C9A2",
    tagline: "Predictive modeling, deep learning, NLP & RL",
    intro:
      "Statistical learning, deep neural architectures, transfer learning, and adaptive policy optimization across structured, visual, and text domains.",
    constellationSeed: 2,
    skills: [
      {
        name: "Scikit-learn",
        contextNote: "Used for Logistic Regression & ML modeling in TruthTeller AI detection and 1Stop projects.",
      },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "LightGBM" },
      { name: "Random Forest" },
      {
        name: "NLP",
        contextNote: "Applied in AI Content Detection, sequence preprocessing for Image Captioning, and academic pipelines.",
      },
      { name: "Transformer Models" },
      {
        name: "Hugging Face",
        contextNote: "Integrated via Hugging Face API for AI-generated vs. human text classification.",
      },
      { name: "Transfer Learning" },
      {
        name: "TensorFlow / Keras",
        contextNote: "Built InceptionV3 + LSTM captioning and deep learning document forensics components.",
      },
      {
        name: "TensorFlow.js",
        contextNote: "Client-side Deep Q-Network inference and training inside RL Traffic Light Simulator.",
      },
      {
        name: "Reinforcement Learning",
        contextNote: "Adaptive traffic signal control with 15D state representation and experience replay.",
      },
      {
        name: "Attention Mechanism",
        contextNote: "Weighted salient spatial regions during LSTM caption sequence decoding.",
      },
      {
        name: "Feature Engineering",
        contextNote: "Applied alongside PCA dimensionality reduction during 1Stop ML internship.",
      },
    ],
  },
  {
    id: "genai-rag",
    number: "03",
    title: "Generative AI & RAG",
    shortTitle: "GenAI & RAG",
    accentHex: "#2DD4BF",
    tagline: "Retrieval architectures, agents & speech/LLM pipelines",
    intro:
      "Retrieval-augmented generation, vector search, multi-agent orchestration, and LLM-driven evaluation systems.",
    constellationSeed: 3,
    skills: [
      {
        name: "RAG",
        contextNote: "Core retrieval pipelines across AskLumenAI research automation and RAG Genesis voice chatbot.",
      },
      {
        name: "Vector Embeddings",
        contextNote: "Used with PostgreSQL and vector stores for semantic search and citation synthesis.",
      },
      {
        name: "Semantic Search",
        contextNote: "Engineered citation-backed literature retrieval and research-gap analysis at AskLumenAI.",
      },
      {
        name: "Multi-agent Systems",
        contextNote: "Orchestrated multi-agent workflows integrating 35+ research automation tools.",
      },
      {
        name: "LangChain",
        contextNote: "Built RAG pipelines and agentic workflows at AskLumenAI.",
      },
      {
        name: "LangGraph",
        contextNote: "Stateful multi-agent orchestration layer used during AskLumenAI internship.",
      },
      { name: "Prompt Engineering" },
      {
        name: "LLM Fine-tuning",
        contextNote: "Applied at AskLumenAI to support automated literature review and research writing.",
      },
      {
        name: "Citation Networks",
        contextNote: "Engineered citation-backed synthesis systems for academic research workflows.",
      },
      {
        name: "Pinecone",
        contextNote: "Vector index infrastructure used in AskLumenAI RAG architectures.",
      },
      { name: "FAISS" },
      {
        name: "Mistral AI",
        contextNote: "Language model stack utilized in AskLumenAI workflows.",
      },
      {
        name: "Gemini",
        contextNote: "Used in structured multi-stage evaluation and grading workflows at RAG Genesis Global.",
      },
      {
        name: "WhisperX",
        contextNote: "Implemented transcription and speaker diarization inside an AI interview room.",
      },
    ],
  },
  {
    id: "databases-systems",
    number: "04",
    title: "Databases & Systems",
    shortTitle: "Databases",
    accentHex: "#D9BD7A",
    tagline: "Relational/NoSQL storage, GPU compute & decision theory",
    intro:
      "Production relational and document data stores alongside parallel compute, real-time transport, and strategic decision theory.",
    constellationSeed: 4,
    skills: [
      { name: "MySQL" },
      { name: "Oracle SQL" },
      { name: "MongoDB" },
      {
        name: "PostgreSQL",
        contextNote: "Backed citation network and vector embedding workflows at AskLumenAI.",
      },
      {
        name: "Redis",
        contextNote: "Part of the AskLumenAI backend systems stack.",
      },
      { name: "CUDA Basics" },
      { name: "Parallel Computing" },
      {
        name: "WebRTC (ICE / SFU)",
        contextNote: "Integrated real-time audio communication into the voice-enabled RAG chatbot.",
      },
      {
        name: "Game Theory",
        contextNote: "Applied in ResearchGate multi-car adversarial search and strategic decision modeling.",
      },
      { name: "Mechanism Design" },
    ],
  },
  {
    id: "tools-engineering",
    number: "05",
    title: "Tools & Engineering",
    shortTitle: "Tools",
    accentHex: "#A7E87A",
    tagline: "Forensics, graphics, version control & software craft",
    intro:
      "Confirmed engineering libraries, forensic vision techniques, testing tools, and foundational software design practices.",
    constellationSeed: 5,
    skills: [
      { name: "Git" },
      {
        name: "Three.js",
        contextNote: "Rendered the interactive 3D traffic intersection inside RL Traffic Light Simulator.",
      },
      {
        name: "OpenCV",
        contextNote: "Used for Canny Edge Detection and image forensics in Document Forgery Detection.",
      },
      {
        name: "Image Forensics",
        contextNote: "Copy-move, texture analysis, and authenticity verification pipeline.",
      },
      {
        name: "ELA Detection",
        contextNote: "Error Level Analysis highlighting compression anomalies in tampered documents.",
      },
      {
        name: "OCR",
        contextNote: "Extracted handwritten student answers into a 3-stage LLM grading flow at RAG Genesis Global.",
      },
      {
        name: "REST APIs",
        contextNote: "Backend communication layer for Flask, FastAPI, and outreach automation.",
      },
      {
        name: "Vitest",
        contextNote: "Testing framework verified in the RL Traffic Light Simulator project stack.",
      },
      {
        name: "Speaker Diarization",
        contextNote: "Distinguished live conversation speakers alongside WhisperX at RAG Genesis Global.",
      },
      {
        name: "Tavily",
        contextNote: "Research retrieval integration tool used at AskLumenAI.",
      },
      { name: "OOP" },
      { name: "Modular Design" },
      { name: "Blockchain Fundamentals" },
      { name: "Cybersecurity Basics" },
    ],
  },
];
