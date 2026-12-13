import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import ProfileCollage from "@/components/ProfileCollage";

export const metadata: Metadata = {
  title: "Profile | Aryan Dive",
  description:
    "Full-Stack Software Engineer (Python, TypeScript, AI Integration) & Electronics and Computer Engineering Undergrad in Pune, India.",
};

export default function ProfilePage() {
  return (
    <div className="bg-black text-white font-mono min-h-screen selection:bg-white selection:text-black flex flex-col overflow-x-clip">
      <div className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-20 w-full">
        {/* Top Navigation Bar */}
        <nav
          aria-label="Profile navigation"
          className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-6 mb-10 gap-4"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="text-white font-semibold">&gt;</span>
            <span>~</span>
            <span className="text-white">/sys/profile</span>
            <span className="text-[10px] px-1.5 py-0.5 border border-zinc-700 text-zinc-300 ml-1">
              REV: 2026.2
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
              className="inline-flex items-center min-h-[44px] px-1 text-white border-b-2 border-white transition-colors"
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
          </div>
        </nav>

        {/* Profile Hero Header with Cropped Portrait */}
        <header className="mb-14 border border-zinc-800 bg-black p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Cropped Face Portrait */}
            <div className="shrink-0">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 border border-white bg-black overflow-hidden">
                <Image
                  src="/images/profile/aryan-avatar.jpg"
                  alt="Portrait of Aryan Dive"
                  fill
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="mt-1.5 text-[10px] text-zinc-500 tracking-widest uppercase">
                IMG_00 {"//"} OPERATOR
              </div>
            </div>

            {/* Identity & Summary */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                  Aryan Dive
                </h1>
                <span className="px-2.5 py-1 border border-white text-white text-[11px] tracking-widest uppercase">
                  SYSTEM: ONLINE
                </span>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 font-sans mb-3">
                Full-Stack Software Engineer (Python, TypeScript, AI Integration) &amp;
                B.E. Electronics &amp; Computer Engineering
              </p>

              <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 font-sans mb-4">
                Pune, Maharashtra, India · Specializing in scalable Next.js &amp; Python/FastAPI
                applications, PostgreSQL/RLS architectures, structured LLM inference workflows, and
                embedded hardware systems.
              </p>

              <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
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
              </div>
            </div>
          </div>
        </header>

        {/* Operator Datasheet Quick Specs Grid */}
        <section className="mb-14">
          <div className="text-[11px] uppercase text-zinc-400 tracking-wider mb-3">
            &gt; cat /proc/operator/datasheet.spec
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-black border border-zinc-800 p-4">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                Location
              </span>
              <p className="text-xs text-white font-semibold">Pune, IN</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">Maharashtra, India</p>
            </div>

            <div className="bg-black border border-zinc-800 p-4">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                Experience
              </span>
              <p className="text-xs text-white font-semibold">PS Infotech</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">Nov 2025 – Nov 2026</p>
            </div>

            <div className="bg-black border border-zinc-800 p-4">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                Education
              </span>
              <p className="text-xs text-white font-semibold">B.E. in ECE</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Modern College (2023 – 2027)
              </p>
            </div>

            <div className="bg-black border border-zinc-800 p-4">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                Core Stack
              </span>
              <p className="text-xs text-white font-semibold">
                Python, TypeScript, Next.js
              </p>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                FastAPI, PostgreSQL, Docker
              </p>
            </div>
          </div>
        </section>

        {/* 01 // ABOUT ME */}
        <section className="mb-14 space-y-5">
          <div className="border-b border-zinc-800 pb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight text-white">
              01 {"//"} ABOUT ME
            </h2>
            <span className="text-xs text-zinc-500">cat /proc/engineer/bio.md</span>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-zinc-300 font-sans">
            <p>
              I am a Full-Stack Software Engineer and Electronics &amp; Computer Engineering
              undergrad at Modern College of Engineering, Pune. My engineering intuition started
              on hardware benches—wiring ESP32s, tuning FreeRTOS tasks, debugging signals on an
              oscilloscope, and reasoning about memory buses and latency.
            </p>
            <p>
              Today I bring that same systems discipline to production software: building
              full-stack web applications in Next.js, React, and TypeScript, writing asynchronous
              Python/FastAPI APIs, designing PostgreSQL schemas with Row-Level Security (RLS), and
              enforcing strict JSON schema contracts across LLM inference pipelines.
            </p>
            <blockquote className="border-l-2 border-white bg-black pl-4 py-2 text-xs italic text-zinc-300 font-mono">
              &ldquo;Treat software as programmable hardware—optimize for deterministic contracts,
              minimal latency, and zero wasted allocations.&rdquo;
            </blockquote>
          </div>
        </section>

        {/* 02 // WORK EXPERIENCE & EDUCATION */}
        <section className="mb-14">
          <div className="border-b border-zinc-800 pb-3 mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight text-white">
              02 {"//"} EXPERIENCE &amp; EDUCATION
            </h2>
            <span className="text-xs text-zinc-500">cat /var/log/career.log</span>
          </div>

          <div className="space-y-4">
            <article className="border border-zinc-800 bg-black p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Full-Stack Software Engineer · PS Infotech
                </h3>
                <span className="text-xs border border-zinc-700 px-2 py-0.5 text-zinc-300">
                  Nov 2025 – Nov 2026
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300 font-sans leading-relaxed mt-3">
                <li>
                  -&gt; Architected and delivered end-to-end full-stack web applications using
                  Next.js, React, TypeScript, and Python/FastAPI with modular production codebases.
                </li>
                <li>
                  -&gt; Designed and integrated RESTful APIs and relational PostgreSQL database
                  schemas with strict input/output validation and query performance optimization.
                </li>
                <li>
                  -&gt; Built responsive frontend interfaces and complex state-management workflows
                  while resolving auth, latency, and edge-case bugs across Git/CI/CD pipelines.
                </li>
              </ul>
            </article>

            <article className="border border-zinc-800 bg-black p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    B.E. in Electronics &amp; Computer Engineering
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Modern College of Engineering, Pune
                  </p>
                </div>
                <span className="text-xs border border-zinc-700 px-2 py-0.5 text-zinc-300">
                  Aug 2023 – Jun 2027
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* 03 // TECHNICAL INVENTORY */}
        <section className="mb-14">
          <div className="border-b border-zinc-800 pb-3 mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight text-white">
              03 {"//"} HARDWARE &amp; SOFTWARE INVENTORY
            </h2>
            <span className="text-xs text-zinc-500">ls -l /sys/capabilities</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-black border border-zinc-800 p-5">
              <h3 className="text-white font-bold text-sm mb-3">
                Core Stack (Daily Use)
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-400">
                <li>• Python, TypeScript, JavaScript (ES6+), SQL</li>
                <li>• Next.js, React.js, Tailwind CSS, Astro, Three.js</li>
                <li>• FastAPI, Flask, REST APIs, AsyncIO</li>
              </ul>
            </div>

            <div className="bg-black border border-zinc-800 p-5">
              <h3 className="text-white font-bold text-sm mb-3">
                Databases &amp; Cloud / DevOps
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-400">
                <li>• PostgreSQL, Supabase (RLS), Neon DB, Drizzle ORM</li>
                <li>• Docker, Linux, Git, GitHub Actions (CI/CD), Vercel</li>
                <li>• Multi-tenant workspace isolation &amp; auth flows</li>
              </ul>
            </div>

            <div className="bg-black border border-zinc-800 p-5">
              <h3 className="text-white font-bold text-sm mb-3">
                AI &amp; Automation
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-400">
                <li>• LLM API Integration (OpenRouter, Vision Models)</li>
                <li>• Structured JSON Schema Validation &amp; Prompt Engineering</li>
                <li>• n8n Workflow Automation, ML &amp; NLP pipelines</li>
              </ul>
            </div>

            <div className="bg-black border border-zinc-800 p-5">
              <h3 className="text-white font-bold text-sm mb-3">
                Embedded Silicon &amp; Instrumentation
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-400">
                <li>• C / C++, ESP32 (WROOM / S3), FreeRTOS multitasking</li>
                <li>• Protocols: SPI, I2C, UART, MQTT, WebSockets</li>
                <li>• KiCad PCB layout &amp; Digital Storage Oscilloscopes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Workbench Media Collage */}
        <ProfileCollage />

        {/* Transceiver / Contact Terminal */}
        <section className="mt-14 pt-10 border-t border-zinc-800">
          <div className="bg-black border border-zinc-800 p-5 sm:p-7">
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-zinc-400 mb-2">
                  TRANSMISSION CHANNEL OPEN
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Interested in collaborating or hiring for a build?
                </h2>
                <p className="text-xs text-zinc-400 mt-2 max-w-xl leading-relaxed font-sans">
                  Available for full-stack TypeScript/Python engineering, AI automation workflows,
                  and custom WebGL frontend builds.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <a
                  href="mailto:aryandive07@gmail.com"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 border border-white bg-white text-black hover:bg-black hover:text-white focus-visible:bg-black focus-visible:text-white focus-visible:outline-none transition-colors"
                >
                  [ EMAIL: aryandive07@gmail.com ]
                </a>
                <a
                  href="https://github.com/aryandive"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 border border-zinc-700 bg-black text-white hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
                >
                  [ GITHUB ↗ ]
                </a>
                <a
                  href="https://www.linkedin.com/in/aryan-dive"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 border border-zinc-700 bg-black text-white hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
                >
                  [ LINKEDIN ↗ ]
                </a>
                <a
                  href="https://contra.com/aryan_dive_omqj57f2/work?r=aryan_dive_omqj57f2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 border border-zinc-700 bg-black text-white hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
                >
                  [ CONTRA ↗ ]
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
