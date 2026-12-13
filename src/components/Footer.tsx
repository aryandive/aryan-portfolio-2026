import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-800 bg-black mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-400">
        <div>
          <p>&copy; {new Date().getFullYear()} Aryan Dive. Built with Next.js &amp; Neon DB.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <a
            href="mailto:aryandive07@gmail.com"
            className="inline-flex items-center min-h-[44px] px-2 text-zinc-400 hover:text-white transition-colors"
          >
            Email
          </a>
          <a
            href="https://github.com/aryandive"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-2 text-zinc-400 hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/aryan-dive"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-2 text-zinc-400 hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://contra.com/aryan_dive_omqj57f2/work?r=aryan_dive_omqj57f2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-2 text-zinc-400 hover:text-white transition-colors"
          >
            Contra ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
