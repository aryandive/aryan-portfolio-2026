type TimelineNode = {
  hash: string;
  timeframe: string;
  phase: "ORIGIN" | "BUILD" | "WORK" | "ACTIVE" | "FUTURE";
  branch: string;
  title: string;
  subtitle: string;
  details: string[];
  artifacts: string[];
  isDraft?: boolean;
};

const TIMELINE_NODES: TimelineNode[] = [
  {
    hash: "0x01_2023",
    timeframe: "2023.08 -> 2024.04",
    phase: "ORIGIN",
    branch: "branch://ece-silicon",
    title: "B.E. Electronics & Computer Engineering — Bare-Metal Foundations",
    subtitle: "Modern College of Engineering, Pune (Aug 2023 – Jun 2027)",
    details: [
      "Started programming close to the metal: C/C++, pointers, memory models, and digital logic fundamentals.",
      "Tinkered with Arduino/ESP32 microcontrollers, breadboard prototyping, and real-time FreeRTOS task loops (ESP32 Aquarium Monitor).",
      "[DRAFT // INSERT EXACT 2023 MILESTONES: early hardware builds, coursework, or competitions]",
    ],
    artifacts: ["C/C++", "ESP32", "FreeRTOS", "Linux"],
    isDraft: true,
  },
  {
    hash: "0x02_2024",
    timeframe: "2024.05 -> 2025.10",
    phase: "BUILD",
    branch: "branch://fullstack-systems",
    title: "Web Systems, Relational Schemas & Hackathon Shipping",
    subtitle: "Transition from Embedded Logic to Full-Stack TypeScript & Python",
    details: [
      "Built end-to-end full-stack applications with Next.js App Router, TypeScript, React, Tailwind CSS, and PostgreSQL.",
      "Shipped The Raft (mental resilience platform + GitHub Actions CI/CD) and Agri-AI (OpenRouter multi-modal crop diagnostics with strict JSON schema validation).",
      "[DRAFT // INSERT EXACT 2024–2025 MILESTONES: hackathons, open-source commits, core breakthroughs]",
    ],
    artifacts: ["Next.js", "TypeScript", "PostgreSQL", "GitHub Actions"],
    isDraft: true,
  },
  {
    hash: "0x03_2025",
    timeframe: "2025.11 -> 2026.11",
    phase: "WORK",
    branch: "tag://ps-infotech-prod",
    title: "Full-Stack Software Engineer @ PS Infotech",
    subtitle: "Production SaaS, FastAPI Backends & Relational Data Integrity",
    details: [
      "Architected and delivered end-to-end production web apps using Next.js, React, TypeScript, and Python/FastAPI.",
      "Designed normalized PostgreSQL schemas, strict I/O validation, and Row-Level Security (RLS) multi-tenant isolation (SyncFlowState).",
      "Engineered asynchronous FastAPI ingestion pipelines (YouTube Transcript Visualizer) and containerized MLOps workflows (DockerForMLOps).",
    ],
    artifacts: ["FastAPI", "Supabase/RLS", "Docker", "REST APIs"],
  },
  {
    hash: "0x04_NOW",
    timeframe: "2026.CURRENT",
    phase: "ACTIVE",
    branch: "HEAD -> main",
    title: "Agentic AI Pipelines, WebGL Flagships & Independent Contracting",
    subtitle: "Current Engineering Focus & Studio Execution",
    details: [
      "Building structured LLM inference workflows (OpenRouter, JSON Schema validation, n8n automation) and ML/NLP systems.",
      "Shipping high-craft WebGL & Astro flagships (SYNTHGRAPH, VERIDIAN, MAISON VERRON) alongside full-stack Next.js/FastAPI builds.",
      "[DRAFT // ADD CURRENT LEARNING FOCUS: exact papers, tools, or active builds in progress]",
    ],
    artifacts: ["Agentic AI", "Three.js/GLSL", "Astro", "n8n"],
    isDraft: true,
  },
  {
    hash: "0x05_NEXT",
    timeframe: "2027+ // HORIZON",
    phase: "FUTURE",
    branch: "origin/roadmap",
    title: "Distributed AI Infrastructure, Production MLOps & Hardware-Cloud Convergence",
    subtitle: "Next Trajectory — Post-Grad & Studio Scale",
    details: [
      "Scaling containerized MLOps pipelines, deterministic multi-agent orchestration, and low-latency edge-to-cloud telemetry.",
      "Expanding independent studio & agency partnerships while completing B.E. in Electronics & Computer Engineering (Jun 2027).",
      "[DRAFT // DEFINE YOUR 2027+ TARGETS: target roles, products, or research areas]",
    ],
    artifacts: ["MLOps", "Distributed Systems", "Edge AI", "Studio Scale"],
    isDraft: true,
  },
];

