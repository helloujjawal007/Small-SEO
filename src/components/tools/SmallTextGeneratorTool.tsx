"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import {
  toSmallCaps,
  toSubscript,
  toSuperscript,
} from "@/lib/tools/text-tools";

const INVISIBLE_CHARS = [
  { name: "Zero Width Space (U+200B)", char: "\u200B" },
  { name: "Hangul Filler (U+3164)", char: "\u3164" },
  { name: "Braille Blank (U+2800)", char: "\u2800" },
];

export function SmallTextGeneratorTool() {
  const [text, setText] = useState("ToolCraft SEO");

  const variants = useMemo(
    () => [
      { label: "Small Caps", value: toSmallCaps(text) },
      { label: "Superscript", value: toSuperscript(text) },
      { label: "Subscript", value: toSubscript(text) },
    ],
    [text]
  );

  return (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="small-text-input"
          className="text-xs font-semibold text-slate-700"
        >
          Input Text
        </label>
        <input
          id="small-text-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {variants.map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">
                {item.label}
              </p>
              <p className="mt-2 break-all text-lg font-medium text-slate-900">
                {item.value || "—"}
              </p>
            </div>
            <div className="mt-3">
              <CopyButton text={item.value} label={`Copy ${item.label}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-semibold text-slate-900">
          Invisible Characters (One-Click Copy)
        </p>
        <p className="mt-1 text-xs text-slate-600">
          Useful for blank spacing in social bios or form validation testing.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {INVISIBLE_CHARS.map((item) => (
            <CopyButton key={item.name} text={item.char} label={item.name} />
          ))}
        </div>
      </div>
    </div>
  );
}
