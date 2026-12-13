"use client";

import React, { useEffect, useRef, useState } from "react";

type OutputLine =
  | { kind: "text"; text: string; tone?: "default" | "muted" | "bright" }
  | {
      kind: "link";
      prefix: string;
      label: string;
      href: string;
      external?: boolean;
      suffix?: string;
    };

type HistoryEntry = {
  id: number;
  command: string;
  lines: OutputLine[];
};

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "stack --verbose",
  "projects",
  "studios",
  "contra",
  "resume",
  "clear",
] as const;

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "stack --verbose",
  "projects",
  "studios",
  "contra",
  "resume",
  "clear",
] as const;

function triggerResumeDownload() {
  const link = document.createElement("a");
  link.href = "/Aryan_Dive_Resume.pdf";
  link.download = "Aryan_Dive_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function TerminalConsole() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const entryIdRef = useRef(0);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (
        event.key !== "/" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase().replace(/\s+/g, " ");
    setCommandHistory((prev) => [trimmed, ...prev]);
    setHistoryCursor(-1);
    setInput("");

    if (normalized === "clear") {
      setEntries([]);
      return;
    }

    let lines: OutputLine[] = [];

    switch (normalized) {
      case "help":
        lines = [
          {
            kind: "text",
            text: "AVAILABLE COMMANDS:",
            tone: "bright",
          },
          {
            kind: "text",
            text: "  whoami           Engineering bio & location",
          },
          {
            kind: "text",
            text: "  stack --verbose  Categorized hardware, backend/AI & WebGL stack",
          },
          {
            kind: "text",
            text: "  projects         Core engineering systems & architecture dossiers",
          },
          {
            kind: "text",
            text: "  studios          Flagship web builds (SYNTHGRAPH, VERIDIAN, MAISON VERRON, HUB)",
          },
          {
            kind: "text",
            text: "  contra           Contra freelance profile & direct booking link",
          },
          {
            kind: "text",
            text: "  resume           Download Aryan_Dive_Resume.pdf",
          },
          {
            kind: "text",
            text: "  clear            Reset console output buffer",
          },
        ];
        break;

      case "whoami":
        lines = [
          {
            kind: "text",
            text: "Aryan Dive — Electronics & Computer Engineering (B.Tech ECE)",
            tone: "bright",
          },
          {
            kind: "text",
            text: "Role: Full-Stack & Agentic AI Engineer | Embedded & Cloud Systems",
          },
          {
            kind: "text",
            text: "Base: Pune, IN | Mode: Hardware-minded systems, deterministic schemas, WebGL frontends",
            tone: "muted",
          },
        ];
        break;

      case "stack --verbose":
        lines = [
          {
            kind: "text",
            text: "[EMBEDDED / HARDWARE]  C/C++ · ESP32 · FreeRTOS · MQTT",
            tone: "bright",
          },
          {
            kind: "text",
            text: "[BACKEND / AI]        Python · FastAPI · PostgreSQL · Redis · JSON Schema Validation",
            tone: "bright",
          },
          {
            kind: "text",
            text: "[FRONTEND / WEBGL]    Next.js · TypeScript · Astro · Three.js · GSAP",
            tone: "bright",
          },
        ];
        break;

      case "projects":
        lines = [
          {
            kind: "text",
            text: "PORTFOLIO PROJECTS & REPOSITORIES:",
            tone: "bright",
          },
          {
            kind: "link",
            prefix: "  01. ",
            label: "SyncFlowState ↗",
            href: "https://www.syncflowstate.com/",
            external: true,
            suffix: " — Multi-tenant SaaS + PostgreSQL RLS",
          },
          {
            kind: "link",
            prefix: "  02. ",
            label: "The Raft ↗",
            href: "https://raft-drab.vercel.app/",
            external: true,
            suffix: " — Mental resilience platform + CI/CD",
          },
          {
            kind: "link",
            prefix: "  03. ",
            label: "Agri-AI ↗",
            href: "https://github.com/aryandive/agri-ai",
            external: true,
            suffix: " — OpenRouter vision + JSON schema validation",
          },
          {
            kind: "link",
            prefix: "  04. ",
            label: "Complete Data Science (ML & NLP) ↗",
            href: "https://github.com/aryandive/Complete-Data-Science-With-Machine-Learning-And-NLP-AryanDive",
            external: true,
            suffix: " — AI & Data Science",
          },
          {
            kind: "link",
            prefix: "  05. ",
            label: "DockerForMLOps ↗",
            href: "https://github.com/aryandive/DockerForMLOps",
            external: true,
            suffix: " — Containerized MLOps & DevOps",
          },
          {
            kind: "link",
            prefix: "  06. ",
            label: "YouTube Transcript Visualizer ↗",
            href: "https://github.com/aryandive/youtube-transcribe-visualize",
            external: true,
            suffix: " — Async FastAPI + caching",
          },
          {
            kind: "link",
            prefix: "  -> ",
            label: "JUMP_TO_PROJECTS_GRID",
            href: "#projects-grid",
            external: false,
          },
        ];
        break;

      case "studios":
        lines = [
          {
            kind: "text",
            text: "WEB DEVELOPMENT & STUDIO BUILDS:",
            tone: "bright",
          },
          {
            kind: "link",
            prefix: "  [01] ",
            label: "SYNTHGRAPH ↗",
            href: "https://synthgraph.vercel.app/",
            external: true,
            suffix: " — Agentic AI & Backend Systems Studio",
          },
          {
            kind: "link",
            prefix: "  [02] ",
            label: "VERIDIAN ↗",
            href: "https://veridian-three-bay.vercel.app/",
            external: true,
            suffix: " — Institutional Fintech & 3D Treasury Concept",
          },
          {
            kind: "link",
            prefix: "  [03] ",
            label: "MAISON VERRON ↗",
            href: "https://maison-verron.vercel.app/",
            external: true,
            suffix: " — Luxury Outerwear Editorial Concept",
          },
          {
            kind: "link",
            prefix: "  [04] ",
            label: "ARYAN DIVE HUB ↗",
            href: "https://YOUR-HUB-URL.vercel.app",
            external: true,
            suffix: " — Executive Personal Branding & Client Routing Hub",
          },
        ];
        break;

      case "contra":
        lines = [
          {
            kind: "text",
            text: "CONTRA INDEPENDENT CONTRACTING:",
            tone: "bright",
          },
          {
            kind: "text",
            text: "  Available for fixed-scope MVP sprints, AI automation pipelines & high-craft WebGL/Next.js builds via protected escrow contracts.",
          },
          {
            kind: "link",
            prefix: "  -> ",
            label: "BOOK_VIA_CONTRA ↗",
            href: "https://contra.com/aryan_dive_omqj57f2/work?r=aryan_dive_omqj57f2",
            external: true,
          },
        ];
        break;

      case "resume":
        triggerResumeDownload();
        lines = [
          {
            kind: "text",
            text: "[OK] Downloading Aryan_Dive_Resume.pdf...",
            tone: "bright",
          },
        ];
        break;

      default:
        lines = [
          {
            kind: "text",
            text: `[ERR] Command not found: "${trimmed}". Type "help" for available commands.`,
            tone: "muted",
          },
        ];
        break;
    }

    entryIdRef.current += 1;
    setEntries((prev) => [
      ...prev,
      {
        id: entryIdRef.current,
        command: trimmed,
        lines,
      },
    ]);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      inputRef.current?.blur();
      return;
    }

    if (event.key === "ArrowUp") {
      if (commandHistory.length === 0) return;
      event.preventDefault();
      const nextCursor = Math.min(historyCursor + 1, commandHistory.length - 1);
      setHistoryCursor(nextCursor);
      setInput(commandHistory[nextCursor]);
      return;
    }

    if (event.key === "ArrowDown") {
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
        return;
      }
      event.preventDefault();
      const nextCursor = historyCursor - 1;
      setHistoryCursor(nextCursor);
      setInput(commandHistory[nextCursor]);
      return;
    }

    if (event.key === "Tab") {
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(partial));
      if (match) {
        event.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <section
      aria-label="Interactive CLI Command Prompt"
      className="mt-6 border border-zinc-800 bg-black"
    >
      {/* Terminal Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-3 py-2 text-[11px] text-zinc-400">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-white font-semibold">cli://portfolio</span>
          <span className="text-zinc-600">·</span>
          <span className="truncate">Interactive Shell</span>
        </div>
        <span className="text-zinc-500">
          Press <kbd className="border border-zinc-700 px-1.5 py-0.5 text-white">/</kbd> to focus ·{" "}
          <kbd className="border border-zinc-700 px-1.5 py-0.5 text-white">Tab</kbd> autocomplete
        </span>
      </div>

      {/* Output Buffer */}
      {entries.length > 0 && (
        <div
          ref={outputRef}
          aria-live="polite"
          className="max-h-64 overflow-y-auto border-b border-zinc-800 px-3 py-3 space-y-3 text-xs"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="text-zinc-400 break-words">
                <span className="text-white mr-2">$</span>
                <span className="text-white font-semibold">{entry.command}</span>
              </div>
              <div className="space-y-1 pl-3 border-l border-zinc-800">
                {entry.lines.map((line, index) => {
                  if (line.kind === "link") {
                    return (
                      <div key={index} className="text-zinc-300 break-words">
                        <span>{line.prefix}</span>
                        <a
                          href={line.href}
                          target={line.external ? "_blank" : undefined}
                          rel={line.external ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1 sm:py-0 text-white underline underline-offset-4 hover:bg-white hover:text-black px-1 -mx-1 transition-colors"
                        >
                          {line.label}
                        </a>
                        {line.suffix && (
                          <span className="text-zinc-400">{line.suffix}</span>
                        )}
                      </div>
                    );
                  }

                  const toneClass =
                    line.tone === "bright"
                      ? "text-white"
                      : line.tone === "muted"
                        ? "text-zinc-500"
                        : "text-zinc-300";

                  return (
                    <div key={index} className={`${toneClass} whitespace-pre-wrap break-words`}>
                      {line.text}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Command Input Form */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-3 py-1.5"
      >
        <label htmlFor="portfolio-cli-input" className="text-xs text-white font-semibold shrink-0">
          aryan@ece:~$
        </label>
        <input
          id="portfolio-cli-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder="type 'help', 'whoami', 'stack --verbose', 'studios'..."
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-label="Terminal command input"
          className="w-full min-h-[44px] bg-black text-xs text-white placeholder-zinc-600 focus:outline-none min-w-0"
        />
        <button
          type="submit"
          className="min-h-[44px] px-3 border border-zinc-700 text-xs text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors shrink-0"
        >
          RUN
        </button>
      </form>

      {/* Quick Command Bar for Touch / Fast Discovery */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-900 px-3 py-2">
        <span className="text-[11px] text-zinc-500 mr-1">cmds:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="min-h-[44px] sm:min-h-[32px] px-2.5 border border-zinc-800 text-[11px] text-zinc-300 hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>
    </section>
  );
}
