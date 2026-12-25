export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: "RL & Control" | "GenAI & RAG" | "Forensics & CV" | "Deep Learning";
  origin: "Personal Project" | "AskLumenAI Internship" | "RAG Genesis Global Internship";
  summary: string;
  architectureSteps: string[];
  verifiedSpecs: { label: string; value: string }[];
  techStack: string[];
  links?: { label: string; url: string }[];
}

export interface InternshipItem {
  id: string;
  role: string;
  company: string;
  period: string;
  mode: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  identity: {
    name: "Sarah K Somaiya",
    shortName: "Sarah Somaiya",
    role: "AI/ML & Generative AI Engineer",
    tagline:
      "B.Tech CSE engineer building Generative AI systems, Retrieval-Augmented Generation pipelines, multi-agent architectures, reinforcement learning simulations, and full-stack applications.",
    location: "Jaipur, Rajasthan · Originally Doha, Qatar",
    email: "sarah.ksomaiya@gmail.com",
    phone: "+91-6377774957",
    github: "https://github.com/SarahSomaiya",
    linkedin: "https://www.linkedin.com/in/sarah-somaiya-671435344/",
    huggingface: "https://huggingface.co/SarahSom",
  },

  education: [
    {
      institution: "Manipal University Jaipur",
      degree: "B.Tech in Computer Science and Engineering",
      metric: "CGPA: 9.28",
      period: "Aug 2023 – Present",
      location: "Jaipur, Rajasthan",
    },
    {
      institution: "Delhi Public School Modern Indian School",
      degree: "CBSE Senior Secondary & Secondary",
      metric: "Class XII: 95.6% · Class X: 97.8%",
      period: "Apr 2011 – Apr 2023",
      location: "Doha, Qatar",
    },
  ],

  achievements: [
    {
      title: "Dean’s List – Academic Excellence",
      issuer: "Manipal University Jaipur",
    },
    {
      title: "Scholar Badge",
      issuer: "Awarded for outstanding academic performance",
    },
  ],

  publication: {
    title: "Adversarial Search and Fuzzy Logic Integration in Multi-Car Simulations",
    venue: "ResearchGate",
    description:
      "Applied adversarial search and fuzzy logic for adaptive decision-making in multi-agent systems.",
    topics: ["Adversarial Search", "Fuzzy Logic", "Multi-Agent Systems", "Game Theory"],
  },

  researchInterests: [
    {
      title: "Reinforcement Learning & Adaptive Control",
      detail:
        "Deep Q-Networks, reward shaping, target network synchronization, and benchmarking learned policies against fixed baselines.",
    },
    {
      title: "Multi-Agent RAG & Citation Networks",
      detail:
        "Tool-routing agent graphs, semantic vector retrieval, citation-backed synthesis, and automated research-gap analysis.",
    },
    {
      title: "Game Theory & Mechanism Design",
      detail:
        "Strategic decision-making in multi-agent environments combining adversarial lookahead with fuzzy inference.",
    },
    {
      title: "Verifiable & Forensic AI",
      detail:
        "Document tampering forensics (ELA, copy-move, Canny edges), AI-generated text detection, and multi-stage LLM evaluation.",
    },
  ],

  internships: [
    {
      id: "rag-genesis",
      role: "AI Engineering Intern",
      company: "RAG Genesis Global Pvt. Ltd.",
      period: "Jul 2026 – Nov 2026",
      mode: "Remote",
      highlights: [
        "Developed an AI-based answer-sheet grading system where OCR extracts handwritten student answers into a structured 3-stage LLM evaluation pipeline to produce grades.",
        "Built a voice-enabled RAG chatbot integrating retrieval-augmented generation with WebRTC real-time communication (ICE and SFU).",
        "Implemented WhisperX transcription and speaker diarization in an AI-powered interview room to distinguish speakers in live conversations.",
        "Built an automated email delivery system with scheduled follow-ups via backend APIs for outreach workflow automation.",
      ],
      stack: ["OCR", "WhisperX", "Speaker Diarization", "WebRTC (ICE/SFU)", "Gemini", "RAG"],
    },
    {
      id: "asklumenai",
      role: "AI\\ML Engineering Intern",
      company: "AskLumenAI",
      period: "Apr 2026 – June 2026",
      mode: "Remote",
      highlights: [
        "Built RAG pipelines and multi-agent AI workflows using LangChain, Pinecone, and FastAPI powering an AI-driven research automation platform integrating 35+ tools.",
        "Engineered semantic search and citation network systems leveraging vector embeddings and PostgreSQL for citation-backed literature synthesis and research-gap analysis.",
        "Designed scalable AI architectures spanning vector databases and academic API integrations, applying LLM fine-tuning for automated literature review and research writing.",
      ],
      stack: ["PostgreSQL", "Redis", "LangChain", "LangGraph", "Pinecone", "FastAPI", "Mistral AI", "Tavily"],
    },
    {
      id: "onestop",
      role: "Machine Learning Trainee Intern",
      company: "1Stop",
      period: "2025",
      mode: "Remote",
      highlights: [
        "Built supervised and unsupervised ML models and performed customer segmentation on 10,000+ records using K-Means Clustering.",
        "Improved overall model performance by 15% through feature engineering and PCA dimensionality reduction.",
      ],
      stack: ["Scikit-learn", "K-Means Clustering", "PCA", "Feature Engineering", "Pandas"],
    },
  ] satisfies InternshipItem[],

