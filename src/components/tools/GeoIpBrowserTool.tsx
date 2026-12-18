"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface BrowserEnv {
  userAgent: string;
  language: string;
  platform: string;
  viewport: string;
  timezone: string;
}

interface GeoResult {
  ip: string;
  isPrivate: boolean;
  message?: string;
  country?: string;
  region?: string;
  city?: string;
  timezone?: string;
  isp?: string;
}

export function GeoIpBrowserTool() {
  const [browser, setBrowser] = useState<BrowserEnv | null>(null);
  const [ipInput, setIpInput] = useState("8.8.8.8");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [geo, setGeo] = useState<GeoResult | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setBrowser({
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform || "Unknown",
        viewport: `${window.innerWidth}×${window.innerHeight}px`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/geo-ip-locator/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ip: ipInput }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "IP lookup failed.");
        setGeo(null);
      } else {
        setGeo(json as GeoResult);
      }
    } catch {
      setError("Network error while looking up IP.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <h3 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
          Your Browser &amp; Device
        </h3>
        {browser ? (
          <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Viewport</dt>
              <dd className="font-semibold text-slate-900">
                {browser.viewport}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Language &amp; Timezone</dt>
              <dd className="font-semibold text-slate-900">
                {browser.language} • {browser.timezone}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-slate-500">User-Agent</dt>
              <dd className="break-all font-mono text-slate-800">
                {browser.userAgent}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 text-xs text-slate-500">Detecting browser...</p>
        )}
      </div>

      <form onSubmit={handleLookup} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={ipInput}
          onChange={(e) => setIpInput(e.target.value)}
          placeholder="Enter public IP (leave blank for your IP)"
          aria-label="IP Address"
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Lookup IP
        </button>
      </form>

      {error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      {geo ? (
        geo.isPrivate ? (
          <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
            {geo.message}
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">IP Address</p>
              <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                {geo.ip}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">Location</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {[geo.city, geo.region, geo.country].filter(Boolean).join(", ")}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">ISP / Org</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {geo.isp || "—"}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">Timezone</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {geo.timezone || "—"}
              </p>
            </div>
          </div>
        )
      ) : null}
    </div>
  );
}
