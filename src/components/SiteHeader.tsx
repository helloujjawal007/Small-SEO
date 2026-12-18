import Link from "next/link";
import { Wrench } from "lucide-react";
import { SITE_NAME, TOOL_CATEGORIES } from "@/data/tools";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-2xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
            <Wrench className="h-4 w-4" />
          </span>
          <span>
            {SITE_NAME}
            <span className="text-blue-600">SEO</span>
          </span>
          <span className="hidden rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-orange-600 sm:inline-block">
            100% Free Tools
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 text-xs font-semibold text-slate-600 lg:flex"
        >
          {TOOL_CATEGORIES.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              className="transition hover:text-blue-600"
            >
              {cat.name.replace(" Tools", "")}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/#directory"
            className="rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-orange-600"
          >
            Explore All Tools
          </Link>
        </div>
      </div>
    </header>
  );
}
