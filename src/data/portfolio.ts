export interface ChapterTheme {
  id: string;
  label: string;
  index: string;
  bg: string;
  glowA: string;
  glowB: string;
  accent: string;
  accentSoft: string;
  gridColor: string;
}

export const CHAPTER_THEMES: ChapterTheme[] = [
  {
    id: "top",
    label: "Intro",
    index: "01",
    bg: "#070B14",
    glowA: "rgba(56, 189, 248, 0.20)",
    glowB: "rgba(99, 102, 241, 0.14)",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.12)",
    gridColor: "rgba(148, 163, 184, 0.08)",
  },
  {
    id: "experience",
    label: "Experience",
    index: "02",
    bg: "#07121B",
    glowA: "rgba(34, 211, 238, 0.18)",
    glowB: "rgba(14, 165, 233, 0.12)",
    accent: "#22D3EE",
    accentSoft: "rgba(34, 211, 238, 0.12)",
    gridColor: "rgba(56, 189, 248, 0.08)",
  },
  {
    id: "projects",
    label: "Projects",
    index: "03",
    bg: "#0A0C16",
    glowA: "rgba(129, 140, 248, 0.20)",
    glowB: "rgba(56, 189, 248, 0.12)",
    accent: "#818CF8",
    accentSoft: "rgba(129, 140, 248, 0.14)",
    gridColor: "rgba(129, 140, 248, 0.07)",
  },
  {
    id: "skills",
    label: "Stack",
    index: "04",
    bg: "#071313",
    glowA: "rgba(52, 211, 153, 0.18)",
    glowB: "rgba(45, 212, 191, 0.10)",
    accent: "#34D399",
    accentSoft: "rgba(52, 211, 153, 0.12)",
    gridColor: "rgba(52, 211, 153, 0.07)",
  },
  {
    id: "publication",
    label: "Publication",
    index: "05",
    bg: "#120E08",
    glowA: "rgba(245, 158, 11, 0.20)",
    glowB: "rgba(217, 119, 6, 0.11)",
    accent: "#F59E0B",
    accentSoft: "rgba(245, 158, 11, 0.13)",
    gridColor: "rgba(245, 158, 11, 0.06)",
  },
  {
    id: "certifications",
    label: "Certificates",
    index: "06",
    bg: "#0D0A16",
    glowA: "rgba(167, 139, 250, 0.20)",
    glowB: "rgba(232, 121, 249, 0.10)",
    accent: "#A78BFA",
    accentSoft: "rgba(167, 139, 250, 0.13)",
    gridColor: "rgba(167, 139, 250, 0.07)",
  },
  {
    id: "contact",
    label: "Contact",
    index: "07",
    bg: "#071115",
    glowA: "rgba(45, 212, 191, 0.20)",
    glowB: "rgba(56, 189, 248, 0.12)",
    accent: "#2DD4BF",
    accentSoft: "rgba(45, 212, 191, 0.13)",
    gridColor: "rgba(45, 212, 191, 0.07)",
  },
];

