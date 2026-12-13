import { db } from "@/db";
import { projects, guestbook } from "@/db/schema";
import { desc } from "drizzle-orm";
import Header from "@/components/Header";
import FilterNav from "@/components/FilterNav";
import ProjectGrid from "@/components/ProjectGrid";
import EngineeringTimeline from "@/components/EngineeringTimeline";
import HiringAndAgencies from "@/components/HiringAndAgencies";
import Footer from "@/components/Footer";
import Guestbook from "@/components/Guestbook";
import {
  buildPortfolioProjects,
  parseCategoryFilter,
} from "@/data/projectsCatalog";

// Next.js 16 requires searchParams to be a Promise
type PageProps = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

export default async function Home({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const currentCategoryRaw = resolvedParams.category;
  const parsedCategory = parseCategoryFilter(currentCategoryRaw);

  // 1. Fetch projects and guestbook from Neon DB (Server-Side)
  const dbProjects = await db
    .select()
    .from(projects)
    .orderBy(desc(projects.createdAt));

  const visibleProjects = buildPortfolioProjects(dbProjects, parsedCategory);

  const rawGuestbook = await db
    .select()
    .from(guestbook)
    .orderBy(desc(guestbook.createdAt));

  const fetchedGuestbook = rawGuestbook.filter(
    (entry) => entry.message.trim().toLowerCase() !== "this is for the test"
  );

  return (
    <div className="bg-black text-white font-mono min-h-screen selection:bg-white selection:text-black flex flex-col overflow-x-clip">
      <div className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-20 w-full">
        <Header />
        <FilterNav currentCategory={currentCategoryRaw} />
        <ProjectGrid projects={visibleProjects} />
        <EngineeringTimeline />
        <HiringAndAgencies />
        <Guestbook initialEntries={fetchedGuestbook} />
      </div>
      <Footer />
    </div>
  );
}
