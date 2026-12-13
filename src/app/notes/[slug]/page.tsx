import { getNoteBySlug, getAllNotes } from "@/lib/notes";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import Footer from "@/components/Footer";

const rehypeOptions = {
  theme: "github-dark-dimmed",
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const notes = getAllNotes();
  return notes.map((note) => ({
    slug: note.slug,
  }));
}

export default async function NotePage(props: PageProps) {
  const params = await props.params;
  const slug = params.slug;

  let note;
  try {
    note = getNoteBySlug(slug);
  } catch {
    return (
      <div className="bg-black text-white font-mono min-h-screen flex flex-col">
        <main className="flex-grow max-w-3xl mx-auto py-20 px-4 sm:px-6 text-center">
          <p className="text-zinc-400 text-sm mb-6">
            404 | Ledger Entry Not Found
          </p>
          <Link
            href="/notes"
            className="inline-flex items-center min-h-[44px] px-4 border border-white text-xs text-white hover:bg-white hover:text-black transition-colors"
          >
            [ &larr; BACK_TO_NOTES ]
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const { meta, content } = note;

  return (
    <div className="bg-black text-white font-mono min-h-screen selection:bg-white selection:text-black flex flex-col overflow-x-clip">
      <main className="flex-grow max-w-3xl mx-auto py-10 sm:py-16 px-4 sm:px-6 w-full">
        <div className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8">
            <Link
              href="/notes"
              className="inline-flex items-center min-h-[44px] px-3 border border-zinc-800 text-xs font-semibold text-white hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black focus-visible:outline-none transition-colors"
            >
              [ &larr; cd ../notes ]
            </Link>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <Link
                href="/"
                className="inline-flex items-center min-h-[44px] px-1 text-zinc-400 hover:text-white transition-colors"
              >
                [ Home ]
              </Link>
              <Link
                href="/profile"
                className="inline-flex items-center min-h-[44px] px-1 text-zinc-400 hover:text-white transition-colors"
              >
                [ Profile ]
              </Link>
            </div>
          </div>

          <header className="border-b border-zinc-800 pb-8">
            <div className="text-xs text-zinc-500 mb-3">
              PUBLISHED: {meta.date} {"//"} SLUG: {meta.slug}
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
              {meta.title}
            </h1>
            {meta.summary && (
              <p className="text-sm text-zinc-400 font-sans leading-relaxed">
                {meta.summary}
              </p>
            )}
          </header>
        </div>

        <article className="prose prose-invert prose-zinc max-w-none font-sans prose-headings:font-mono prose-headings:text-white prose-p:text-zinc-300 prose-li:text-zinc-300 prose-strong:text-white prose-code:font-mono prose-code:text-white prose-pre:bg-black prose-pre:border prose-pre:border-zinc-800 prose-a:text-white prose-a:underline">
          <MDXRemote
            source={content}
            options={{
              mdxOptions: {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                rehypePlugins: [[rehypePrettyCode as any, rehypeOptions]],
              },
            }}
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
