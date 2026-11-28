export type Project = {
  title: string;
  description: string;
  tags: string[];
  live?: string;
  source?: string;
  year: string;
  accent: string;
};

// ─────────────────────────────────────────────────────────────
// SELECTED WORK — case studies from your Business Analyst roles.
// `live`/`source` are optional; add a URL if a piece is public
// (e.g. a hosted dashboard or write-up you want linked in your resume).
// ─────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    title: "ML Platform Cost & Feasibility",
    description:
      "Evaluated 50+ cloud services across AWS, Azure and GCP to define scalable infrastructure, deployment and cost strategies for an enterprise platform.",
    tags: ["AWS", "Azure", "GCP", "Cloud Cost"],
    year: "2025",
    accent: "#6b4dff",
  },
  {
    title: "ML Storage Platform Study",
    description:
      "Benchmarked enterprise storage platforms on deployment, pricing, integration, security and operational fit to support data and model-serving decisions.",
    tags: ["Competitive Analysis", "Architecture", "Data Platforms"],
    year: "2025",
    accent: "#ff5c8a",
  },
  {
    title: "Secure Cloud Architecture",
    description:
      "Researched distributed storage technologies and security constraints to shape a resilient, auditable cloud architecture for sensitive business workloads.",
    tags: ["Security", "Distributed Systems", "Architecture"],
    year: "2025",
    accent: "#4fd1ff",
  },
  {
    title: "ML Product Requirements & Validation",
    description:
      "Authored 100+ user stories, 250+ test cases and end-to-end functional documentation, aligning stakeholders, developers and QA around measurable acceptance criteria.",
    tags: ["User Stories", "Test Cases", "Acceptance Criteria"],
    year: "2025",
    accent: "#ffb020",
  },
  {
    title: "AI Workflow Process Design",
    description:
      "Mapped lead, sales, payment and team workflows end to end, defining process inputs, outputs, exceptions and integration points for scalable digital operations.",
    tags: ["Process Mapping", "Workflow Analysis", "Automation"],
    year: "2024",
    accent: "#6b4dff",
  },
];

// ─────────────────────────────────────────────────────────────
// EDIT ME: Your personal / side projects hosted on Vercel.
// `live` = the Vercel URL you'll put in your resume. `source` = GitHub.
// Add or remove entries freely.
// ─────────────────────────────────────────────────────────────
export const devProjects: Project[] = [
  {
    title: "LeadQonnect",
    description:
      "A Reddit-powered lead-finder that scans Reddit, X & LinkedIn, qualifies leads with Claude AI, and lets you reply, comment & DM from your own account — with campaigns, team seats, real-time alerts and an analytics dashboard.",
    tags: ["Next.js", "Claude AI", "Reddit API", "Analytics"],
    live: "https://leadqonnect.vercel.app/",
    source: "https://github.com/shubhamkapase07/leadqonnect",
    year: "2025",
    accent: "#6b4dff",
  },
  {
    title: "Empyrals — Income & Expense Analytics",
    description:
      "An income & expense management platform with advanced analytics — performance dashboards, investment portfolio tracking, tax-filing automation and multi-currency support.",
    tags: ["Analytics", "Dashboards", "Fintech", "Multi-Currency"],
    live: "https://empyrals-iem.vercel.app/",
    year: "2025",
    accent: "#4fd1ff",
  },
  {
    title: "Policy-Predilytics",
    description:
      "End-to-end MLOps pipeline predicting vehicle insurance cross-sell response. It ingests 381K MongoDB records, validates and transforms data, handles class imbalance, compares candidate and production models, and promotes better models to AWS S3.",
    tags: ["Python", "Random Forest", "MongoDB", "AWS S3", "Docker", "FastAPI", "GitHub Actions"],
    source: "https://github.com/shubhamkapase07/Policy.Predilytics",
    year: "2025",
    accent: "#ff5c8a",
  },
  {
    title: "Sentiment Analysis MLOps Pipeline",
    description:
      "Reproducible NLP pipeline using DVC stages, MLflow experiment tracking and a staged model registry. GitHub Actions runs training and tests, promotes approved versions to production, and exposes predictions with Flask metrics.",
    tags: ["DVC", "MLflow", "DagsHub", "Flask", "Docker", "Prometheus", "GitHub Actions"],
    source: "https://github.com/shubhamkapase07/Capstone",
    year: "2025",
    accent: "#4fd1ff",
  },
];

