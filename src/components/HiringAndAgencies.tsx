export default function HiringAndAgencies() {
  return (
    <section
      aria-labelledby="hiring-heading"
      className="mt-10 border border-zinc-800 bg-black"
    >
      <div className="border-b border-zinc-800 px-4 py-2.5 text-xs text-zinc-400">
        <span className="text-white font-semibold">$ cat</span> ./hiring_and_agencies.md
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
        {/* Independent Contracting (Contra) */}
        <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-widest text-zinc-500">
              INDEPENDENT CONTRACTING (CONTRA)
            </div>
            <h2 id="hiring-heading" className="text-base font-bold text-white">
              Direct Client Sprints &amp; Escrow Contracts
            </h2>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Available for fixed-scope MVP sprints, AI automation pipelines, and high-craft
              frontend builds delivered via protected Contra escrow contracts.
            </p>
          </div>
          <div>
            <a
              href="https://contra.com/aryan_dive_omqj57f2/work?r=aryan_dive_omqj57f2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-4 border border-white bg-black text-white text-xs font-semibold hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
            >
              [ BOOK_VIA_CONTRA ↗ ]
            </a>
          </div>
        </div>

        {/* For Agencies & Studios Looking to Hire / White-Label */}
        <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-widest text-zinc-500">
              FOR AGENCIES &amp; STUDIOS {"//"} WHITE-LABEL
            </div>
            <h3 className="text-base font-bold text-white">
              Technical Partner for Complex WebGL &amp; AI Builds
            </h3>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Design and dev agencies seeking a reliable technical partner for custom Three.js/GLSL
              frontends, Next.js/FastAPI builds, or production AI workflow integrations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://synthgraph.vercel.app/#contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-4 border border-white bg-black text-white text-xs font-semibold hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
            >
              [ REDIRECT_TO_AGENCY_INTAKE ↗ ]
            </a>
            <a
              href="mailto:aryandive07@gmail.com?subject=Agency%20Partnership%20/%20Hiring%20Inquiry"
              className="inline-flex items-center justify-center min-h-[44px] px-3 border border-zinc-700 bg-black text-zinc-300 text-xs hover:border-white hover:text-white focus-visible:border-white focus-visible:text-white focus-visible:outline-none transition-colors"
            >
              mailto:aryandive07@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