  projects: [
    {
      id: "rl-traffic",
      code: "01",
      title: "RL Traffic Light Simulator",
      subtitle: "Deep Q-Network (DQN) 3D Adaptive Signal Control",
      category: "RL & Control",
      origin: "Personal Project",
      summary:
        "Interactive 3D traffic intersection simulator powered by Deep Q-Network reinforcement learning, enabling an agent to learn adaptive traffic signal control and reduce congestion.",
      architectureSteps: [
        "15-dimensional traffic state vector encodes lane queues, waiting times, density, and emergency vehicle presence",
        "Neural network with two 64-unit hidden layers trained with 10,000-transition experience replay",
        "Target network synchronization & epsilon-greedy exploration stabilize policy convergence",
        "Real-time Three.js intersection benchmarked directly against a fixed-time baseline controller",
      ],
      verifiedSpecs: [
        { label: "State Vector", value: "15-Dimensional" },
        { label: "Network", value: "2 × 64 Hidden Units (DQN)" },
        { label: "Replay Buffer", value: "10,000 Transitions" },
        { label: "Baseline", value: "Fixed-Time Controller" },
      ],
      techStack: ["Python", "TypeScript", "TensorFlow.js", "Three.js", "DQN", "Vitest"],
    },
    {
      id: "asklumenai-platform",
      code: "02",
      title: "AskLumenAI Multi-Agent Research Platform",
      subtitle: "35+ Tool Orchestration & Citation Network Synthesis",
      category: "GenAI & RAG",
      origin: "AskLumenAI Internship",
      summary:
        "Production multi-agent RAG and semantic citation engine powering automated literature synthesis, academic API integration, and research-gap analysis.",
      architectureSteps: [
        "LangGraph & LangChain orchestrate multi-agent workflows across 35+ integrated tools",
        "Vector embeddings indexed in Pinecone paired with PostgreSQL citation network relations",
        "Redis caching + FastAPI backend serving low-latency semantic retrieval and Tavily search",
        "Mistral AI & LLM fine-tuning applied to structured literature review and research writing",
      ],
      verifiedSpecs: [
        { label: "Tool Ecosystem", value: "35+ Integrated Tools" },
        { label: "Orchestration", value: "LangChain + LangGraph" },
        { label: "Storage", value: "Pinecone + PostgreSQL + Redis" },
        { label: "Role Period", value: "Apr – Jun 2026" },
      ],
      techStack: ["LangChain", "LangGraph", "Pinecone", "PostgreSQL", "Redis", "FastAPI", "Mistral AI", "Tavily"],
    },
    {
      id: "rag-genesis-systems",
      code: "03",
      title: "RAG Genesis AI Engineering Systems",
      subtitle: "3-Stage OCR LLM Grader, WebRTC Voice RAG & WhisperX Room",
      category: "GenAI & RAG",
      origin: "RAG Genesis Global Internship",
      summary:
        "Suite of applied GenAI pipelines spanning handwritten answer-sheet grading, real-time voice RAG over WebRTC, and speaker-diarized interview transcription.",
      architectureSteps: [
        "OCR extracts handwritten student answers into a structured 3-stage LLM evaluation pipeline",
        "Voice-enabled RAG chatbot streams real-time audio via WebRTC using ICE and an SFU",
        "WhisperX transcription + speaker diarization distinguish speakers in an AI interview room",
        "Scheduled automated email follow-up workflows integrated via backend APIs",
      ],
      verifiedSpecs: [
        { label: "Grading Flow", value: "OCR + 3-Stage LLM Pipeline" },
        { label: "Real-Time Audio", value: "WebRTC (ICE + SFU)" },
        { label: "Speech Stack", value: "WhisperX + Diarization" },
        { label: "Role Period", value: "Jul – Nov 2026" },
      ],
      techStack: ["OCR", "Gemini", "WhisperX", "Speaker Diarization", "WebRTC", "RAG"],
    },
    {
      id: "cv-forgery",
      code: "04",
      title: "CV-Based Document Forgery Detection",
      subtitle: "Error Level Analysis, Copy-Move & Edge Forensics",
      category: "Forensics & CV",
      origin: "Personal Project",
      summary:
        "AI-powered web application detecting tampered documents using classical image forensics combined with deep learning and real-time REST validation.",
      architectureSteps: [
        "Error Level Analysis (ELA) surfaces compression anomalies across tampered document regions",
        "Copy-move detection identifies duplicated patches inside sensitive document areas",
        "Canny Edge Detection and texture-based analysis isolate structural splicing artifacts",
        "FastAPI + OpenCV + TensorFlow backend connected to a Next.js TypeScript frontend",
      ],
      verifiedSpecs: [
        { label: "Forensic Methods", value: "ELA + Copy-Move + Canny" },
        { label: "Inference API", value: "FastAPI + OpenCV + TF" },
        { label: "Client App", value: "Next.js (TypeScript)" },
        { label: "Validation", value: "Real-Time REST API" },
      ],
      techStack: ["FastAPI", "OpenCV", "TensorFlow", "ELA Detection", "Next.js", "TypeScript"],
    },
    {
      id: "truthteller",
      code: "05",
      title: "TruthTeller AI Content Detection System",
      subtitle: "HC3 Human vs. AI Text Classification Pipeline",
      category: "Forensics & CV",
      origin: "Personal Project",
      summary:
        "Full-stack ML system classifying text as AI-generated or human-written using real-world HC3 datasets, supporting multiple file formats and confidence scoring.",
      architectureSteps: [
        "Text ingestion supporting multiple document formats via Flask CORS REST API",
        "TF-IDF feature extraction paired with Scikit-learn Logistic Regression & Hugging Face API",
        "Trained and evaluated on real-world HC3 (Human ChatGPT Comparison Corpus) datasets",
        "Returns calibrated confidence scores rendered inside an interactive React frontend",
      ],
      verifiedSpecs: [
        { label: "Dataset", value: "HC3 Benchmark" },
        { label: "Features & Model", value: "TF-IDF + Logistic Regression" },
        { label: "API Service", value: "Flask REST + Hugging Face" },
        { label: "Artifact", value: "SarahSom/truthteller-api" },
      ],
      techStack: ["React", "Flask", "Hugging Face API", "Scikit-learn", "TF-IDF", "Logistic Regression"],
      links: [{ label: "Hugging Face", url: "https://huggingface.co/SarahSom/truthteller-api" }],
    },
    {
      id: "image-caption",
      code: "06",
      title: "DL Image Caption Generator",
      subtitle: "InceptionV3 Visual Encoder + LSTM Attention Decoder",
      category: "Deep Learning",
      origin: "Personal Project",
      summary:
        "End-to-end multimodal deep learning pipeline extracting spatial visual features via CNN and decoding natural-language captions with Attention.",
      architectureSteps: [
        "InceptionV3 CNN extracts rich spatial feature embeddings from input images",
        "NLP preprocessing tokenizes and structures sequence vocabulary targets",
        "Attention Mechanism weights salient spatial regions per decoding step",
        "LSTM sequence decoder generates coherent captions evaluated on benchmark datasets",
      ],
      verifiedSpecs: [
        { label: "Encoder", value: "InceptionV3 (CNN)" },
        { label: "Decoder", value: "LSTM + Attention Mechanism" },
        { label: "Framework", value: "TensorFlow / Keras" },
        { label: "Modality", value: "Vision-to-Language NLP" },
      ],
      techStack: ["TensorFlow", "Keras", "InceptionV3", "CNN", "LSTM", "Attention Mechanism"],
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      id: "languages-web",
      title: "Programming & Web",
      items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++", "React", "Next.js", "FastAPI", "Flask", "HTML / CSS"],
    },
    {
      id: "ai-ml-genai",
      title: "AI / ML & GenAI",
      items: [
        "TensorFlow / Keras",
        "TensorFlow.js",
        "Scikit-learn",
        "LightGBM",
        "Random Forest",
        "Hugging Face",
        "LangChain",
        "LangGraph",
        "Transformer Models",
        "LLM Fine-Tuning",
        "Transfer Learning",
        "Attention Mechanism",
        "Prompt Engineering",
        "Feature Engineering",
      ],
    },
    {
      id: "rag-agents",
      title: "GenAI & RAG Systems",
      items: [
        "Retrieval-Augmented Generation",
        "Multi-Agent Systems",
        "Vector Embeddings",
        "Semantic Search",
        "Citation Networks",
        "Pinecone",
        "FAISS",
        "Mistral AI",
        "Gemini",
        "Tavily",
        "WhisperX",
      ],
    },
    {
      id: "systems-theory",
      title: "Databases, Systems & Theory",
      items: [
        "PostgreSQL",
        "Redis",
        "MongoDB",
        "MySQL",
        "Oracle SQL",
        "WebRTC (ICE / SFU)",
        "CUDA (basics)",
        "Parallel Computing",
        "Game Theory",
        "Mechanism Design",
        "Three.js",
        "OpenCV / ELA Forensics",
      ],
    },
  ] satisfies SkillGroup[],

  certifications: [
    "TensorFlow for AI/ML — DeepLearning.AI",
    "Machine Learning — AICTE",
    "IBM Cloud Computing",
    "DAA — NPTEL",
    "DSA — CodeChef",
    "OOP in Java — GeeksforGeeks",
    "Oracle DB Foundations",
    "Red Hat OS",
  ],
} as const;
