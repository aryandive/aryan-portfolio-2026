"use client";

import { useRef, useOptimistic } from "react";
import { addGuestbookEntry } from "@/app/actions";

type GuestbookEntry = {
  id: number;
  name: string;
  message: string;
  createdAt: Date | null;
};

const PLACEHOLDER_TEST_MESSAGE = "this is for the test";

function isPlaceholderTestEntry(entry: GuestbookEntry): boolean {
  return entry.message.trim().toLowerCase() === PLACEHOLDER_TEST_MESSAGE;
}

function formatUtcTimestamp(dateInput: Date | string | null): string {
  if (!dateInput) return "PENDING_SYNC UTC";
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return "UNKNOWN UTC";
  const iso = parsed.toISOString();
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC`;
}

function deriveEntryHash(id: number): string {
  // Deterministic 24-bit integer mix -> 6-char hex badge (#xxxxxx)
  let h = (Math.abs(Math.trunc(id)) ^ 0x9e3779b9) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return `#${(h & 0xffffff).toString(16).padStart(6, "0")}`;
}

export default function Guestbook({
  initialEntries,
}: {
  initialEntries: GuestbookEntry[];
}) {
  const formRef = useRef<HTMLFormElement>(null);

  const sanitizedInitial = initialEntries.filter(
    (entry) => !isPlaceholderTestEntry(entry)
  );

  const [optimisticEntries, addOptimisticEntry] = useOptimistic(
    sanitizedInitial,
    (state, newEntry: GuestbookEntry) => {
      return [newEntry, ...state];
    }
  );

  async function clientAction(formData: FormData) {
    const name = formData.get("name")?.toString() || "";
    const message = formData.get("message")?.toString() || "";

    if (!name.trim() || !message.trim()) return;

    const newEntry: GuestbookEntry = {
      id: Math.floor(Date.now()),
      name: name.trim(),
      message: message.trim(),
      createdAt: new Date(),
    };

    addOptimisticEntry(newEntry);
    formRef.current?.reset();
    await addGuestbookEntry(formData);
  }

  return (
    <section
      aria-labelledby="guestbook-heading"
      className="mt-20 border-t border-zinc-800 pt-14 mb-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-8">
        <div className="flex items-center gap-3">
          <span className="text-white text-lg">&gt;</span>
          <h2
            id="guestbook-heading"
            className="text-2xl font-bold text-white tracking-tight"
          >
            /guestbook
          </h2>
        </div>
        <span className="text-[11px] uppercase tracking-widest text-zinc-500 border border-zinc-800 px-2.5 py-1">
          NEON_POSTGRES_LEDGER
        </span>
      </div>

      <form
        ref={formRef}
        action={clientAction}
        className="flex flex-col gap-4 mb-12 max-w-2xl"
      >
        <input
          type="text"
          name="name"
          placeholder="Name or handle"
          required
          maxLength={255}
          aria-label="Name or handle"
          className="min-h-[44px] bg-black border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors"
        />
        <textarea
          name="message"
          placeholder="Leave a message in the ledger..."
          required
          rows={3}
          aria-label="Guestbook message"
          className="w-full min-h-[88px] bg-black border border-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors resize-none"
        />
        <div className="flex justify-end mt-1">
          <button
            type="submit"
            className="min-h-[44px] px-6 py-2 bg-black border border-white text-sm font-semibold tracking-wider text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
          >
            [ SUBMIT ]
          </button>
        </div>
      </form>

      <div className="flex flex-col gap-5 font-mono text-sm max-w-2xl">
        {optimisticEntries.map((entry) => (
          <article
            key={entry.id}
            className="border-l border-zinc-700 pl-4 py-1 space-y-1.5"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-zinc-500">
                [{formatUtcTimestamp(entry.createdAt)}]
              </span>
              <span className="border border-zinc-700 px-1.5 py-0.5 text-[11px] text-zinc-300">
                {deriveEntryHash(entry.id)}
              </span>
              <span className="text-white font-semibold break-all">
                {entry.name}
              </span>
            </div>
            <p className="text-zinc-300 leading-relaxed break-words whitespace-pre-wrap">
              {entry.message}
            </p>
          </article>
        ))}

        {/* Clean Genesis System Log */}
        <div className="border-l border-zinc-800 pl-4 py-1 text-xs text-zinc-500">
          <span className="text-zinc-300 font-semibold">[INIT]</span>{" "}
          Ledger initialized — leave a note or architectural feedback.
        </div>
      </div>
    </section>
  );
}
