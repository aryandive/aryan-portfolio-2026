export type ProjectCategory =
  | "CLOUD"
  | "HARDWARE"
  | "WEB"
  | "SOCIAL"
  | "AI"
  | "DEVOPS";

export type PortfolioProject = {
  id: string;
  title: string;
  slug: string;
  badge: string;
  categories: ProjectCategory[];
  summary: string;
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
};

export type DbProjectRow = {
  id: number;
  title: string;
  slug: string;
  category: "HARDWARE" | "CLOUD";
  summary: string;
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  createdAt: Date | null;
};

type ProjectOverlay = {
  title?: string;
  badge: string;
  categories: ProjectCategory[];
  summary?: string;
  techStack?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
};

const DB_PROJECT_OVERLAYS: Record<string, ProjectOverlay> = {
  "esp32-aquarium-monitor": {
    badge: "HARDWARE & ECE",
    categories: ["HARDWARE"],
    summary:
      "Embedded C++ system on ESP32 using FreeRTOS for real-time water quality telemetry and deterministic chemical dosing.",
    techStack: ["C++", "ESP32", "FreeRTOS", "IoT"],
    githubUrl: "https://github.com/aryandive",
    liveUrl: null,
  },
  syncflowstate: {
    title: "SyncFlowState",
    badge: "CLOUD & SAAS",
    categories: ["CLOUD"],
    summary:
      "Live production task- and time-management SaaS platform featuring multi-tenant workspace isolation, PostgreSQL Row-Level Security (RLS), and end-to-end auth.",
    techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: "https://www.syncflowstate.com/",
  },
  "youtube-visualizer": {
    title: "YouTube Transcript & Analytics Visualizer",
    badge: "AI & DATA",
    categories: ["AI", "CLOUD"],
    summary:
      "Asynchronous FastAPI backend that ingests, parses, and transforms raw YouTube transcripts and metadata into structured analytical visualizations with response caching.",
    techStack: ["Python", "FastAPI", "AsyncIO", "PostgreSQL"],
    githubUrl: "https://github.com/aryandive/youtube-transcribe-visualize",
    liveUrl: null,
  },
  "agri-ai": {
    title: "Agri-AI",
    badge: "SOCIAL IMPACT",
    categories: ["SOCIAL", "AI"],
    summary:
      "Multi-modal crop disease detection and recommendation engine processing plant imagery via OpenRouter vision models with strict JSON schema validation.",
    techStack: ["Python", "OpenRouter API", "JSON Schema", "Next.js"],
    githubUrl: "https://github.com/aryandive/agri-ai",
    liveUrl: null,
  },
};

