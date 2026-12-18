"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Flame, Search } from "lucide-react";
import type { ToolCategory, ToolDefinition } from "@/types/tool";
import { CategoryIcon } from "./ToolTileIcon";

interface ToolDirectoryProps {
  tools: ToolDefinition[];
  categories: ToolCategory[];
}

function CompactToolTile({
  tool,
  colorClass,
}: {
  tool: ToolDefinition;
  colorClass: string;
}) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-2xs ${colorClass}`}
      >
        <CategoryIcon category={tool.category} className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-800 group-hover:text-blue-600">
          {tool.title}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">
          {tool.executionMode === "client" ? "Instant Browser" : "Live Server"}
        </p>
      </div>
    </Link>
  );
}

export function ToolDirectory({ tools, categories }: ToolDirectoryProps) {
  const [query, setQuery] = useState("");

  const colorByCategory = useMemo(
    () => new Map(categories.map((c) => [c.id, c.colorClass])),
    [categories]
  );

  const popularTools = useMemo(
    () => tools.filter((t) => t.popular),
    [tools]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return tools.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.slug.includes(q)
    );
  }, [tools, query]);

  const isSearching = query.trim().length > 0;

  return (
    <div className="space-y-10">
      {/* SmallSEOTools-style Hero Search Banner */}
      <section className="rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-600 to-blue-700 px-6 py-10 text-center text-white shadow-sm sm:px-10">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
          100% Free SEO, PDF, Image &amp; Text Tools
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-blue-100 sm:text-base">
          {tools.length} fast, privacy-first web utilities organized by
          category. No sign-up required and zero ad-blocker walls.
        </p>

        <div className="mx-auto mt-6 flex max-w-2xl items-center overflow-hidden rounded-xl bg-white p-1.5 shadow-lg">
          <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${tools.length} tools (e.g. merge pdf, meta tag, domain age, compressor)...`}
            aria-label="Search tools"
            className="w-full bg-transparent px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mr-1 rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100"
            >
              Clear
            </button>
          ) : null}
          <a
            href="#directory"
            className="shrink-0 rounded-lg bg-orange-500 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600"
          >
            Find Tool
          </a>
        </div>

        {/* Category quick-jump pills */}
        <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#cat-${cat.id}`}
              className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur transition hover:bg-white/25"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </section>

      {/* Search Results Mode */}
      {isSearching ? (
        <section id="directory" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Search Results ({filteredTools.length})
            </h2>
          </div>
          {filteredTools.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
              No tools matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredTools.map((tool) => (
                <CompactToolTile
                  key={tool.slug}
                  tool={tool}
                  colorClass={
                    colorByCategory.get(tool.category) ??
                    "bg-blue-600 text-white"
                  }
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <div id="directory" className="space-y-10">
          {/* Popular Tools Strip */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="mb-4 flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <h2 className="text-lg font-bold text-slate-900">
                Most Popular Tools
              </h2>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {popularTools.map((tool) => (
                <CompactToolTile
                  key={tool.slug}
                  tool={tool}
                  colorClass={
                    colorByCategory.get(tool.category) ??
                    "bg-blue-600 text-white"
                  }
                />
              ))}
            </div>
          </section>

          {/* Categorized Icon-Tile Directory */}
          {categories.map((cat) => {
            const catTools = tools.filter((t) => t.category === cat.id);
            if (catTools.length === 0) return null;

            return (
              <section
                key={cat.id}
                id={`cat-${cat.id}`}
                className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${cat.colorClass}`}
                    >
                      <CategoryIcon category={cat.id} className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        {cat.name}{" "}
                        <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                          {catTools.length}
                        </span>
                      </h2>
                      <p className="text-xs text-slate-500">{cat.description}</p>
                    </div>
                  </div>
                  <Link
                    href={`/categories/${cat.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Category page
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {catTools.map((tool) => (
                    <CompactToolTile
                      key={tool.slug}
                      tool={tool}
                      colorClass={cat.colorClass}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