export const PROFILE = {
  name: "Katta Abhijeet",
  handle: "kattaabhijeet",
  title: "AI/ML & Software Engineer",
  tagline:
    "I build working AI systems, backend services, and developer tools.",
  availability: "Open to AI/ML & Software roles · Available immediately",
  location: "Bengaluru, India",
  education: {
    degree: "B.Tech in Electronics and Computer Engineering",
    school: "Amrita Vishwa Vidyapeetham, Bengaluru",
    period: "2023 – 2027 (Expected)",
  },
  email: "kattaabhijeet2006@gmail.com",
  github: "https://github.com/kattaabhijeet",
  linkedin: "https://www.linkedin.com/in/abhijeet-katta/",
  // Replace with "/resume.pdf" once a phone-free resume PDF is placed in /public/resume.pdf
  resumeUrl: null as string | null,
};

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  tags: string[];
  stat: { value: string; label: string };
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "AI Intern",
    company: "Eklavya",
    location: "Virtual",
    period: "Aug 2026 – Nov 2026",
    stat: { value: "30+", label: "Bugs fixed & shipped" },
    highlights: [
      "Fixed 30+ bugs in an AI platform that creates learning games for children by correcting its prompts, JSON game data, and Python code.",
      "Shipped fixes and new features through merged GitHub pull requests, all tested and approved by QA.",
      "Built new games from existing templates by adding new rules and features, using the Gemini API to generate content and images.",
    ],
    tags: ["Python", "Gemini API", "Prompt Engineering", "JSON", "GitHub PRs", "QA"],
  },
  {
    role: "AI Developer Intern",
    company: "Banao Technologies",
    location: "Virtual",
    period: "Jan 2026 – Jul 2026",
    stat: { value: "5-Agent", label: "Autonomous AI swarm" },
    highlights: [
      "Built a semantic deduplication pipeline using FAISS, Sentence-Transformers, and NetworkX to detect and cluster exact and near-duplicate text across 10,000+ records via cosine similarity thresholding and NLP-based intent classification.",
      "Engineered a five-agent autonomous AI swarm using Python, FastAPI, LangGraph, and Docker Compose to automate meeting transcription, LLM-based insight extraction, task management, and project health scoring on a PostgreSQL + pgvector backend.",
      "Developed a Model Context Protocol (MCP) server using FastAPI and SQLite, exposing REST APIs for AI agents to query live enterprise data and enabling LLM tool-use, RAG retrieval, and automated sprint reporting.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "LangGraph",
      "MCP",
      "FAISS",
      "PostgreSQL + pgvector",
      "Docker Compose",
      "SQLite",
    ],
  },
];

export type ProjectCategory = "All" | "AI / ML" | "Software";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  badge?: string;
}

