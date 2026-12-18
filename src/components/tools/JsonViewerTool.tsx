"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { formatJson } from "@/lib/tools/dev-tools";

const SAMPLE_JSON = `{
  "site": "ToolCraft",
  "version": 1,
  "features": ["fast", "privacy-first", "zero-ads"],
  "metrics": { "lighthouse": 98, "cls": 0.01 }
}`;

export function JsonViewerTool() {
  const [raw, setRaw] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<2 | 4 | 0>(2);

  const result = useMemo(() => formatJson(raw, indent), [raw, indent]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setIndent(2)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              indent === 2
                ? "bg-indigo-600 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            Format (2 spaces)
          </button>
          <button
            type="button"
            onClick={() => setIndent(4)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              indent === 4
                ? "bg-indigo-600 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            Format (4 spaces)
          </button>
          <button
            type="button"
            onClick={() => setIndent(0)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              indent === 0
                ? "bg-indigo-600 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            Minify
          </button>
        </div>

        <CopyButton text={result.output} label="Copy Output" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label
            htmlFor="json-input"
            className="text-xs font-semibold text-slate-700"
          >
            Input JSON
          </label>
          <textarea
            id="json-input"
            rows={12}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            spellCheck={false}
            className="mt-1 w-full rounded-xl border border-slate-300 p-3 font-mono text-xs focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              Validated Output
            </span>
            {result.valid && result.stats ? (
              <span className="text-xs text-emerald-700">
                Valid • {result.stats.keys} keys • depth {result.stats.depth} •{" "}
                {result.stats.bytes} B
              </span>
            ) : null}
          </div>
          {result.valid ? (
            <pre className="mt-1 h-[278px] overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-slate-100">
              <code>{result.output}</code>
            </pre>
          ) : (
            <div className="mt-1 rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-700">
              <p className="font-semibold">Invalid JSON</p>
              <p className="mt-1 font-mono">{result.error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
