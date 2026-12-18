"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { decodeBase64Utf8, encodeBase64Utf8 } from "@/lib/tools/extra-tools";

export function SvgConverterTool() {
  const [svgCode, setSvgCode] = useState(
    `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="24" fill="#2563eb"/>
  <text x="64" y="76" font-size="52" font-family="system-ui" font-weight="bold" text-anchor="middle" fill="#fff">TC</text>
</svg>`
  );
  const [scale, setScale] = useState<1 | 2 | 4>(2);
  const [error, setError] = useState("");

  function convertAndDownload(format: "image/png" | "image/webp") {
    setError("");
    const blob = new Blob([svgCode], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new window.Image();
    img.onload = () => {
      const w = (img.width || 256) * scale;
      const h = (img.height || 256) * scale;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob((out) => {
          if (out) {
            const outUrl = URL.createObjectURL(out);
            const a = document.createElement("a");
            a.href = outUrl;
            a.download = `converted.${format === "image/png" ? "png" : "webp"}`;
            a.click();
            URL.revokeObjectURL(outUrl);
          }
        }, format);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Invalid SVG markup. Make sure xmlns is present.");
    };
    img.src = url;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700">Scale:</span>
          {([1, 2, 4] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScale(s)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                scale === s
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => convertAndDownload("image/png")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-semibold text-white hover:bg-orange-600"
          >
            <Download className="h-3.5 w-3.5" />
            Export PNG
          </button>
          <button
            type="button"
            onClick={() => convertAndDownload("image/webp")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Download className="h-3.5 w-3.5" />
            Export WebP
          </button>
        </div>
      </div>

      {error ? (
        <p className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">{error}</p>
      ) : null}

      <textarea
        rows={8}
        value={svgCode}
        onChange={(e) => setSvgCode(e.target.value)}
        className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs"
      />
    </div>
  );
}

export function Base64UrlTool() {
  const [mode, setMode] = useState<"b64-enc" | "b64-dec" | "url-enc" | "url-dec">(
    "b64-enc"
  );
  const [input, setInput] = useState("https://toolcraft.example.com/?q=seo tools");

  const output = useMemo(() => {
    try {
      switch (mode) {
        case "b64-enc":
          return { text: encodeBase64Utf8(input) };
        case "b64-dec":
          return decodeBase64Utf8(input);
        case "url-enc":
          return { text: encodeURIComponent(input) };
        case "url-dec":
          return { text: decodeURIComponent(input) };
      }
    } catch {
      return { text: "", error: "Could not decode input." };
    }
  }, [mode, input]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["b64-enc", "Base64 Encode"],
            ["b64-dec", "Base64 Decode"],
            ["url-enc", "URL Encode"],
            ["url-dec", "URL Decode"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              mode === id
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <textarea
        rows={4}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs"
      />

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Output</span>
          <CopyButton text={output.text} />
        </div>
        {output.error ? (
          <p className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">
            {output.error}
          </p>
        ) : (
          <pre className="min-h-20 overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-slate-100 whitespace-pre-wrap">
            {output.text}
          </pre>
        )}
      </div>
    </div>
  );
}

export function HashPasswordTool() {
  const [input, setInput] = useState("toolcraft-seo");
  const [sha256, setSha256] = useState("");
  const [pwLength, setPwLength] = useState(16);
  const [password, setPassword] = useState("");

  async function computeHash(val: string) {
    setInput(val);
    if (!val) {
      setSha256("");
      return;
    }
    const buf = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(val)
    );
    const hex = Array.from(new Uint8Array(buf), (b) =>
      b.toString(16).padStart(2, "0")
    ).join("");
    setSha256(hex);
  }

  function generatePassword() {
    const charset =
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
    const arr = new Uint32Array(pwLength);
    crypto.getRandomValues(arr);
    setPassword(
      Array.from(arr, (n) => charset[n % charset.length]).join("")
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-bold text-slate-900 uppercase">
          SHA-256 Hash Generator
        </p>
        <input
          type="text"
          value={input}
          onChange={(e) => void computeHash(e.target.value)}
          placeholder="Enter text to hash..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={() => void computeHash(input)}
          className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Compute SHA-256
        </button>
        {sha256 ? (
          <div className="space-y-1.5">
            <div className="flex justify-end">
              <CopyButton text={sha256} label="Copy Hash" />
            </div>
            <p className="break-all rounded-lg bg-slate-900 p-3 font-mono text-xs text-slate-100">
              {sha256}
            </p>
          </div>
        ) : null}
      </div>

      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-bold text-slate-900 uppercase">
          Strong Password Generator
        </p>
        <div className="flex items-center gap-3">
          <label
            htmlFor="pw-len"
            className="text-xs font-medium text-slate-700"
          >
            Length: {pwLength}
          </label>
          <input
            id="pw-len"
            type="range"
            min={8}
            max={48}
            value={pwLength}
            onChange={(e) => setPwLength(Number(e.target.value))}
            className="flex-1 accent-orange-500"
          />
          <button
            type="button"
            onClick={generatePassword}
            className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-semibold text-white hover:bg-orange-600"
          >
            Generate
          </button>
        </div>
        {password ? (
          <div className="flex items-center justify-between gap-2 rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <code className="break-all font-mono text-sm font-semibold text-slate-900">
              {password}
            </code>
            <CopyButton text={password} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