export type Milestone = {
  year: string;
  title: string; // e.g. degree / role
  place: string; // school / college / university / company name
  description: string;
  building: "school" | "college" | "university" | "work";
};

// ─────────────────────────────────────────────────────────────
// YOUR JOURNEY — oldest → newest. Each renders a 3D building.
// ─────────────────────────────────────────────────────────────
export const journey: Milestone[] = [
  {
    year: "2018",
    title: "SSC — 10th Grade",
    place: "St. Sebastian High School, Daund",
    description:
      "Scored 86.40%. Where the fascination with how things work — and how to make them better — began.",
    building: "school",
  },
  {
    year: "2020",
    title: "HSC — 12th, Science",
    place: "Sheth Jotiprasad Vidyalaya, Daund",
    description:
      "Scored 85.38% in the Science stream, setting up the move into technology and engineering.",
    building: "college",
  },
  {
    year: "2020 — 2024",
    title: "B.E. Information Technology",
    place: "GSMCOE, Balewadi · University of Pune",
    description:
      "Graduated with an 8.5 CGPA, blending engineering fundamentals with a growing love for turning requirements into products.",
    building: "university",
  },
  {
    year: "Dec 2024 — Aug 2025",
    title: "Business Analyst (Contractual)",
    place: "DataChain Nexus · UAE Client · Remote",
    description:
      "Drove cloud feasibility & cost analysis, competitive research, and 100+ user stories with 250+ test cases for an HRMS platform.",
    building: "work",
  },
  {
    year: "Mar 2025 — May 2025",
    title: "Web Developer",
    place: "iBase Electrosoft LLP · Onsite",
    description:
      "Built and enhanced responsive web interfaces, translated technical requirements into functional components, and performed debugging, troubleshooting, functional testing, and implementation improvements.",
    building: "work",
  },
];

// Roles the hero typewriter cycles through. First one shows first.
export const roles: string[] = [
  "MLOps Business Analyst",
  "AI Product Analyst",
  "ML Platform Analyst",
  "Model Governance Analyst",
  "Data & ML Analyst",
  "Product Analyst",
  "Process Optimizer",
];

export const skills: string[] = [
  "MLOps",
  "ML Lifecycle",
  "Model Registry",
  "Experiment Tracking",
  "Data Validation",
  "Data Pipelines",
  "Docker",
  "CI/CD",
  "GitHub Actions",
  "MLflow",
  "DVC",
  "Prometheus",
  "AWS",
  "MongoDB",
  "Business Analysis",
  "User Stories",
  "BRD / FRD / SRS",
  "Gap Analysis",
  "Process Mapping",
  "Test Case Design",
  "UAT",
  "SQL",
  "Python",
  "Tableau",
  "Cloud Cost Analysis",
];

// Drop your PDF at `public/resume.pdf` (or change this path).
export const resumeUrl = "/resume.pdf";

export const about = {
  name: "Shubham Kapase",
  role: "MLOps & AI Product Analyst",
  tagline:
    "I connect ML systems, cloud infrastructure and business goals — turning stakeholder needs into validated, reproducible and production-ready AI workflows.",
  email: "Shubhamkapase.96@gmail.com",
  phone: "+91 98341 90623",
  location: "Pune, India",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shubhamkapase07/" },
    { label: "GitHub", url: "https://github.com/shubhamkapase07" },
    { label: "Email", url: "mailto:Shubhamkapase.96@gmail.com" },
  ],
};
