"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import {
  binaryToText,
  textToBinary,
  textToHex,
} from "@/lib/tools/text-tools";

export function TextToBinaryTool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState("Hello SEO");

  const encoded = useMemo(
    () => ({
      binary: textToBinary(input),
      hex: textToHex(input),
    }),
    [input]
  );

  const decoded = useMemo(() => binaryToText(input), [input]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            setMode("encode");
            setInput("Hello SEO");
          }}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            mode === "encode"
              ? "bg-indigo-600 text-white"
              : "border border-slate-200 bg-white text-slate-700"
          }`}
        >
          Text → Binary &amp; Hex
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("decode");
            setInput("01001000 01101001");
          }}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            mode === "decode"
              ? "bg-indigo-600 text-white"
              : "border border-slate-200 bg-white text-slate-700"
          }`}
        >
          Binary → Text
        </button>
      </div>

      <div>
        <label
          htmlFor="bin-input"
          className="text-xs font-semibold text-slate-700"
        >
          {mode === "encode" ? "UTF-8 Text Input" : "8-Bit Binary Input"}
        </label>
        <textarea
          id="bin-input"
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 p-3 font-mono text-xs focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {mode === "encode" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Binary (8-bit)
              </span>
              <CopyButton text={encoded.binary} />
            </div>
            <pre className="min-h-24 overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-slate-100 whitespace-pre-wrap">
              {encoded.binary}
            </pre>
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Hexadecimal
              </span>
              <CopyButton text={encoded.hex} />
            </div>
            <pre className="min-h-24 overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-slate-100 whitespace-pre-wrap">
              {encoded.hex}
            </pre>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              Decoded UTF-8 Text
            </span>
            <CopyButton text={decoded.text} />
          </div>
          {decoded.error ? (
            <p className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
              {decoded.error}
            </p>
          ) : (
            <div className="min-h-20 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-900">
              {decoded.text || "—"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
