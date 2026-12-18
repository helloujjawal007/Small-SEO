"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, XCircle } from "lucide-react";
import type { ParsedMetaReport } from "@/lib/server/seo-parser";

interface SeoAuditResponse extends ParsedMetaReport {
  url: string;
  status: number;
  durationMs: number;
  cached?: boolean;
}

export function SeoAuditTool({
  slug,
  mode,
}: {
  slug: "seo-score-checker" | "meta-tags-analyzer";
  mode: "score" | "meta";
}) {
  const [url, setUrl] = useState("https://example.com");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<SeoAuditResponse | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/tools/${slug}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Request failed.");
        setData(null);
      } else {
        setData(json as SeoAuditResponse);
      }
    } catch {
      setError("Network error while contacting server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          aria-label="Target URL"
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {mode === "score" ? "Run SEO Audit" : "Analyze Meta Tags"}
        </button>
      </form>

      {error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          {error}
        </div>
      ) : null}

      {data ? (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-center">
              <p className="text-3xl font-bold text-indigo-900">
                {data.score}/100
              </p>
              <p className="text-xs font-medium text-indigo-700">SEO Score</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">{data.status}</p>
              <p className="text-xs text-slate-500">HTTP Status</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">
                {data.headings.h1} / {data.headings.h2} / {data.headings.h3}
              </p>
              <p className="text-xs text-slate-500">H1 / H2 / H3</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xl font-bold text-slate-900">
                {data.durationMs} ms
              </p>
              <p className="text-xs text-slate-500">Fetch Time</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {data.checks.map((check) => (
              <div
                key={check.id}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                {check.status === "pass" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : check.status === "warn" ? (
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      {check.label}
                    </p>
                    <span className="text-xs font-mono text-slate-500">
                      {check.points}/{check.maxPoints}
                    </span>
                  </div>
                  <p className="mt-1 break-words text-xs text-slate-600">
                    {check.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
              Extracted Metadata
            </h3>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="grid gap-1 sm:grid-cols-4">
                <dt className="font-semibold text-slate-600">Title</dt>
                <dd className="text-slate-900 sm:col-span-3">
                  {data.title || "—"}
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-4">
                <dt className="font-semibold text-slate-600">Description</dt>
                <dd className="text-slate-900 sm:col-span-3">
                  {data.description || "—"}
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-4">
                <dt className="font-semibold text-slate-600">Canonical</dt>
                <dd className="break-all text-slate-900 sm:col-span-3">
                  {data.canonical || "—"}
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-4">
                <dt className="font-semibold text-slate-600">Robots</dt>
                <dd className="text-slate-900 sm:col-span-3">
                  {data.robots || "Not specified (defaults to index, follow)"}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      ) : null}
    </div>
  );
}