export interface ProjectStat {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  projectType: "Solo Project" | "Team Project" | "College Project" | "Academic Project";
  category: Exclude<ProjectCategory, "All">;
  tools: string[];
  headlineMetric: string;
  metricLabel: string;
  stats: ProjectStat[];
  footnote?: string;
  github: string;
  pipeline: { step: string; detail: string }[];
  details: string[];
  note?: string;
  gallery?: ProjectGalleryItem[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "glioma",
    title: "Explainable Glioma Grade Classification",
    summary:
      "End-to-end PyTorch pipeline classifying low- vs. high-grade gliomas on BraTS 2020 MRI, benchmarking 20 model–sequence pairs with Grad-CAM & LIME validation.",
    projectType: "Academic Project",
    category: "AI / ML",
    tools: ["PyTorch", "VGG-16", "Grad-CAM", "LIME", "BraTS 2020", "NumPy"],
    headlineMetric: "0.970 AUC",
    metricLabel: "Patient-level test ROC-AUC (53/56)",
    stats: [
      { value: "0.970", label: "Patient ROC-AUC" },
      { value: "53/56", label: "Test Accuracy (94.6%)" },
      { value: "2.67×", label: "Grad-CAM in tumor" },
    ],
    footnote:
      "Validated on held-out BraTS 2020 patients (95% CI 2.42–2.92 vs. 1.00× shuffled baseline), selecting models purely by validation ROC-AUC.",
    github: "https://github.com/kattaabhijeet/Glioma-Grade-Classification",
    pipeline: [
      { step: "BraTS 2020 MRI", detail: "4 sequences: T1, T1CE, T2, FLAIR" },
      { step: "Patient-Level Split", detail: "Leak-free train / val / test patients" },
      { step: "20 Benchmarks", detail: "5 pretrained CNNs × 4 sequences" },
      { step: "Val AUC Selection", detail: "VGG-16 on T1CE selected without peeking" },
      { step: "Grad-CAM + LIME", detail: "2.67× inside vs. outside tumor activation" },
    ],
    details: [
      "Benchmarked 20 model–sequence combinations (ResNet-18, ResNet-50, VGG-16, DenseNet-121, EfficientNet-B0 across T1, T1CE, T2, FLAIR) on a leak-free, patient-level split.",
      "Selected models solely by validation ROC-AUC. Best model (VGG-16 on T1CE) achieved 0.970 patient-level ROC-AUC and 94.6% accuracy (53/56 held-out test patients).",
      "Validated explanations quantitatively: Grad-CAM activation was 2.67× higher inside the tumor than outside (95% CI 2.42–2.92) vs. 1.00× for a shuffled baseline, and confidence correlated with enhancing-tumor fraction.",
    ],
    gallery: [
      {
        src: "/images/projects/glioma_roc.png",
        alt: "ROC curves across all 5 CNN models on T1CE",
        caption: "ROC curves comparing best modality (T1CE) across all five pretrained CNNs.",
        badge: "Benchmark",
      },
      {
        src: "/images/projects/glioma_f1_heatmap.png",
        alt: "F1 score and test accuracy heatmaps across models and MRI sequences",
        caption: "20-pipeline heatmap: F1 score (left) and test accuracy (right) on BraTS 2020.",
        badge: "20 Runs",
      },
      {
        src: "/images/projects/glioma_alignment.png",
        alt: "BraTS ground-truth tumor outline alignment check on T1CE slices",
        caption: "Ground-truth tumor outline alignment check across LGG and HGG test patients.",
        badge: "Sanity Check",
      },
    ],
  },
  {
    id: "whybreak",
    title: "WhyBreak",
    summary:
      "Local-first Python CLI that ranks recent Git changes by likelihood of causing a failure using an AST-based import graph plus stack-trace and test matching.",
    projectType: "Solo Project",
    category: "Software",
    tools: ["Python", "Git", "AST", "pytest", "pip / pipx"],
    headlineMetric: "10 / 10 Top-3",
    metricLabel: "Recent bugs across 21 real reverts",
    stats: [
      { value: "10/10", label: "Top-3 recent bugs" },
      { value: "21", label: "Real reverts tested" },
      { value: "54", label: "Passing tests" },
    ],
    footnote:
      "Evaluated across 6 open-source repositories. Runs 100% locally with zero API keys — packaged for pip and pipx.",
    github: "https://github.com/kattaabhijeet/WhyBreak",
    pipeline: [
      { step: "Git History", detail: "Inspect recent commits & diffs locally" },
      { step: "AST Import Graph", detail: "Map changed modules to dependents" },
      { step: "Error Matching", detail: "Score stack-trace & --test signals" },
      { step: "Ranked Suspects", detail: "Output top likely breaking commits" },
    ],
    details: [
      "Runs 100% locally with zero API keys or cloud dependencies — built to slot straight into everyday debugging.",
      "Evaluated on 21 real bug-fix reverts across 6 open-source repositories: hit top-3 in 10/10 cases for recent bugs, and adding --test/--error flags boosts accuracy for older regressions.",
      "Backed by 54 automated tests and cleanly packaged for installation via pip or pipx.",
    ],
  },
  {
    id: "debate",
    title: "Multi-Agent Debate System",
    summary:
      "Structured 8-round AI debate engine built on a 6-node LangGraph state machine, blocking repeated arguments semantically while a judge picks the winner.",
    projectType: "Solo Project",
    category: "AI / ML",
    tools: ["LangGraph", "Gemini API", "Sentence-Transformers", "FAISS", "pytest"],
    headlineMetric: "6-Node FSM",
    metricLabel: "8-round debates w/ semantic deduplication",
    stats: [
      { value: "6", label: "State machine nodes" },
      { value: "8", label: "Structured rounds" },
      { value: "FAISS", label: "Semantic deduplication" },
    ],
    footnote:
      "Uses sliding-window memory to trim token cost, JSON execution logs, and a pytest suite covering state transitions.",
    github: "https://github.com/kattaabhijeet/Multi-Agent-Debate-System",
    pipeline: [
      { step: "Topic & Setup", detail: "Initialize agents & rules state" },
      { step: "6-Node Loop", detail: "Enforce alternating agent turns" },
      { step: "Semantic Gate", detail: "Block repeated points via embeddings" },
      { step: "Memory Window", detail: "Sliding context to trim token cost" },
      { step: "Judge Verdict", detail: "Score reasoning & log JSON trace" },
    ],
    details: [
      "Orchestrates two autonomous LLM agents across structured 8-round debates inside a modular 6-node LangGraph state machine.",
      "Prevents circular arguments using cosine similarity checks powered by Sentence-Transformers and FAISS embeddings.",
      "Optimizes token usage with sliding-window context memory, writes full JSON execution logs, and verifies every state transition and edge case with pytest.",
    ],
  },
  {
    id: "deepscan",
    title: "DeepScan",
    summary:
      "College project that detects deepfake videos by splitting each video into frames and classifying every frame as an image across spatial, texture, and frequency branches.",
    projectType: "College Project",
    category: "AI / ML",
    tools: ["PyTorch", "Swin Transformer", "MAE", "Frequency Analysis", "OpenCV"],
    headlineMetric: "4 / 4 Videos",
    metricLabel: "Correct on 1-min real video tests",
    stats: [
      { value: "4/4", label: "1-min videos correct" },
      { value: "3", label: "Parallel branches" },
      { value: "95.4%", label: "Image test (896 imgs)" },
    ],
    footnote:
      "Trained on images and tested frame-by-frame on 4 real internet videos (~1 min each, all classified correctly). Image test score is labeled separately.",
    github: "https://github.com/kattaabhijeet/Deepscan-Deepfake-Detection",
    pipeline: [
      { step: "Video Input", detail: "Sample every 5th face frame" },
      { step: "3 Parallel Branches", detail: "Swin + MAE + Frequency noise" },
      { step: "Cross-Attention", detail: "Fuse spatial, texture & spectral cues" },
      { step: "Frame Probabilities", detail: "Classify each frame as an image" },
      { step: "Video Verdict", detail: ">5% suspicious frames → FAKE" },
    ],
    details: [
      "Trained on face images (separate train/val/test split), then tested frame-by-frame on real deepfake and real videos from the internet.",
      "Video test result: 4 internet videos tested (~1 minute each), 4/4 classified correctly using the rule (>5% suspicious frames → FAKE).",
      "Image test score (separate from video tests): 426 TN / 22 FP / 19 FN / 429 TP across 896 test images (95.4% accuracy); best validation AUC 0.9917.",
    ],
    note: "Trained on images and tested on real internet videos frame by frame. The 95.4% score is strictly the image test result — not the video test.",
    gallery: [
      {
        src: "/images/projects/deepscan_architecture.png",
        alt: "DeepScan three-branch cross-attention architecture diagram",
        caption: "Frame-by-frame architecture: Swin Transformer, MAE, and Frequency branch fused by cross-attention.",
        badge: "Architecture",
      },
      {
        src: "/images/projects/deepscan_confusion.png",
        alt: "DeepScan confusion matrix on 896 test images",
        caption: "Image test confusion matrix (896 face images — image test only, not video test).",
        badge: "Image Test",
      },
      {
        src: "/images/projects/deepscan_training.png",
        alt: "DeepScan training loss, validation accuracy, and validation AUC curves",
        caption: "25-epoch training history on images (Val Acc 0.9587, Val AUC 0.9917).",
        badge: "Image Train/Val",
      },
    ],
  },
  {
    id: "flowcycle",
    title: "FlowCycle-AI",
    summary:
      "Real-time traffic monitoring software that tracks vehicles across camera lanes and dynamically times traffic signals using queue-length control logic.",
    projectType: "Team Project",
    category: "Software",
    tools: ["Python", "YOLOv8", "SORT", "OpenCV", "Gradio"],
    headlineMetric: "Adaptive Logic",
    metricLabel: "Queue-aware signal control software",
    stats: [
      { value: "4-Lane", label: "Dynamic scheduling" },
      { value: "Real-Time", label: "Queue-length logic" },
      { value: "Gradio", label: "Live telemetry UI" },
    ],
    footnote:
      "Real-time multi-lane vehicle tracking and adaptive traffic-signal control software.",
    github: "https://github.com/kattaabhijeet/FlowCycle-AI",
    pipeline: [
      { step: "Camera Feed", detail: "Multi-lane live video stream" },
      { step: "Vehicle Counts", detail: "YOLOv8 + SORT queue estimates" },
      { step: "Control Algorithm", detail: "Adaptive phase timing logic" },
      { step: "Signal Switching", detail: "Allocate green time by load" },
      { step: "Gradio Dashboard", detail: "Live lane counts & phase state" },
    ],
    details: [
      "Real-time traffic monitoring and adaptive signal-control software aimed at reducing idle intersection wait times.",
      "Combines YOLOv8 vehicle detection, SORT multi-object tracking, and queue-length-based signal-timing logic.",
      "Paired with a real-time Gradio monitoring dashboard displaying live lane density and signal transitions.",
    ],
  },
  {
    id: "extractor",
    title: "AI Document Extractor",
    summary:
      "Turns unstructured multi-format PDFs into clean key-value datasets and dynamically formatted Excel workbooks through a Flask web dashboard.",
    projectType: "Solo Project",
    category: "Software",
    tools: ["Flask", "Gemini API", "pdfplumber", "OpenPyXL", "Python"],
    headlineMetric: "PDF → XLSX",
    metricLabel: "Retry-safe extraction dashboard",
    stats: [
      { value: "PDF→XLSX", label: "Automated export" },
      { value: "Retry-Safe", label: "Gemini extraction" },
      { value: "Flask", label: "Web dashboard UI" },
    ],
    footnote:
      "Combines pdfplumber parsing, cosine-similarity deduplication, and dynamic OpenPyXL column formatting.",
    github: "https://github.com/kattaabhijeet/AI-Document-Extractor",
    pipeline: [
      { step: "PDF Upload", detail: "Flask web dashboard ingestion" },
      { step: "pdfplumber Parse", detail: "Extract raw text & table structure" },
      { step: "Gemini Extraction", detail: "Retry-safe key-value structuring" },
      { step: "Deduplication", detail: "Cosine-similarity duplicate cleanup" },
      { step: "Excel Export", detail: "Dynamic formatting via OpenPyXL" },
    ],
    details: [
      "Automates extraction from messy, unstructured PDFs into structured, spreadsheet-ready datasets.",
      "Combines pdfplumber text extraction with Google Gemini API structuring, retry-safe error handling, and cosine-similarity deduplication.",
      "Outputs formatted Excel sheets via OpenPyXL with dynamic column layout.",
    ],
  },
];

