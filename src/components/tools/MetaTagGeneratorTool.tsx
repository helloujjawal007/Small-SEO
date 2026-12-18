"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { generateMetaTags, type MetaTagInput } from "@/lib/tools/meta-tags";

export function MetaTagGeneratorTool() {
  const [form, setForm] = useState<MetaTagInput>({
    title: "ToolCraft — Free Fast SEO & Developer Utilities",
    description:
      "Generate clean HTML meta tags, Open Graph previews, sitemaps, and optimize images directly in your browser.",
    keywords: "seo tools, meta tag generator, open graph, developer utilities",
    author: "",
    canonicalUrl: "https://example.com/",
    robotsIndex: "index",
    robotsFollow: "follow",
    viewport: true,
    charset: "UTF-8",
  });

  const output = useMemo(() => generateMetaTags(form), [form]);
  const titleLen = form.title.trim().length;
  const descLen = form.description.trim().length;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="meta-title"
              className="text-xs font-semibold text-slate-700"
            >
              Page Title
            </label>
            <span
              className={`text-xs ${
                titleLen > 60 ? "text-amber-600" : "text-slate-500"
              }`}
            >
              {titleLen}/60 chars
            </span>
          </div>
          <input
            id="meta-title"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="meta-desc"
              className="text-xs font-semibold text-slate-700"
            >
              Meta Description
            </label>
            <span
              className={`text-xs ${
                descLen > 160 ? "text-amber-600" : "text-slate-500"
              }`}
            >
              {descLen}/160 chars
            </span>
          </div>
          <textarea
            id="meta-desc"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="meta-canonical"
              className="text-xs font-semibold text-slate-700"
            >
              Canonical URL
            </label>
            <input
              id="meta-canonical"
              type="url"
              value={form.canonicalUrl}
              onChange={(e) =>
                setForm({ ...form, canonicalUrl: e.target.value })
              }
              placeholder="https://example.com/page"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="meta-author"
              className="text-xs font-semibold text-slate-700"
            >
              Author (optional)
            </label>
            <input
              id="meta-author"
              type="text"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              placeholder="Jane Doe"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="meta-keywords"
            className="text-xs font-semibold text-slate-700"
          >
            Keywords (comma-separated, optional)
          </label>
          <input
            id="meta-keywords"
            type="text"
            value={form.keywords}
            onChange={(e) => setForm({ ...form, keywords: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="robots-index"
              className="text-xs font-semibold text-slate-700"
            >
              Indexing
            </label>
            <select
              id="robots-index"
              value={form.robotsIndex}
              onChange={(e) =>
                setForm({
                  ...form,
                  robotsIndex: e.target.value as "index" | "noindex",
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="index">index</option>
              <option value="noindex">noindex</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="robots-follow"
              className="text-xs font-semibold text-slate-700"
            >
              Links
            </label>
            <select
              id="robots-follow"
              value={form.robotsFollow}
              onChange={(e) =>
                setForm({
                  ...form,
                  robotsFollow: e.target.value as "follow" | "nofollow",
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="follow">follow</option>
              <option value="nofollow">nofollow</option>
            </select>
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={form.viewport}
                onChange={(e) =>
                  setForm({ ...form, viewport: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              Responsive viewport
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Google Search Preview
          </p>
          <div className="mt-2 space-y-1 rounded-lg bg-white p-4 shadow-2xs">
            <p className="truncate text-xs text-emerald-700">
              {form.canonicalUrl || "https://example.com/"}
            </p>
            <p className="text-lg font-medium text-blue-700">
              {(form.title || "Your Page Title").slice(0, 65)}
            </p>
            <p className="text-sm leading-snug text-slate-600">
              {(form.description || "Your meta description appears here.").slice(
                0,
                165
              )}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              Generated HTML
            </span>
            <CopyButton text={output} label="Copy HTML" />
          </div>
          <pre className="max-h-72 overflow-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
            <code>{output}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
