import Link from "next/link";
import { SITE_NAME, TOOL_CATEGORIES } from "@/data/tools";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-base font-bold text-slate-900">{SITE_NAME}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Fast, privacy-first SEO, meta tag, image, and developer utilities.
              Most tools run 100% locally in your browser with zero tracking
              walls.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Categories
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {TOOL_CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.id}`}
                    className="hover:text-indigo-600"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              More Tools
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {TOOL_CATEGORIES.slice(4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.id}`}
                    className="hover:text-indigo-600"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Trust &amp; Docs
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/privacy" className="hover:text-indigo-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-indigo-600">
                  About &amp; Crawler Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-indigo-600">
                  XML Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {SITE_NAME}. Built with Next.js and TypeScript.
          </p>
          <p>No ad-blocker walls. No persistent file storage.</p>
        </div>
      </div>
    </footer>
  );
}