export const GLIOMA_SLIDES = [
  {
    id: "hgg-001",
    label: "HGG · Patient 001",
    diagnosis: "High-Grade Glioma (HGG)",
    prediction: "HGG · 96.0% confidence",
    correct: true,
    note: "Grad-CAM locks tightly onto the bright ring-enhancing lesion.",
    mri: "/images/projects/glioma_hgg_001_mri.png",
    overlay: "/images/projects/glioma_hgg_001_overlay.png",
    lime: "/images/projects/glioma_hgg_001_lime.png",
  },
  {
    id: "lgg-326",
    label: "LGG · Patient 326",
    diagnosis: "Low-Grade Glioma (LGG)",
    prediction: "LGG · 94.9% confidence",
    correct: true,
    note: "Attention centers cleanly around the non-enhancing cystic tumor cavity.",
    mri: "/images/projects/glioma_lgg_326_mri.png",
    overlay: "/images/projects/glioma_lgg_326_overlay.png",
    lime: "/images/projects/glioma_lgg_326_lime.png",
  },
  {
    id: "lgg-328",
    label: "LGG · Patient 328",
    diagnosis: "Low-Grade Glioma (LGG)",
    prediction: "LGG · 94.7% confidence",
    correct: true,
    note: "Grad-CAM highlights the infiltrative low-grade tumor region.",
    mri: "/images/projects/glioma_lgg_328_mri.png",
    overlay: "/images/projects/glioma_lgg_328_overlay.png",
    lime: "/images/projects/glioma_lgg_328_lime.png",
  },
];

