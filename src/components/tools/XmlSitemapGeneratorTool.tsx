"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import {
  generateXmlSitemap,
  type ChangeFreq,
} from "@/lib/tools/robots-sitemap";

export function XmlSitemapGeneratorTool() {
  const [rawUrls, setRawUrls] = useState(
    "https://example.com/\nhttps://example.com/about\nhttps://example.com/blog\nhttps://example.com/contact"
  );
  const [lastmod, setLastmod] = useState("2026-12-18");
  const [changefreq, setChangefreq] = useState<ChangeFreq>("weekly");
  const [priority, setPriority] = useState("0.8");

  const result = useMemo(
    () =>
      generateXmlSitemap({
        rawUrls,
        lastmod,
        changefreq,
        priority,
      }),
    [rawUrls, lastmod, changefreq, priority]
  );

  function downloadXml() {
    const blob = new Blob([result.xml], {
      type: "application/xml;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sitemap.xml";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="sitemap-urls"
            className="text-xs font-semibold text-slate-700"
          >
            URLs (one absolute https:// URL per line)
          </label>
          <textarea
            id="sitemap-urls"
            rows={7}
            value={rawUrls}
            onChange={(e) => setRawUrls(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="sm-lastmod"
              className="text-xs font-semibold text-slate-700"
            >
              Last Modified
            </label>
            <input
              id="sm-lastmod"
              type="date"
              value={lastmod}
              onChange={(e) => setLastmod(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="sm-freq"
              className="text-xs font-semibold text-slate-700"
            >
              Changefreq
            </label>
            <select
              id="sm-freq"
              value={changefreq}
              onChange={(e) => setChangefreq(e.target.value as ChangeFreq)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="daily">daily</option>
              <option value="weekly">weekly</option>
              <option value="monthly">monthly</option>
              <option value="yearly">yearly</option>
              <option value="always">always</option>
              <option value="hourly">hourly</option>
              <option value="never">never</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="sm-priority"
              className="text-xs font-semibold text-slate-700"
            >
              Priority
            </label>
            <select
              id="sm-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="1.0">1.0</option>
              <option value="0.8">0.8</option>
              <option value="0.6">0.6</option>
              <option value="0.5">0.5</option>
              <option value="0.3">0.3</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-xs">
          <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
            Valid URLs: {result.validUrls.length}
          </span>
          {result.invalidUrls.length > 0 ? (
            <span className="rounded-md bg-amber-50 px-2.5 py-1 font-medium text-amber-700">
              Skipped invalid: {result.invalidUrls.length}
            </span>
          ) : null}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">
            sitemap.xml Output
          </span>
          <div className="flex gap-2">
            <CopyButton text={result.xml} />
            <button
              type="button"
              onClick={downloadXml}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        </div>
        <pre className="max-h-80 overflow-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
          <code>{result.xml}</code>
        </pre>
      </div>
    </div>
  );
}
