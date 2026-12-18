"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import {
  analyzeTextStats,
  convertCase,
  type CaseFormat,
} from "@/lib/tools/text-tools";

const CASE_OPTIONS: { id: CaseFormat; label: string }[] = [
  { id: "upper", label: "UPPERCASE" },
  { id: "lower", label: "lowercase" },
  { id: "title", label: "Title Case" },
  { id: "sentence", label: "Sentence case" },
  { id: "camel", label: "camelCase" },
  { id: "snake", label: "snake_case" },
];

export function WordCounterTool() {
  const [text, setText] = useState(
    "Fast websites win users and search rankings. Keep your copy clear, scannable, and concise."
  );

  const stats = useMemo(() => analyzeTextStats(text), [text]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "Words", value: stats.words },
          { label: "Characters", value: stats.characters },
          { label: "No Spaces", value: stats.charactersNoSpaces },
          { label: "Sentences", value: stats.sentences },
          { label: "Paragraphs", value: stats.paragraphs },
          {
            label: "Read Time",
            value: stats.words ? `${stats.readingTimeMinutes} min` : "0 min",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center"
          >
            <p className="text-xl font-bold text-slate-900">{item.value}</p>
            <p className="text-[11px] font-medium text-slate-500">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700">
            Your Text
          </span>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={text} label="Copy Text" />
            <button
              type="button"
              onClick={() => setText("")}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Clear
            </button>
          </div>
        </div>
        <textarea
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your text here..."
          className="w-full rounded-xl border border-slate-300 p-4 text-sm leading-relaxed focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold text-slate-600">
          Convert Case:
        </span>
        {CASE_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setText(convertCase(text, opt.id))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-indigo-300 hover:text-indigo-600"
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