export interface SkillGroup {
  title: string;
  accent: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "LLM & Agent Systems",
    accent: "#818CF8",
    items: [
      "LangGraph",
      "LangChain",
      "Multi-Agent Systems",
      "Model Context Protocol (MCP)",
      "Gemini API",
      "OpenAI API",
      "Prompt Engineering",
    ],
  },
  {
    title: "RAG & Semantic Search",
    accent: "#22D3EE",
    items: [
      "FAISS",
      "Sentence-Transformers",
      "pgvector",
      "Vector Indexing",
      "Cosine Similarity",
      "NetworkX",
    ],
  },
  {
    title: "ML & Computer Vision",
    accent: "#38BDF8",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "YOLOv8",
      "SORT Tracking",
      "OpenCV",
      "Grad-CAM & LIME",
    ],
  },
  {
    title: "Backend & Data",
    accent: "#34D399",
    items: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "PostgreSQL",
      "SQLite",
      "Pandas",
      "NumPy",
      "OpenPyXL",
    ],
  },
  {
    title: "Languages",
    accent: "#F59E0B",
    items: ["Python", "SQL", "C", "Embedded C", "MATLAB"],
  },
  {
    title: "Engineering & Tools",
    accent: "#A78BFA",
    items: [
      "Docker Compose",
      "Git & GitHub",
      "pytest",
      "Gradio",
      "pdfplumber",
      "Google Cloud (GCP)",
      "LaTeX",
    ],
  },
];

