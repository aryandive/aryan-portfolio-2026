import type { Metadata } from "next";
import Link from "next/link";
import { getAllNotes } from "@/lib/notes";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Notes | Aryan Dive",
  description:
    "Unfiltered engineering logs, MLOps curiosity, remote startup lessons, and founder postmortems by Aryan Dive.",
};

export default function NotesIndex() {
  const notes = getAllNotes();

  return (
    <div className="bg-black text-white font-mono min-h-screen selection:bg-white selection:text-black flex flex-col overflow-x-clip">
      <div className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-20 w-full">
        {/* Top Navigation Bar */}
        <nav
          aria-label="Notes navigation"
          className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-6 mb-10 gap-4"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="text-white font-semibold">&gt;</span>
            <span>~</span>
            <span className="text-white">/sys/notes</span>
            <span className="text-[10px] px-1.5 py-0.5 border border-zinc-700 text-zinc-300 ml-1">
              {notes.length} ENTRIES
            </span>
          </div>

          <div className="flex flex-wrap gap-4 sm:gap-6 text-sm font-semibold tracking-wider">
            <Link
              href="/"
              prefetch={true}
              className="inline-flex items-center min-h-[44px] px-1 text-zinc-400 hover:text-white transition-colors"
            >
              [ &larr; Home ]
            </Link>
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
              className="inline-flex items-center min-h-[44px] px-1 text-white border-b-2 border-white transition-colors"
            >
              [ Notes ]
            </Link>
          </div>
        </nav>

        <header className="mb-10 border-b border-zinc-800 pb-8">
          <div className="text-[11px] uppercase tracking-widest text-zinc-500 mb-2">
            $ ls -lt ./src/content/notes
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Engineering &amp; Founder Ledger
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans">
            Unpolished technical logs, career decisions, remote engineering lessons, and honest
            postmortems. Written directly from local MDX without database overhead.
          </p>
        </header>

        <main className="flex flex-col gap-4">
          {notes.map((note, index) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="group block border border-zinc-800 bg-black p-5 sm:p-6 hover:border-white focus-visible:border-white focus-visible:outline-none transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 mb-2">
                <span>
                  LOG_{String(notes.length - index).padStart(2, "0")} {"//"} {note.date}
                </span>
                <span className="text-white font-semibold group-hover:underline underline-offset-4">
                  [ READ_ENTRY -&gt; ]
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-snug mb-2">
                {note.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                {note.summary}
              </p>
            </Link>
          ))}

          {notes.length === 0 && (
            <div className="border border-zinc-800 p-8 text-center text-zinc-500 text-xs">
              [EMPTY] No notes found.
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
