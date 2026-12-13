import type { PortfolioProject } from "@/data/projectsCatalog";

type ProjectCardProps = {
  project: PortfolioProject;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const primaryHref = project.liveUrl || project.githubUrl;

  return (
    <article className="project-card flex flex-col justify-between p-5 sm:p-6 border border-zinc-800 bg-black min-w-0">
      <div>
        <div className="flex justify-between items-start gap-3 mb-3">
          {primaryHref ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg sm:text-xl font-bold text-white leading-snug break-words hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </a>
          ) : (
            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug break-words">
              {project.title}
            </h3>
          )}

          <span className="text-[10px] px-2 py-1 border border-zinc-700 text-zinc-200 tracking-widest shrink-0 uppercase">
            {project.badge}
          </span>
        </div>

        <p className="text-sm text-zinc-400 mb-6 font-sans leading-relaxed">
          {project.summary}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 text-xs">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 border border-zinc-800 bg-black text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-3 border-t border-zinc-900 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 border border-white bg-black text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
            >
              [ LIVE_SITE ↗ ]
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 border border-zinc-700 bg-black text-zinc-200 hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
            >
              [ GITHUB ↗ ]
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
