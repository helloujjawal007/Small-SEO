"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import {
  generateLoremIpsum,
  generateSlug,
  transformText,
  type LineTransformAction,
} from "@/lib/tools/extra-tools";

export function OnlineTextEditorTool() {
  const [text, setText] = useState(
    "banana\napple\nbanana\n  cherry  \n\napple"
  );
  const [findStr, setFindStr] = useState("");
  const [replaceStr, setReplaceStr] = useState("");

  function applyAction(action: LineTransformAction) {
    setText((prev) => transformText(prev, action));
  }

  function handleReplaceAll() {
    if (!findStr) return;
    setText((prev) => prev.split(findStr).join(replaceStr));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["dedupe", "Remove Duplicate Lines"],
            ["sort-asc", "Sort A → Z"],
            ["sort-desc", "Sort Z → A"],
            ["trim", "Trim Lines"],
            ["remove-empty", "Remove Empty Lines"],
            ["strip-html", "Strip HTML Tags"],
          ] as [LineTransformAction, string][]
        ).map(([action, label]) => (
          <button
            key={action}
            type="button"
            onClick={() => applyAction(action)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <input
          type="text"
          value={findStr}
          onChange={(e) => setFindStr(e.target.value)}
          placeholder="Find text..."
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
        />
        <input
          type="text"
          value={replaceStr}
          onChange={(e) => setReplaceStr(e.target.value)}
          placeholder="Replace with..."
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
        />
        <button
          type="button"
          onClick={handleReplaceAll}
          className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Replace All
        </button>
      </div>

      <div>
        <div className="mb-1.5 flex justify-end">
          <CopyButton text={text} label="Copy Text" />
        </div>
        <textarea
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs focus:border-blue-500 focus:outline-none"
        />
      </div>
    </div>
  );
}

export function SlugGeneratorTool() {
  const [title, setTitle] = useState("10 Best Technical SEO Tips for 2026!");
  const [removeStopWords, setRemoveStopWords] = useState(true);

  const slug = useMemo(
    () => generateSlug(title, removeStopWords),
    [title, removeStopWords]
  );

  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="slug-input"
          className="text-xs font-semibold text-slate-700"
        >
          Article Title or Headline
        </label>
        <input
          id="slug-input"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
        />
      </div>

      <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
        <input
          type="checkbox"
          checked={removeStopWords}
          onChange={(e) => setRemoveStopWords(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-blue-600"
        />
        Remove common stop words (a, the, for, in, of...)
      </label>

      <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <code className="break-all font-mono text-sm font-semibold text-blue-700">
          /{slug}
        </code>
        <CopyButton text={slug} label="Copy Slug" />
      </div>
    </div>
  );
}

export function LoremIpsumTool() {
  const [count, setCount] = useState(3);
  const [mode, setMode] = useState<"paragraphs" | "sentences" | "words">(
    "paragraphs"
  );

  const output = useMemo(() => generateLoremIpsum(count, mode), [count, mode]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="number"
          min={1}
          max={50}
          value={count}
          onChange={(e) => setCount(Number(e.target.value) || 1)}
          aria-label="Count"
          className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={mode}
          onChange={(e) =>
            setMode(e.target.value as "paragraphs" | "sentences" | "words")
          }
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="paragraphs">Paragraphs</option>
          <option value="sentences">Sentences</option>
          <option value="words">Words</option>
        </select>
        <CopyButton text={output} label="Copy Text" />
      </div>

      <textarea
        rows={8}
        readOnly
        value={output}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700"
      />
    </div>
  );
}