export default function EngineeringTimeline() {
  return (
    <section
      aria-labelledby="timeline-heading"
      className="mt-20 border-t border-zinc-800 pt-14"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-white text-lg">&gt;</span>
          <h2
            id="timeline-heading"
            className="text-2xl font-bold text-white tracking-tight"
          >
            journey_timeline.log
          </h2>
        </div>
        <span className="text-[11px] uppercase tracking-widest text-zinc-300 border border-zinc-700 px-2.5 py-1">
          TEMPLATE_PREVIEW // AWAITING_YOUR_DATES
        </span>
      </div>

      {/* Terminal Timeline Window */}
      <div className="border border-zinc-800 bg-black">
        <div className="border-b border-zinc-800 px-4 py-2.5 text-xs text-zinc-400 flex flex-wrap items-center justify-between gap-2">
          <span>
            <span className="text-white font-semibold">$ git log</span> --graph --stat ./engineering_journey
          </span>
          <span className="text-zinc-500">5 commits · 2023 -&gt; FUTURE</span>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          {TIMELINE_NODES.map((node, index) => {
            const isLast = index === TIMELINE_NODES.length - 1;
            const isActive = node.phase === "ACTIVE";

            return (
              <div key={node.hash} className="relative flex gap-3 sm:gap-5">
                {/* Vertical Terminal Graph Rail */}
                <div className="flex flex-col items-center shrink-0 pt-1" aria-hidden="true">
                  <span
                    className={
                      isActive
                        ? "w-3 h-3 border border-white bg-white"
                        : "w-3 h-3 border border-zinc-500 bg-black"
                    }
                  />
                  {!isLast && (
                    <span className="w-px flex-grow bg-zinc-800 mt-2" />
                  )}
                </div>

                {/* Commit Block */}
                <article className="flex-1 min-w-0 border border-zinc-800 bg-black p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-white font-bold">{node.hash}</span>
                      <span className="border border-zinc-700 px-1.5 py-0.5 text-zinc-200">
                        [{node.phase}]
                      </span>
                      <span className="text-zinc-400">({node.branch})</span>
                    </div>
                    <span className="text-zinc-300 font-semibold">
                      {node.timeframe}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {node.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 mb-4">
                    {node.subtitle}
                  </p>

                  <ul className="space-y-2 text-xs text-zinc-300 font-sans leading-relaxed mb-4">
                    {node.details.map((line) => {
                      const isPlaceholderLine = line.startsWith("[DRAFT");
                      return (
                        <li
                          key={line}
                          className={
                            isPlaceholderLine
                              ? "font-mono text-[11px] text-zinc-400 border border-dashed border-zinc-700 px-2.5 py-1.5"
                              : "flex items-start gap-2"
                          }
                        >
                          {!isPlaceholderLine && (
                            <span className="font-mono text-zinc-500 shrink-0">
                              -&gt;
                            </span>
                          )}
                          <span>{line}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-900">
                    <div className="flex flex-wrap gap-1.5 text-[11px]">
                      {node.artifacts.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 border border-zinc-800 text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {node.isDraft && (
                      <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                        editable_slot
                      </span>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
