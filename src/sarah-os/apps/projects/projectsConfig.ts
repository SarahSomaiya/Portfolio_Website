export type ProjectWorldId = "rl-traffic" | "ai-content" | "cv-forgery" | "image-caption";

export interface ProjectArchitectureNode {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectLinkItem {
  label: string;
  url: string;
}

export interface ProjectWorldConfig {
  id: ProjectWorldId;
  number: string;
  title: string;
  category: string;
  oneLiner: string;
  accentHex: string;
  secondaryHex: string;
  glowRgba: string;
  coverImage: string;
  floatingTech: string[];
  overview: {
    whatItDoes: string;
    whyBuilt: string;
    problemAddressed: string;
  };
  implementation: {
    architectureSummary: string;
    steps: string[];
    engineeringDecisions: string[];
  };
  keyFeatures: { title: string; detail: string }[];
  workflowNodes: ProjectArchitectureNode[];
  links: ProjectLinkItem[];
  linksNote?: string;
}

export const PROJECT_WORLDS: readonly ProjectWorldConfig[] = [
  {
    id: "rl-traffic",
    number: "01",
    title: "RL Traffic Light Simulator",
    category: "Reinforcement Learning and 3D Simulation",
    oneLiner:
      "3D traffic intersection simulator powered by Deep Q-Network reinforcement learning for adaptive signal control and baseline benchmarking.",
    accentHex: "#22D3EE",
    secondaryHex: "#3B82F6",
    glowRgba: "rgba(34, 211, 238, 0.22)",
    coverImage: "/images/vault/vault-rl.webp",
    floatingTech: [
      "Python",
      "TypeScript",
      "TensorFlow.js",
      "Three.js",
      "Deep Q-Network",
      "Reinforcement Learning",
      "Vitest",
    ],
    overview: {
      whatItDoes:
        "Simulates a live 3D multi-lane traffic intersection where an autonomous Deep Q-Network (DQN) agent learns adaptive traffic signal switching policies to reduce congestion.",
      whyBuilt:
        "Built to bridge reinforcement learning theory with interactive real-time 3D telemetry so agent state, rewards, and controller trade-offs can be observed directly against a traditional fixed-time baseline.",
      problemAddressed:
        "Static fixed-time traffic signals waste green phases on empty lanes and fail to adapt to dynamic queue buildup, shifting traffic density, or emergency vehicles.",
    },
    implementation: {
      architectureSummary:
        "Pairs a 15-dimensional state encoder and two 64-unit hidden layer DQN policy network with experience replay, target network synchronization, and a Three.js visualization loop verified with Vitest.",
      steps: [
        "Constructed a 15-dimensional traffic state representation capturing queue lengths, vehicle waiting times, traffic density, and emergency vehicle awareness.",
        "Implemented a Deep Q-Network with two 64-unit hidden layers trained using a 10,000-transition experience replay buffer.",
        "Stabilized Q-learning updates via periodic target network synchronization and epsilon-greedy exploration.",
        "Designed a custom reward and penalty function tied directly to live congestion signals and emergency priority.",
        "Built an interactive Three.js intersection with real-time reward/loss telemetry and a fixed-time baseline controller for direct benchmarking.",
      ],
      engineeringDecisions: [
        "Separated RL policy evaluation from rendering logic for deterministic unit testing with Vitest.",
        "Included a fixed-time baseline controller inside the same simulator so learned behavior can be benchmarked fairly rather than viewed in isolation.",
      ],
    },
    keyFeatures: [
      {
        title: "15-Dimensional Traffic State",
        detail: "Encodes real-time lane queues, waiting durations, density, and emergency presence.",
      },
      {
        title: "DQN with 10k Experience Replay",
        detail: "Two 64-unit hidden layers with target network sync and epsilon-greedy exploration.",
      },
      {
        title: "Emergency Vehicle Awareness",
        detail: "Integrates priority cues into the reward and penalty mechanism.",
      },
      {
        title: "Fixed-Time Baseline Benchmarking",
        detail: "Live Three.js telemetry comparing adaptive signal control against fixed timing.",
      },
    ],
    workflowNodes: [
      {
        step: "01",
        title: "15D Environment State",
        detail: "Queue lengths, waiting times, density & emergency awareness",
      },
      {
        step: "02",
        title: "DQN Policy (64×64)",
        detail: "Epsilon-greedy selection + target network synchronization",
      },
      {
        step: "03",
        title: "Experience Replay",
        detail: "10,000-transition buffer stabilizes batch gradient updates",
      },
      {
        step: "04",
        title: "3D Signal Telemetry",
        detail: "Three.js intersection + reward/loss vs. fixed-time baseline",
      },
    ],
    links: [],
    linksNote: "Repository and live deployment links have not been attached to this workspace yet.",
  },
  {
    id: "ai-content",
    number: "02",
    title: "AI Content Detection System",
    category: "NLP and Machine Learning",
    oneLiner:
      "Full-stack ML classification application distinguishing AI-generated text from human-written prose using HC3 datasets and confidence scoring.",
    accentHex: "#A78BFA",
    secondaryHex: "#3B82F6",
    glowRgba: "rgba(167, 139, 250, 0.22)",
    coverImage: "/images/vault/vault-ai-detection.webp",
    floatingTech: [
      "React",
      "Flask",
      "Hugging Face",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "HC3 Dataset",
    ],
    overview: {
      whatItDoes:
        "Classifies submitted documents or pasted text as AI-generated or human-written and returns calibrated confidence scores via a React frontend backed by a Flask REST API.",
      whyBuilt:
        "Built to provide an accessible, multi-format detection pipeline grounded in transparent statistical NLP features and real-world benchmark datasets.",
      problemAddressed:
        "As synthetic LLM prose proliferates across academic and digital workflows, transparent tools are needed to estimate provenance across diverse document formats.",
    },
    implementation: {
      architectureSummary:
        "Combines TF-IDF text vectorization and Scikit-learn Logistic Regression trained on real-world HC3 data with Hugging Face API integration behind a Flask CORS service.",
      steps: [
        "Curated and preprocessed human vs. AI text pairs from real-world HC3 (Human ChatGPT Comparison Corpus) datasets.",
        "Extracted lexical and distributional patterns via TF-IDF feature engineering.",
        "Trained and evaluated a Logistic Regression classifier alongside Hugging Face API inference.",
        "Exposed multi-format file ingestion and confidence score endpoints through a Flask CORS REST API consumed by React.",
      ],
      engineeringDecisions: [
        "Supported multiple input file formats directly in the ingestion layer rather than restricting users to raw text boxes.",
        "Returned explicit confidence scores rather than opaque binary labels so downstream readers can interpret borderline inputs.",
      ],
    },
    keyFeatures: [
      {
        title: "HC3 Benchmark Training",
        detail: "Trained and evaluated on real-world Human vs. AI comparison corpora.",
      },
      {
        title: "TF-IDF + Logistic Regression",
        detail: "Lightweight, interpretable statistical classification paired with Hugging Face API.",
      },
      {
        title: "Multi-Format File Support",
        detail: "Accepts multiple document formats through the Flask CORS REST API.",
      },
      {
        title: "Confidence Score Output",
        detail: "Surfaces class probability indicators directly inside the React UI.",
      },
    ],
    workflowNodes: [
      {
        step: "01",
        title: "Multi-Format Input",
        detail: "React client submits text or uploaded documents via REST",
      },
      {
        step: "02",
        title: "TF-IDF Vectorization",
        detail: "Extracts n-gram & term-frequency feature representations",
      },
      {
        step: "03",
        title: "ML + HF Inference",
        detail: "Scikit-learn Logistic Regression & Hugging Face API scoring",
      },
      {
        step: "04",
        title: "Confidence Output",
        detail: "Returns AI vs. human classification with confidence score",
      },
    ],
    links: [
      {
        label: "Hugging Face Space (TruthTeller API)",
        url: "https://huggingface.co/SarahSom/truthteller-api",
      },
    ],
  },
  {
    id: "cv-forgery",
    number: "03",
    title: "CV-Based Document Forgery Detection",
    category: "Computer Vision and Digital Forensics",
    oneLiner:
      "Real-time document authenticity validation web app combining Error Level Analysis, copy-move detection, Canny edge analysis, and TensorFlow.",
    accentHex: "#14B8A6",
    secondaryHex: "#34D399",
    glowRgba: "rgba(20, 184, 166, 0.22)",
    coverImage: "/images/vault/vault-forensics.webp",
    floatingTech: [
      "FastAPI",
      "OpenCV",
      "TensorFlow",
      "Next.js",
      "TypeScript",
      "Image Forensics",
      "Error Level Analysis",
      "Canny Edge Detection",
    ],
    overview: {
      whatItDoes:
        "Analyzes uploaded document images for potential splicing, duplication, or compression tampering using complementary computer vision forensic techniques.",
      whyBuilt:
        "Created to bring classical image forensics (ELA, copy-move, Canny edges, texture descriptors) and TensorFlow validation into an interactive full-stack web pipeline.",
      problemAddressed:
        "Subtle pixel-level document alterations often appear visually seamless under normal viewing, requiring multi-signal forensic inspection to surface tampering cues—without claiming absolute certainty across every possible forgery.",
    },
    implementation: {
      architectureSummary:
        "Integrates an OpenCV and TensorFlow forensic processing pipeline served via FastAPI REST endpoints into a responsive Next.js TypeScript client.",
      steps: [
        "Implemented Error Level Analysis (ELA) to expose localized JPEG compression mismatches across edited regions.",
        "Added copy-move detection to flag potentially cloned patches inside document images.",
        "Combined Canny Edge Detection with texture-based analysis to highlight structural splicing boundaries.",
        "Integrated the FastAPI backend with a Next.js TypeScript frontend for real-time REST authenticity validation.",
      ],
      engineeringDecisions: [
        "Layered multiple independent forensic signals (ELA + copy-move + Canny + texture) because no single heuristic catches every tampering technique reliably.",
        "Built with FastAPI + Next.js TypeScript for strict request/response typing and rapid asynchronous image inspection.",
      ],
    },
    keyFeatures: [
      {
        title: "Error Level Analysis (ELA)",
        detail: "Surfaces differential compression artifacts across tampered regions.",
      },
      {
        title: "Copy-Move Detection",
        detail: "Inspects documents for duplicated patches and cloned content.",
      },
      {
        title: "Canny Edge & Texture Analysis",
        detail: "Isolates unnatural boundary transitions and local texture shifts.",
      },
      {
        title: "FastAPI + Next.js Validation",
        detail: "Real-time document inspection workflow via typed REST APIs.",
      },
    ],
    workflowNodes: [
      {
        step: "01",
        title: "Document Upload",
        detail: "Next.js TypeScript frontend dispatches image to FastAPI",
      },
      {
        step: "02",
        title: "ELA & Copy-Move",
        detail: "OpenCV computes compression residuals & patch similarity",
      },
      {
        step: "03",
        title: "Edges & Texture",
        detail: "Canny Edge Detection + TensorFlow forensic evaluation",
      },
      {
        step: "04",
        title: "Forensic Report",
        detail: "Surfaces localized anomaly indicators for validation",
      },
    ],
    links: [],
    linksNote: "Repository and live deployment links have not been attached to this workspace yet.",
  },
  {
    id: "image-caption",
    number: "04",
    title: "DL Image Caption Generator",
    category: "Deep Learning and Computer Vision",
    oneLiner:
      "Multimodal deep learning pipeline pairing InceptionV3 CNN visual feature extraction with an LSTM + Attention sequence decoder.",
    accentHex: "#F59E0B",
    secondaryHex: "#8B5CF6",
    glowRgba: "rgba(245, 158, 11, 0.22)",
    coverImage: "/images/vault/vault-captioning.webp",
    floatingTech: [
      "Python",
      "TensorFlow",
      "Keras",
      "InceptionV3",
      "CNN",
      "LSTM",
      "Attention Mechanism",
      "NLP",
    ],
    overview: {
      whatItDoes:
        "Converts visual scenes into natural-language image captions by extracting spatial CNN features and decoding word sequences guided by visual attention.",
      whyBuilt:
        "Built to explore multimodal encoder–decoder architectures bridging convolutional computer vision and sequential natural-language generation.",
      problemAddressed:
        "Generating coherent captions requires aligning discrete language tokens with relevant spatial regions of an image rather than compressing an entire picture into a single static vector.",
    },
    implementation: {
      architectureSummary:
        "Uses a pre-trained InceptionV3 CNN encoder paired with NLP text preprocessing, an Attention Mechanism, and an LSTM sequence decoder implemented in TensorFlow/Keras.",
      steps: [
        "Extracted spatial image feature embeddings using InceptionV3 (CNN) transfer learning.",
        "Applied NLP preprocessing, tokenization, and vocabulary sequencing on caption datasets.",
        "Integrated an Attention Mechanism so the LSTM decoder dynamically weights salient visual regions at each word step.",
        "Trained and evaluated sequence decoding quality on benchmark image-captioning datasets.",
      ],
      engineeringDecisions: [
        "Leveraged InceptionV3 transfer learning for visual encoding to focus training capacity on attention alignment and sequence decoding.",
        "Added explicit Attention weighting over spatial feature maps to improve semantic grounding across multi-object scenes.",
      ],
    },
    keyFeatures: [
      {
        title: "InceptionV3 Visual Encoder",
        detail: "Extracts deep spatial feature representations from input images.",
      },
      {
        title: "Attention Mechanism",
        detail: "Focuses decoder context on relevant visual patches per generated token.",
      },
      {
        title: "LSTM Sequence Decoder",
        detail: "Autoregressively decodes natural-language descriptions.",
      },
      {
        title: "NLP Preprocessing Pipeline",
        detail: "Cleans, tokenizes, and structures benchmark caption datasets.",
      },
    ],
    workflowNodes: [
      {
        step: "01",
        title: "Input Image",
        detail: "Preprocessed image passed into TensorFlow/Keras pipeline",
      },
      {
        step: "02",
        title: "InceptionV3 (CNN)",
        detail: "Extracts spatial feature tensor embeddings",
      },
      {
        step: "03",
        title: "Attention Alignment",
        detail: "Computes spatial context weights per decoding step",
      },
      {
        step: "04",
        title: "LSTM Decoding",
        detail: "Generates natural-language caption sequence token by token",
      },
    ],
    links: [],
    linksNote: "Repository and live deployment links have not been attached to this workspace yet.",
  },
] as const;

export function getProjectWorld(id: ProjectWorldId): ProjectWorldConfig {
  return PROJECT_WORLDS.find((p) => p.id === id) ?? PROJECT_WORLDS[0];
}