export const PUBLICATION = {
  status: "Accepted · Springer",
  venue: "ICDECT-2026",
  venueFull:
    "7th International Conference on Data Engineering and Communication Technology",
  date: "13–14 Nov 2026",
  location: "Hyderabad, India",
  title:
    "Mini-Kubernetes: Lightweight Resource-Aware Container Orchestration for Edge Devices",
  summary:
    "Designed a lightweight, resource-aware container orchestration system tailored for constrained edge hardware where standard Kubernetes introduces prohibitive memory and scheduling overhead. Presented at ICDECT-2026 and accepted for publication by Springer.",
  highlights: [
    "Targets resource-constrained edge devices where full Kubernetes control planes are too heavy.",
    "Uses resource-aware scheduling to place and manage containerized workloads efficiently.",
    "Presented at ICDECT-2026 (BVRIT Hyderabad) with an official Certificate of Appreciation.",
  ],
  certificateImage: "/images/certs/icdect-2026-paper.jpg",
};

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  meta: string;
  image: string;
  verifyUrl?: string;
}

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: "iict-ai-readiness",
    title: "Specialisation Course on AI Readiness",
    issuer: "IICT & AI Skills House · Google & YouTube",
    date: "Nov 2026",
    credentialId: "IICT-31052622963",
    meta: "Ministry of Information and Broadcasting, Govt. of India",
    image: "/images/certs/iict-ai-readiness.jpg",
  },
  {
    id: "google-prompting",
    title: "Google Prompting Essentials",
    issuer: "Google · Coursera",
    date: "Jun 2026",
    meta: "4-course specialization",
    image: "/images/certs/google-prompting-essentials.jpg",
    verifyUrl: "https://coursera.org/verify/specialization/ELU4LWQNBAKK",
  },
  {
    id: "google-ai",
    title: "Google AI Essentials",
    issuer: "Google · Coursera",
    date: "Jun 2026",
    meta: "5-course specialization",
    image: "/images/certs/google-ai-essentials.jpg",
    verifyUrl: "https://coursera.org/verify/specialization/7JI2JRTF9HGM",
  },
  {
    id: "ibm-ml",
    title: "Machine Learning with Python",
    issuer: "IBM · Cognitive Class",
    date: "Jul 2025",
    credentialId: "ML0101EN",
    meta: "IBM Developer Skills Network",
    image: "/images/certs/ibm-ml-python.jpg",
    verifyUrl:
      "https://courses.cognitiveclass.ai/certificates/0507f13aecfb4a33bb2d41f63fd918ad",
  },
];
