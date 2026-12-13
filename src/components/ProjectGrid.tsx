import ProjectCard from "./ProjectCard";
import type { PortfolioProject } from "@/data/projectsCatalog";

type ProjectGridProps = {
  projects: PortfolioProject[];
};

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <section aria-label="Projects list">
      <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-3">
        <span>
          [INDEX] {projects.length}{" "}
          {projects.length === 1 ? "project" : "projects"} loaded
        </span>
        {projects.length > 4 && (
          <span className="text-zinc-400">SCROLL_FOR_MORE ↓</span>
        )}
      </div>

      <div
        className="max-h-[560px] sm:max-h-[600px] overflow-y-auto overflow-x-hidden pr-1 sm:pr-2 border border-zinc-900 p-2 sm:p-3 bg-black"
        tabIndex={0}
        aria-label="Scrollable projects grid"
      >
        <main className="grid grid-cols-1 md:grid-cols-2 gap-5" id="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {projects.length === 0 && (
            <div className="col-span-full py-12 text-center text-zinc-500 border border-zinc-800 bg-black text-xs">
              [EMPTY] No projects found for this category.
            </div>
          )}
        </main>
      </div>
    </section>
  );
}
