"use client";

import { useMemo, useState } from "react";
import {
  analyzeKeywordDensity,
  type KeywordDensityItem,
} from "@/lib/tools/keyword-tools";

function DensityTable({
  title,
  items,
}: {
  title: string;
  items: KeywordDensityItem[];
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
        {title}
      </h3>
      {items.length === 0 ? (
        <p className="mt-3 text-xs text-slate-500">Not enough text yet.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {items.slice(0, 8).map((item) => (
            <li
              key={item.phrase}
              className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-1.5 text-xs"
            >
              <span className="truncate font-medium text-slate-800">
                {item.phrase}
              </span>
              <span className="shrink-0 font-mono text-slate-600">
                {item.count} ({item.densityPercent}%)
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function KeywordDensityTool() {
  const [text, setText] = useState(
    "Technical SEO audits help search engines crawl and index your website cleanly. A fast website with clear meta tags, structured data, and descriptive headings ranks better than a slow website with duplicate meta tags."
  );
  const [excludeStopWords, setExcludeStopWords] = useState(true);

  const report = useMemo(
    () => analyzeKeywordDensity(text, excludeStopWords),
    [text, excludeStopWords]
  );

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-700">
            Content to Analyze ({report.totalWords} words)
          </span>
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={excludeStopWords}
              onChange={(e) => setExcludeStopWords(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            Exclude common stop words
          </label>
        </div>
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste article or landing page copy..."
          className="w-full rounded-xl border border-slate-300 p-4 text-sm leading-relaxed focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <DensityTable title="Top 1-Word Terms" items={report.oneWord} />
        <DensityTable title="Top 2-Word Phrases" items={report.twoWord} />
        <DensityTable title="Top 3-Word Phrases" items={report.threeWord} />
      </div>
    </div>
  );
}
