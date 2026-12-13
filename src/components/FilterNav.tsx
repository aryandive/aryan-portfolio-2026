import NextLink from "next/link";

type FilterNavProps = {
  currentCategory: string | undefined;
};

const FILTER_TABS: Array<{
  label: string;
  key: string | undefined;
  href: string;
}> = [
  { label: "ALL PROJECTS", key: undefined, href: "/" },
  { label: "CLOUD & SAAS", key: "cloud", href: "/?category=cloud" },
  { label: "HARDWARE & ECE", key: "hardware", href: "/?category=hardware" },
  { label: "WEB DEVELOPMENT", key: "web", href: "/?category=web" },
  { label: "SOCIAL IMPACT", key: "social", href: "/?category=social" },
  { label: "AI & DATA", key: "ai", href: "/?category=ai" },
  { label: "DEVOPS", key: "devops", href: "/?category=devops" },
];

export default function FilterNav({ currentCategory }: FilterNavProps) {
  const normalizedCurrent = currentCategory?.toLowerCase();

  return (
    <nav
      aria-label="Project category filters"
      className="flex flex-wrap gap-2 sm:gap-2.5 mb-8 border-b border-zinc-800 pb-6 text-xs tracking-wider"
    >
      {FILTER_TABS.map((tab) => {
        const isActive =
          normalizedCurrent === tab.key ||
          (normalizedCurrent === undefined && tab.key === undefined);

        return (
          <NextLink
            key={tab.label}
            href={tab.href}
            className={
              isActive
                ? "inline-flex items-center min-h-[44px] px-3 border border-white bg-white text-black uppercase font-semibold transition-colors"
                : "inline-flex items-center min-h-[44px] px-3 border border-zinc-800 bg-black text-zinc-400 hover:border-white hover:text-white focus-visible:border-white focus-visible:text-white focus-visible:outline-none uppercase font-semibold transition-colors"
            }
          >
            {tab.label}
          </NextLink>
        );
      })}
    </nav>
  );
}
