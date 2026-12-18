"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

interface RedirectResult {
  startUrl: string;
  finalUrl: string;
  hopCount: number;
  loopDetected: boolean;
  hops: {
    url: string;
    status: number;
    location?: string;
    durationMs: number;
  }[];
}

export function RedirectCheckerTool() {
  const [url, setUrl] = useState("http://github.com");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<RedirectResult | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/redirect-checker/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to trace redirects.");
        setData(null);
      } else {
        setData(json as RedirectResult);
      }
    } catch {
      setError("Network error while tracing redirects.");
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
          placeholder="http://example.com"
          aria-label="URL to trace"
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Trace Redirects
        </button>
      </form>

      {error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      {data ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
            <span className="font-semibold text-slate-900">
              {data.hopCount} hop(s) • Final URL: {data.finalUrl}
            </span>
            {data.loopDetected ? (
              <span className="rounded bg-rose-100 px-2 py-0.5 font-semibold text-rose-700">
                Redirect loop detected
              </span>
            ) : null}
          </div>

          <div className="space-y-2">
            {data.hops.map((hop, idx) => (
              <div
                key={`${idx}-${hop.url}`}
                className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-800">
                      #{idx + 1} • HTTP {hop.status}
                    </span>
                    <span className="text-xs text-slate-500">
                      {hop.durationMs} ms
                    </span>
                  </div>
                  <p className="truncate font-mono text-xs text-slate-800">
                    {hop.url}
                  </p>
                  {hop.location ? (
                    <p className="flex items-center gap-1 truncate font-mono text-xs text-indigo-600">
                      <ArrowRight className="h-3 w-3 shrink-0" />
                      {hop.location}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
