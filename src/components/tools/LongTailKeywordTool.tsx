"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import {
  generateLongTailKeywords,
  type LongTailGroup,
} from "@/lib/tools/keyword-tools";

const GROUPS: { id: LongTailGroup; label: string }[] = [
  { id: "questions", label: "Questions" },
  { id: "commercial", label: "Commercial Intent" },
  { id: "comparisons", label: "Comparisons" },
  { id: "howto", label: "How-To & Guides" },
];

export function LongTailKeywordTool() {
  const [seed, setSeed] = useState("technical seo");
  const [selectedGroups, setSelectedGroups] = useState<LongTailGroup[]>([
    "questions",
    "commercial",
    "comparisons",
    "howto",
  ]);

  const ideas = useMemo(
    () => generateLongTailKeywords(seed, selectedGroups),
    [seed, selectedGroups]
  );

  const plainList = useMemo(
    () => ideas.map((i) => i.keyword).join("\n"),
    [ideas]
  );

  function toggleGroup(id: LongTailGroup) {
    setSelectedGroups((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  }

  function downloadCsv() {
    const rows = ["keyword,group", ...ideas.map((i) => `"${i.keyword}",${i.group}`)];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${seed.trim().replace(/\s+/g, "-") || "keywords"}-long-tail.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="seed-kw"
            className="text-xs font-semibold text-slate-700"
          >
            Seed Keyword
          </label>
          <input
            id="seed-kw"
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="e.g. technical seo"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <span className="text-xs font-semibold text-slate-700">
            Modifier Groups
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {GROUPS.map((g) => {
              const active = selectedGroups.includes(g.id);
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => toggleGroup(g.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-600">
          {ideas.length} keyword ideas generated
        </p>
        <div className="flex gap-2">
          <CopyButton text={plainList} label="Copy All" />
          <button
            type="button"
            disabled={ideas.length === 0}
            onClick={downloadCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {ideas.map((idea) => (
          <div
            key={`${idea.group}-${idea.keyword}`}
            className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
          >
            <span className="font-medium text-slate-800">{idea.keyword}</span>
            <span className="shrink-0 rounded bg-white px-2 py-0.5 text-[10px] font-medium text-slate-500 uppercase">
              {idea.group}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
