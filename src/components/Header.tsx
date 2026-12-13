import Link from "next/link";
import TerminalConsole from "./TerminalConsole";

export default function Header() {
  return (
    <header className="mb-16">
      {/* 1. Agency & Studio Redirect Strip (Top of Page) */}
      <div className="mb-8 border border-zinc-800 bg-black px-3 sm:px-4 py-2 text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-zinc-400 break-words">
            <span className="text-white font-semibold">$ open --studio synthgraph</span>
            <span className="text-zinc-600 mx-2">-&gt;</span>
            <span>
              Hiring for an AI Studio, Agency Partnership, or Flagship Web Build?
            </span>
          </div>
          <a
            href="https://synthgraph.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-3 border border-white text-white font-semibold tracking-wide hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors shrink-0"
          >
            Route to SYNTHGRAPH [↗]
          </a>
        </div>
      </div>

      {/* Top Row: Name & Navigation Links */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-800 pb-6 mb-6 gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Aryan Dive
          </h1>
        </div>
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap gap-3 sm:gap-6 text-sm font-semibold tracking-wider"
        >
          <Link
            href="/profile"
            prefetch={true}
            className="inline-flex items-center min-h-[44px] px-1 text-zinc-400 hover:text-white transition-colors"
          >
            [ Profile ]
          </Link>
          <Link
            href="/notes"
            prefetch={true}
            className="inline-flex items-center min-h-[44px] px-1 text-zinc-400 hover:text-white transition-colors"
          >
            [ Notes ]
          </Link>
        </nav>
      </div>

      {/* Bio & Tech Stack */}
      <h2 className="text-lg text-zinc-300 mb-4 font-sans">
        Electronics &amp; Computer Engineering | Full Stack Developer
      </h2>
      <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 mb-6">
        Bridging the gap between low-level embedded firmware and highly scalable cloud architectures.
        Architecting systems from microcontrollers to serverless edge networks.
      </p>

      {/* Core Skills Terminal Block */}
      <div className="block sm:inline-block w-full sm:w-auto bg-black border border-zinc-800 px-4 py-3 text-xs text-zinc-300 overflow-x-auto">
        <div className="whitespace-nowrap">
          <span className="text-white">&gt;</span>{" "}
          <span className="text-zinc-400">~</span>{" "}
          <span className="text-white">cat</span> core_stack.json
        </div>
        <div className="mt-1 text-zinc-400 break-words">
          {'["C/C++", "Python", "TypeScript", "Next.js", "PostgreSQL", "ESP32"]'}
        </div>
      </div>

      {/* Primary Action Row (Below cat core_stack.json) */}
      <div className="mt-5 flex flex-wrap items-stretch gap-3 text-xs font-semibold tracking-wide">
        <a
          href="/Aryan_Dive_Resume.pdf"
          download="Aryan_Dive_Resume.pdf"
          className="inline-flex items-center justify-center min-h-[44px] px-4 border border-white bg-white text-black hover:bg-black hover:text-white focus-visible:bg-black focus-visible:text-white focus-visible:outline-none transition-colors"
        >
          [ ↓ DOWNLOAD_RESUME.PDF ]
        </a>
        <a
          href="https://contra.com/aryan_dive_omqj57f2/work?r=aryan_dive_omqj57f2"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center min-h-[44px] px-4 border border-zinc-700 bg-black text-white hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
        >
          [ HIRE_ON_CONTRA ↗ ]
        </a>
        <a
          href="https://YOUR-HUB-URL.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center min-h-[44px] px-4 border border-zinc-700 bg-black text-white hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
        >
          [ AGENCY_PARTNER_HUB ↗ ]
        </a>
      </div>

      {/* Interactive CLI Command Prompt */}
      <TerminalConsole />
    </header>
  );
}