const SUPPLEMENTAL_PROJECTS: PortfolioProject[] = [
  {
    id: "catalog-the-raft",
    title: "The Raft",
    slug: "the-raft",
    badge: "CLOUD & SAAS",
    categories: ["CLOUD", "SOCIAL"],
    summary:
      "Modular full-stack mental resilience platform featuring interactive practice modules, progress state tracking, and automated GitHub Actions CI/CD workflows.",
    techStack: ["Next.js", "React", "TypeScript", "GitHub Actions"],
    githubUrl: "https://github.com/aryandive/Raft",
    liveUrl: "https://raft-drab.vercel.app/",
  },
  {
    id: "catalog-synthgraph",
    title: "SYNTHGRAPH",
    slug: "synthgraph",
    badge: "WEB DEVELOPMENT",
    categories: ["WEB"],
    summary:
      "Agentic AI & Backend Systems Studio — interactive Three.js GLSL node graph architecture paired with GSAP motion choreography and Lenis smooth scroll.",
    techStack: ["Astro", "Three.js", "GLSL", "GSAP", "Lenis"],
    githubUrl: null,
    liveUrl: "https://synthgraph.vercel.app/",
  },
  {
    id: "catalog-veridian",
    title: "VERIDIAN",
    slug: "veridian",
    badge: "WEB DEVELOPMENT",
    categories: ["WEB"],
    summary:
      "Institutional Fintech & 3D Treasury Concept — Swiss editorial grid paired with an interactive Three.js 3D metallic card shader.",
    techStack: ["Astro", "Three.js", "WebGL", "Swiss Editorial"],
    githubUrl: null,
    liveUrl: "https://veridian-three-bay.vercel.app/",
  },
  {
    id: "catalog-maison-verron",
    title: "MAISON VERRON",
    slug: "maison-verron",
    badge: "WEB DEVELOPMENT",
    categories: ["WEB"],
    summary:
      "Luxury Outerwear Editorial Concept — custom GLSL leather surface shader with high-contrast monochrome editorial pacing.",
    techStack: ["Astro", "Three.js", "Custom GLSL", "Editorial"],
    githubUrl: null,
    liveUrl: "https://maison-verron.vercel.app/",
  },
  {
    id: "catalog-aryan-dive-hub",
    title: "ARYAN DIVE HUB",
    slug: "aryan-dive-hub",
    badge: "WEB DEVELOPMENT",
    categories: ["WEB"],
    summary:
      "Executive personal branding & client routing hub connecting independent contracting, flagship studio builds, and technical intake.",
    techStack: ["Next.js", "TypeScript", "Client Routing"],
    githubUrl: null,
    liveUrl: "https://YOUR-HUB-URL.vercel.app",
  },
  {
    id: "catalog-complete-ds-ml-nlp",
    title: "Complete Data Science with ML & NLP",
    slug: "complete-data-science-ml-nlp",
    badge: "AI & DATA",
    categories: ["AI"],
    summary:
      "End-to-end data science, classical machine learning, deep learning, and natural language processing implementations and notebooks.",
    techStack: ["Python", "Scikit-Learn", "NLP", "Deep Learning"],
    githubUrl:
      "https://github.com/aryandive/Complete-Data-Science-With-Machine-Learning-And-NLP-AryanDive",
    liveUrl: null,
  },
  {
    id: "catalog-docker-for-mlops",
    title: "DockerForMLOps",
    slug: "docker-for-mlops",
    badge: "DEVOPS",
    categories: ["DEVOPS"],
    summary:
      "Containerized MLOps workflows covering multi-stage Docker builds, reproducible model serving environments, and CI/CD deployment patterns.",
    techStack: ["Docker", "MLOps", "CI/CD", "Linux", "Python"],
    githubUrl: "https://github.com/aryandive/DockerForMLOps",
    liveUrl: null,
  },
];

export function parseCategoryFilter(
  raw: string | undefined
): ProjectCategory | undefined {
  if (!raw) return undefined;
  const normalized = raw.trim().toUpperCase();
  const valid: ProjectCategory[] = [
    "CLOUD",
    "HARDWARE",
    "WEB",
    "SOCIAL",
    "AI",
    "DEVOPS",
  ];
  return valid.find((item) => item === normalized);
}

export function buildPortfolioProjects(
  dbRows: DbProjectRow[],
  filter?: ProjectCategory
): PortfolioProject[] {
  const fromDb: PortfolioProject[] = dbRows.map((row) => {
    const overlay = DB_PROJECT_OVERLAYS[row.slug];
    return {
      id: `db-${row.id}`,
      title: overlay?.title ?? row.title,
      slug: row.slug,
      badge:
        overlay?.badge ??
        (row.category === "HARDWARE" ? "HARDWARE & ECE" : "CLOUD & SAAS"),
      categories: overlay?.categories ?? [row.category],
      summary: overlay?.summary ?? row.summary,
      techStack: overlay?.techStack ?? row.techStack,
      githubUrl: row.githubUrl ?? overlay?.githubUrl ?? null,
      liveUrl: row.liveUrl ?? overlay?.liveUrl ?? null,
    };
  });

  const existingSlugs = new Set(fromDb.map((p) => p.slug));
  const merged = [
    ...fromDb,
    ...SUPPLEMENTAL_PROJECTS.filter((p) => !existingSlugs.has(p.slug)),
  ];

  if (!filter) return merged;
  return merged.filter((project) => project.categories.includes(filter));
}
