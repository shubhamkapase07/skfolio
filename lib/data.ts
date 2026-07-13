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
    title: "Multi-Cloud Cost & Feasibility Analysis",
    description:
      "Analyzed 50+ services across AWS, Azure & GCP to define scalable, cost-effective deployment strategies.",
    tags: ["AWS", "Azure", "GCP", "Cost Optimization"],
    year: "2025",
    accent: "#6b4dff",
  },
  {
    title: "Enterprise Storage Competitive Study",
    description:
      "Benchmarked 8+ platforms — Citrix, CloudFuze, Snowflake, Egnyte & more — on pricing, features and deployment.",
    tags: ["Market Research", "Competitive Analysis"],
    year: "2025",
    accent: "#ff5c8a",
  },
  {
    title: "Secure Cloud Storage Architecture",
    description:
      "Researched Hyperledger Fabric, IPFS & OpenZFS to shape a secure, distributed cloud-storage platform.",
    tags: ["Blockchain", "IPFS", "Architecture"],
    year: "2025",
    accent: "#4fd1ff",
  },
  {
    title: "HRMS Platform Documentation",
    description:
      "Authored 100+ user stories, 250+ test cases and full functional docs, aligning stakeholders, devs & QA.",
    tags: ["User Stories", "Test Cases", "UAT"],
    year: "2025",
    accent: "#ffb020",
  },
  {
    title: "OSL Strategy Funnels",
    description:
      "Designed business workflows for lead-gen, sales, payment and team-management funnels, end to end.",
    tags: ["Process Mapping", "Workflows"],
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
  // ── Mock projects — replace with your real analyst tools/dashboards ──
  {
    title: "Sales KPI Dashboard",
    description:
      "An interactive Tableau dashboard that turns raw sales data into KPI trends, cohort views and forecasts for faster decisions.",
    tags: ["Tableau", "SQL", "Dashboards"],
    live: "https://your-dashboard.vercel.app",
    source: "https://github.com/yourname/kpi-dashboard",
    year: "2024",
    accent: "#ff5c8a",
  },
  {
    title: "Market Research Automator",
    description:
      "A Python tool that scrapes competitor pricing & features, then generates a comparison report with charts and insights.",
    tags: ["Python", "Web Scraping", "Analytics"],
    live: "https://your-research-tool.vercel.app",
    source: "https://github.com/yourname/market-research",
    year: "2023",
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
    year: "Jun 2024 — Present",
    title: "Founder & Freelance Consultant",
    place: "PP Freelance",
    description:
      "Business analysis, documentation and consulting for startups across SaaS, marketing and digital products — from proposals to process maps.",
    building: "work",
  },
  {
    year: "Dec 2024 — Aug 2025",
    title: "Business Analyst",
    place: "DataChain Nexus · UAE Client (Remote)",
    description:
      "Drove cloud feasibility & cost analysis, competitive research, and 100+ user stories with 250+ test cases for an HRMS platform.",
    building: "work",
  },
];

// Roles the hero typewriter cycles through. First one shows first.
export const roles: string[] = [
  "Business Analyst",
  "Product Analyst",
  "Market Researcher",
  "Data Storyteller",
  "Freelance Consultant",
  "Problem Solver",
  "Process Optimizer",
  "Hobby Developer",
];

export const skills: string[] = [
  "Business Analysis",
  "User Stories",
  "BRD / FRD / SRS",
  "Gap Analysis",
  "Process Mapping",
  "Market Research",
  "Competitive Analysis",
  "Test Case Design",
  "UAT",
  "SQL",
  "Excel",
  "Python",
  "Tableau",
  "Google Analytics",
  "AWS",
  "Cloud Cost Optimization",
  "Data Visualization",
  "KPI Analysis",
];

// Drop your PDF at `public/resume.pdf` (or change this path).
export const resumeUrl = "/resume.pdf";

export const about = {
  name: "Shubham Kapase",
  role: "Business Analyst",
  tagline:
    "I turn complex business needs into clear user stories, sharp market research and data-driven decisions — across SaaS and cloud platforms.",
  email: "Shubhamkapase.96@gmail.com",
  phone: "+91 98341 90623",
  location: "Pune, India",
  // EDIT ME: paste your real LinkedIn & GitHub URLs.
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com/in/yourname" },
    { label: "GitHub", url: "https://github.com/yourname" },
    { label: "Email", url: "mailto:Shubhamkapase.96@gmail.com" },
  ],
};
