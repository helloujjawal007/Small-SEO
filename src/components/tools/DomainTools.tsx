"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

interface DomainAgeResult {
  domain: string;
  registeredAt: string | null;
  expiresAt: string | null;
  updatedAt: string | null;
  ageYears: number | null;
  registrar: string;
}

export function DomainAgeTool() {
  const [domain, setDomain] = useState("github.com");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<DomainAgeResult | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/domain-age-checker/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: domain }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Lookup failed.");
        setData(null);
      } else {
        setData(json as DomainAgeResult);
      }
    } catch {
      setError("Network error during RDAP lookup.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="example.com"
          aria-label="Domain name"
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Check Domain Age
        </button>
      </form>

      {error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      {data ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <p className="text-[11px] font-semibold text-blue-700 uppercase">
              Domain Age
            </p>
            <p className="mt-1 text-xl font-bold text-blue-900">
              {data.ageYears !== null ? `${data.ageYears} years` : "Unknown"}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[11px] font-semibold text-slate-500 uppercase">
              Registered
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {data.registeredAt ? data.registeredAt.slice(0, 10) : "—"}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[11px] font-semibold text-slate-500 uppercase">
              Expires
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {data.expiresAt ? data.expiresAt.slice(0, 10) : "—"}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[11px] font-semibold text-slate-500 uppercase">
              Registrar
            </p>
            <p className="mt-1 truncate text-sm font-bold text-slate-900">
              {data.registrar || "—"}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

interface DnsResult {
  domain: string;
  a: string[];
  aaaa: string[];
  ns: string[];
  mx: { exchange: string; priority: number }[];
  txt: string[];
}

export function DomainHostingTool() {
  const [domain, setDomain] = useState("github.com");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<DnsResult | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/domain-hosting-checker/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: domain }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "DNS lookup failed.");
        setData(null);
      } else {
        setData(json as DnsResult);
      }
    } catch {
      setError("Network error during DNS lookup.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="example.com"
          aria-label="Domain name"
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Check DNS &amp; Hosting
        </button>
      </form>

      {error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      {data ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-bold text-slate-900 uppercase">A / AAAA Records</p>
            <ul className="mt-2 space-y-1 font-mono text-slate-700">
              {[...data.a, ...data.aaaa].map((ip) => (
                <li key={ip}>{ip}</li>
              ))}
              {data.a.length + data.aaaa.length === 0 ? <li>None</li> : null}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-bold text-slate-900 uppercase">Nameservers (NS)</p>
            <ul className="mt-2 space-y-1 font-mono text-slate-700">
              {data.ns.map((ns) => (
                <li key={ns}>{ns}</li>
              ))}
              {data.ns.length === 0 ? <li>None</li> : null}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-bold text-slate-900 uppercase">Mail Servers (MX)</p>
            <ul className="mt-2 space-y-1 font-mono text-slate-700">
              {data.mx.map((m) => (
                <li key={`${m.priority}-${m.exchange}`}>
                  [{m.priority}] {m.exchange}
                </li>
              ))}
              {data.mx.length === 0 ? <li>None</li> : null}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-bold text-slate-900 uppercase">TXT Records</p>
            <ul className="mt-2 space-y-1 font-mono text-slate-700">
              {data.txt.slice(0, 6).map((t, i) => (
                <li key={i} className="break-all">
                  {t}
                </li>
              ))}
              {data.txt.length === 0 ? <li>None</li> : null}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
