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
// SELECTED WORK — analysis and delivery experience from your Business Analyst role.
// `live`/`source` are optional; add a URL if a piece is public
// (e.g. a hosted dashboard or write-up you want linked in your resume).
// ─────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    title: "Cloud Service Feasibility",
    description:
      "Analyzed 50+ services across AWS, Azure and GCP to assess infrastructure options, feasibility and cost.",
    tags: ["AWS", "Azure", "GCP", "Cloud Cost Analysis"],
    year: "2025",
    accent: "#6b4dff",
  },
  {
    title: "Data Platform & Storage Research",
    description:
      "Compared 8+ platforms, including Snowflake, and researched Hyperledger Fabric, IPFS and OpenZFS to inform cloud-storage architecture discussions.",
    tags: ["Snowflake", "Platform Research", "Cloud Storage"],
    year: "2025",
    accent: "#ff5c8a",
  },
  {
    title: "Requirements, Testing & UAT",
    description:
      "Authored 100+ user stories and acceptance criteria, designed 250+ test cases, and supported UAT with developers and QA for an HRMS platform.",
    tags: ["Requirements", "Test Cases", "UAT"],
    year: "2025",
    accent: "#4fd1ff",
  },
  {
    title: "Business Workflow Analysis",
    description:
      "Created workflows for lead generation, sales, payments and team management for OSL Strategy.",
    tags: ["Workflow Analysis", "Process Mapping", "Documentation"],
    year: "2024",
    accent: "#ffb020",
  },
];

// ─────────────────────────────────────────────────────────────
// EDIT ME: Your personal / side projects hosted on Vercel.
// `live` = the Vercel URL you'll put in your resume. `source` = GitHub.
// Add or remove entries freely.
// ─────────────────────────────────────────────────────────────
export const devProjects: Project[] = [
  {
    title: "Policy-Predilytics",
    description:
      "Course-based vehicle-insurance pipeline for ~381K MongoDB records, with modular ingestion, validation, transformation, training and evaluation. Used SMOTEENN and a champion-challenger F1 check; stored models in S3, served predictions with FastAPI and Docker, and deployed to ECR/EKS with GitHub Actions tests.",
    tags: ["Python", "MongoDB", "AWS S3", "FastAPI", "Docker", "ECR", "EKS"],
    source: "https://github.com/shubhamkapase07/Policy.Predilytics",
    year: "2025",
    accent: "#ff5c8a",
  },
  {
    title: "Empyrals — Income & Expense Analytics",
    description:
      "Contributed to 6+ modules spanning income and expenses, portfolio, tax reporting, multi-currency and analytics. The platform includes authentication, REST APIs and deployment.",
    tags: ["Analytics", "REST APIs", "Fintech", "Multi-Currency"],
    live: "https://empyrals-iem.vercel.app/",
    year: "2025",
    accent: "#4fd1ff",
  },
  {
    title: "Kubernetes & Observability Lab",
    description:
      "Deployed Flask apps on Minikube with Kubernetes Deployments, Services, replicas and resource limits. Installed Prometheus and Grafana with Helm and built a custom metrics endpoint using simulated data.",
    tags: ["Kubernetes", "Minikube", "Helm", "Prometheus", "Grafana"],
    year: "2025",
    accent: "#6b4dff",
  },
  {
    title: "Sentiment Analysis MLOps Pipeline",
    description:
      "Guided capstone with a reproducible DVC pipeline, MLflow experiment tracking on DagsHub, and model-registry promotion. Added GitHub Actions model and Flask tests, Docker, Prometheus metrics, and AWS S3/ECR/EKS deployment.",
    tags: ["DVC", "MLflow", "DagsHub", "Docker", "GitHub Actions", "AWS"],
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
    title: "Business Analyst (Contract, Remote)",
    place: "DataChain Nexus · UAE Client · Remote",
    description:
      "Gathered requirements, authored 100+ user stories and 250+ test cases, supported UAT, and analyzed 50+ cloud services across AWS, Azure and GCP.",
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
  "Data Engineer",
  "Analytics Engineer",
  "Cloud Data Engineer",
  "Data Platform Engineer",
  "MLOps Engineer",
];

export const skills: string[] = [
  "SQL (MySQL)",
  "Python",
  "Pandas",
  "Apache Airflow",
  "Snowflake",
  "Apache Spark",
  "Hive",
  "Kafka",
  "AWS Glue",
  "Athena",
  "Redshift",
  "MongoDB",
  "Data Pipelines",
  "Data Integration",
  "Data Transformation",
  "Data Quality",
  "AWS S3",
  "AWS ECR & EKS",
  "Docker",
  "Kubernetes",
  "Helm",
  "GitHub Actions",
  "MLflow",
  "DVC",
  "DagsHub",
  "Prometheus & Grafana",
  "FastAPI & Flask",
  "Power BI",
  "Tableau",
  "Excel & Google Sheets",
  "Azure & GCP",
  "Requirements & UAT",
];

// Drop your PDF at `public/resume.pdf` (or change this path).
export const resumeUrl = "/resume.pdf";

export const about = {
  name: "Shubham Kapase",
  role: "Entry-level Data Engineer",
  tagline:
    "Entry-level Data Engineer with a B.E. in Information Technology, building data pipelines with Python, SQL and cloud tools. MLOps and DevOps are complementary strengths.",
  email: "Shubhamkapase.96@gmail.com",
  phone: "+91 98341 90623",
  location: "Pune, India",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shubhamkapase07/" },
    { label: "GitHub", url: "https://github.com/shubhamkapase07" },
    { label: "Email", url: "mailto:Shubhamkapase.96@gmail.com" },
  ],
};
