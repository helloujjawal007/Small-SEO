"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

interface SpeedResult {
  mode: "lighthouse" | "server-timing";
  url: string;
  strategy: string;
  performanceScore?: number;
  lcp?: string;
  cls?: string;
  fcp?: string;
  ttfb?: string;
  status?: number;
  ttfbMs?: number;
  totalMs?: number;
  payloadKb?: number;
  encoding?: string;
  scriptsCount?: number;
  stylesCount?: number;
}

export function PageSpeedTestTool() {
  const [url, setUrl] = useState("https://example.com");
  const [strategy, setStrategy] = useState<"mobile" | "desktop">("mobile");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<SpeedResult | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/page-speed-test/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, strategy }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Speed test failed.");
        setData(null);
      } else {
        setData(json as SpeedResult);
      }
    } catch {
      setError("Network error while running speed test.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          aria-label="URL to test"
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
        />
        <select
          value={strategy}
          onChange={(e) =>
            setStrategy(e.target.value as "mobile" | "desktop")
          }
          aria-label="Device strategy"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
        >
          <option value="mobile">Mobile</option>
          <option value="desktop">Desktop</option>
        </select>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Run Speed Test
        </button>
      </form>

      {error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      {data && data.mode === "lighthouse" ? (
        <div className="grid gap-3 sm:grid-cols-5">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-center">
            <p className="text-2xl font-bold text-indigo-900">
              {data.performanceScore}
            </p>
            <p className="text-xs text-indigo-700">Lighthouse</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-lg font-bold text-slate-900">{data.lcp}</p>
            <p className="text-xs text-slate-500">LCP</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-lg font-bold text-slate-900">{data.fcp}</p>
            <p className="text-xs text-slate-500">FCP</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-lg font-bold text-slate-900">{data.cls}</p>
            <p className="text-xs text-slate-500">CLS</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-lg font-bold text-slate-900">{data.ttfb}</p>
            <p className="text-xs text-slate-500">TTFB</p>
          </div>
        </div>
      ) : null}

      {data && data.mode === "server-timing" ? (
        <div className="space-y-3">
          <p className="rounded-lg bg-sky-50 px-3 py-2 text-xs text-sky-800">
            Live server timing mode (set <code>PAGESPEED_API_KEY</code> on the
            server to enable full Google Lighthouse Core Web Vitals).
          </p>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">
                {data.ttfbMs} ms
              </p>
              <p className="text-xs text-slate-500">TTFB</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">
                {data.totalMs} ms
              </p>
              <p className="text-xs text-slate-500">HTML Download</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">
                {data.payloadKb} KB
              </p>
              <p className="text-xs text-slate-500">HTML Payload</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">
                {data.encoding}
              </p>
              <p className="text-xs text-slate-500">Compression</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">
                {data.scriptsCount} / {data.stylesCount}
              </p>
              <p className="text-xs text-slate-500">Scripts / CSS</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
