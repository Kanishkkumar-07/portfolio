/**
 * Single Source of Truth for Portfolio Content
 * --------------------------------------------
 * Edit this file to update any text, project, link, skill, or certification.
 * Do not add phone numbers or home addresses here.
 *
 * Items marked with `TODO:` need your real link/file/value before final publish.
 */

export type ProjectCategory = "AI & Systems" | "Data Engineering";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year?: string;
  category: ProjectCategory;
  featured?: boolean;
  problem: string;
  built: string[];
  metrics?: string[];
  techStack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export const portfolio = {
  /**
   * TODO: Set this to your final Vercel domain after deployment
   * (e.g., "https://kanishkkumar.vercel.app").
   */
  siteUrl: "https://kanishk-portfolio.vercel.app",

  profile: {
    name: "Kanishk Kumar",
    monogram: "KK",
    headline: "Software Engineer building web backends, AI/RAG systems, and cloud services on GCP.",
    intro:
      "Final-year Computer Science Engineering undergraduate at VIT Chennai (CGPA 8.41/10) with internship experience shipping containerised RAG pipelines on GCP and cross-platform React Native applications.",
    availability: "Open to Software Engineering opportunities",
    location: "Coimbatore, Tamil Nadu",
    email: "kanishkkumar54@gmail.com",
    githubUrl: "https://github.com/Kanishkkumar-07",
    githubHandle: "Kanishkkumar-07",
    linkedinUrl: "https://www.linkedin.com/in/kanishk-kumar-77465b277/",
    linkedinLabel: "kanishk-kumar-77465b277",
    /**
     * TODO: Drop your chosen resume PDF into `public/resume.pdf`.
     * The "Download Resume" button links directly to this path.
     */
    resumeUrl: "/resume.pdf",
    resumeFileName: "Kanishk_Kumar_Resume.pdf",
  },

  about: {
    paragraphs: [
      "I am a final-year B.Tech Computer Science Engineering student at Vellore Institute of Technology, Chennai, focused on software engineering across web applications, backend APIs, applied AI/RAG systems, and cloud deployment on GCP.",
      "Across internships at Cloudside Technologies and Global Integra, I have worked on end-to-end engineering — from document intelligence pipelines backed by Qdrant and FastAPI microservices to role-based React Native mobile interfaces deployed on Android and iOS.",
      "I enjoy turning prototypes into containerised, observable services using Docker, FastAPI, Next.js, and GCP, paying close attention to retrieval quality, data integrity, and real-time performance.",
    ],
    facts: [
      { label: "Degree", value: "B.Tech CSE, VIT Chennai" },
      { label: "CGPA", value: "8.41 / 10" },
      { label: "Internships", value: "2 (RAG & React Native)" },
      { label: "Focus", value: "Web, Backend, AI/RAG, GCP" },
    ],
  },

  experience: [
    {
      id: "cloudside",
      role: "Software Engineering Intern",
      company: "Cloudside Technologies",
      period: "June 2026 – July 2026",
      summary:
        "Engineered production document intelligence and retrieval workflows on Google Cloud Platform.",
      highlights: [
        "Engineered end-to-end document intelligence pipelines using RAG, semantic chunking, and vector embeddings on GCP for natural language querying over large unstructured document corpora.",
        "Built RESTful APIs with FastAPI and containerised microservices with Docker, integrating persistent Qdrant vector storage to improve retrieval reliability and reduce query latency.",
        "Applied NLP and prompt engineering to ground LLM responses in retrieved document context across diverse query types and multi-format ingestion workflows, reducing hallucinations.",
      ],
      tags: ["RAG", "GCP", "FastAPI", "Docker", "Qdrant", "Prompt Engineering"],
    },
    {
      id: "global-integra",
      role: "Application Development Intern",
      company: "Global Integra",
      period: "June 2025 – July 2025",
      summary:
        "Built cross-platform mobile features for internal room allocation and staff management.",
      highlights: [
        "Developed a cross-platform mobile application for internal room allocation and staff management using React Native and Expo Router, deployed across Android and iOS for multi-role users.",
        "Designed a responsive, role-based UI with Tailwind CSS and implemented deep linking and modular navigation flows for a maintainable codebase.",
      ],
      tags: ["React Native", "Expo Router", "Tailwind CSS", "Android", "iOS"],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "clauseiq",
      title: "ClauseIQ",
      subtitle: "Legal Document Q&A Application",
      year: "2026",
      category: "AI & Systems",
      featured: true,
      problem:
        "Navigating dense Terms & Conditions and legal policy documents manually is slow, and naive cosine-similarity RAG often misses exact clauses or hallucinates unsupported claims.",
      built: [
        "Built an end-to-end RAG pipeline with PDF-to-Markdown parsing, structure-aware chunking, and 3072-dimensional Gemini vector embeddings stored in Qdrant.",
        "Implemented hybrid retrieval combining dense vector search with BM25 lexical search via Reciprocal Rank Fusion, followed by cross-encoder reranking to improve precision over pure cosine-similarity search.",
        "Integrated the Gemini API with grounding prompts for citation-backed answers exposed through FastAPI REST APIs and a Next.js frontend; containerised with Docker and deployed on GCP with persistent vector storage.",
      ],
      metrics: ["3072-dim Gemini embeddings", "Hybrid BM25 + dense RRF", "Cross-encoder reranking"],
      techStack: ["Python", "FastAPI", "Next.js", "Gemini API", "Qdrant", "Docker", "GCP"],
      // TODO: Add GitHub repository URL and live demo URL
      githubUrl: null,
      demoUrl: null,
    },
    {
      id: "netguard-ids",
      title: "NetGuard IDS",
      subtitle: "Real-Time Network Intrusion Detection System",
      category: "AI & Systems",
      featured: true,
      problem:
        "Detecting DoS, port scan, and brute-force attacks in real time on imbalanced network traffic (2.83M-row CIC-IDS2017) caused the default filter to miss 99% of port scans and 80% of brute-force attacks.",
      built: [
        "Designed a two-stage hybrid ML pipeline combining an Isolation Forest anomaly filter with an XGBoost multiclass classifier over the 2.83M-row CIC-IDS2017 dataset.",
        // TODO: Insert the exact recall percentage (omitted in the source PDF line: "achieving recall at a 0.12% false-positive rate").
        "Replaced binary thresholding with continuous decision-score buffering to address recall failure while maintaining a 0.12% false-positive rate.",
        "Resolved class imbalance and memory constraints with weighted loss gradients instead of SMOTE, avoiding a 9.2M-row synthetic data blow-up while preserving classification boundaries.",
        "Built a dual-engine ingestion layer (NFStream/Scapy) streaming live predictions to a React dashboard via WebSockets; containerised with Docker behind Nginx/Gunicorn with SSL termination.",
      ],
      metrics: ["2.83M-row dataset", "0.12% false-positive rate", "Avoided 9.2M-row SMOTE blow-up"],
      techStack: ["FastAPI", "XGBoost", "Isolation Forest", "NFStream", "Scapy", "WebSockets", "React", "Docker", "Nginx"],
      // TODO: Add GitHub repository URL and live demo URL
      githubUrl: null,
      demoUrl: null,
    },
    {
      id: "emotion-recognition-hci",
      title: "Real-Time Emotion Recognition & HCI System",
      subtitle: "Computer Vision & Facial Expression Pipeline",
      year: "2026",
      category: "AI & Systems",
      problem:
        "Running accurate multi-class facial expression recognition on live video feeds is sensitive to head scale/pose variance and CPU inference bottlenecks.",
      built: [
        "Trained a 4-layer CNN baseline on 35,887 FER-2013 images across 7 canonical facial expressions, reaching 63.2% baseline test accuracy over 50 epochs.",
        "Integrated a VGG-Face neural network backbone via DeepFace to raise classification accuracy to >80% while using frame-skipped CPU inference to maintain a smooth 30 FPS video feed.",
        "Engineered OpenCV preprocessing and MediaPipe 3D Face Mesh extraction (468 vertices) with Procrustes Analysis for scale-invariant face tracking and normalized tensor scaling.",
      ],
      metrics: ["35,887 FER-2013 images", ">80% accuracy (VGG-Face)", "30 FPS CPU video feed"],
      techStack: ["Python", "TensorFlow", "OpenCV", "DeepFace", "MediaPipe", "CNN"],
      // TODO: Add GitHub repository URL and live demo URL
      githubUrl: null,
      demoUrl: null,
    },
    {
      id: "nyc-taxi-pipeline",
      title: "NYC Taxi Data Engineering & Analytics Pipeline",
      subtitle: "Medallion Architecture ETL & BI Marts",
      year: "2026",
      category: "Data Engineering",
      problem:
        "Raw trip datasets at multi-million-row scale contain schema inconsistencies and invalid records that degrade downstream reporting accuracy.",
      built: [
        "Built a local Medallion Architecture ETL pipeline processing 3.47M+ NYC TLC trips with PySpark and Delta Lake, modelling data into a star schema with 1 fact and 4 dimension tables.",
        "Implemented schema standardization, SHA-256 deterministic record IDs, and data-quality validation that quarantined 144 anomalous records for auditability.",
        "Created 5 Gold analytical tables/marts with 100% trip-count reconciliation and built SQL, Power BI, and Tableau dashboards covering demand, tipping, payment patterns, and airport revenue.",
      ],
      metrics: ["3.47M+ TLC trips", "144 anomalies quarantined", "100% trip-count reconciliation"],
      techStack: ["PySpark", "Delta Lake", "SQL", "Power BI", "Tableau"],
      // TODO: Add GitHub repository URL and live demo URL
      githubUrl: null,
      demoUrl: null,
    },
    {
      id: "retail-sales-margin",
      title: "Retail Sales & Profit Margin Optimization",
      subtitle: "Transaction Audit & Executive Dashboard",
      category: "Data Engineering",
      problem:
        "Unmonitored discounting across multi-region retail transactions obscured loss-making sales and squeezed profit margins.",
      built: [
        "Consolidated and standardized 51,290 multi-region retail transactions across 4 years using SQL and Power Query to audit sales, discount, shipping, and profit metrics.",
        "Isolated 12,544 loss-making transactions (24.5%) and identified a negative correlation (−0.32) between higher discounts (up to 85%) and profit.",
        "Built a dynamic Power BI executive dashboard with discount-bracket and regional drill-downs to flag high-discount sub-categories for pricing review.",
      ],
      metrics: ["51,290 transactions audited", "24.5% loss-making isolated", "−0.32 discount-profit correlation"],
      techStack: ["SQL", "Excel", "Power Query", "Power BI"],
      // TODO: Add GitHub repository URL and live demo URL
      githubUrl: null,
      demoUrl: null,
    },
  ] satisfies ProjectItem[],

  skills: [
    {
      title: "Languages",
      items: ["Python", "Java", "C/C++", "JavaScript", "SQL", "R", "HTML", "CSS"],
    },
    {
      title: "Backend & APIs",
      items: ["FastAPI", "REST APIs", "WebSockets", "Node.js", "Express.js", "Nginx", "Gunicorn"],
    },
    {
      title: "Frontend & Mobile",
      items: ["React.js", "Next.js", "React Native", "Expo Router", "Tailwind CSS"],
    },
    {
      title: "Cloud & DevOps",
      items: ["Docker", "GCP (Cloud Run, Compute Engine, Artifact Registry)", "Vercel"],
    },
    {
      title: "AI, Retrieval & ML",
      items: [
        "RAG Pipelines",
        "Hybrid Search",
        "Reciprocal Rank Fusion",
        "Cross-Encoder Reranking",
        "Prompt Engineering",
        "Qdrant",
        "FAISS (HNSW)",
        "Sentence-BERT",
        "Gemini Embeddings",
        "TensorFlow",
        "OpenCV",
        "MediaPipe",
        "Scikit-learn",
        "XGBoost",
        "Gaussian Mixture Models",
        "NLP",
      ],
    },
    {
      title: "Data Engineering & Analytics",
      items: [
        "PySpark",
        "Delta Lake",
        "Medallion Architecture",
        "ETL Pipelines",
        "Power BI",
        "Tableau",
        "Google Analytics",
        "Excel",
        "Power Query",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Exploratory Data Analysis",
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      institution: "Vellore Institute of Technology, Chennai",
      degree: "Bachelor of Technology — Computer Science Engineering",
      period: "August 2023 – August 2027",
      score: "CGPA: 8.41 / 10",
    },
    {
      institution: "Suguna PIP School",
      degree: "CBSE (Higher Secondary)",
      period: "April 2021 – April 2023",
      score: "92.6%",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      title: "Introduction to Cybersecurity Tools & Cyber Attacks",
      issuer: "IBM",
      date: "April 2024",
    },
    {
      title: "Goethe-Zentrum German Language Certificate (B1 Level)",
      issuer: "Goethe-Zentrum",
      date: "August 2022",
    },
  ] satisfies CertificationItem[],

  languages: [
    { name: "English", proficiency: "Fluent" },
    { name: "German", proficiency: "Intermediate (B1)" },
  ] satisfies LanguageItem[],

  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
