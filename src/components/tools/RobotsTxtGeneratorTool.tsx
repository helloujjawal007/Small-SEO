"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { generateRobotsTxt } from "@/lib/tools/robots-sitemap";

export function RobotsTxtGeneratorTool() {
  const [userAgent, setUserAgent] = useState("*");
  const [allowText, setAllowText] = useState("/");
  const [disallowText, setDisallowText] = useState("/admin/\n/api/");
  const [crawlDelay, setCrawlDelay] = useState("");
  const [sitemapUrl, setSitemapUrl] = useState("https://example.com/sitemap.xml");

  const output = useMemo(
    () =>
      generateRobotsTxt({
        rules: [
          {
            userAgent,
            allow: allowText.split("\n"),
            disallow: disallowText.split("\n"),
            crawlDelay: crawlDelay ? Number(crawlDelay) : undefined,
          },
        ],
        sitemapUrl,
      }),
    [userAgent, allowText, disallowText, crawlDelay, sitemapUrl]
  );

  function applyPreset(preset: "allow-all" | "block-all" | "standard") {
    if (preset === "allow-all") {
      setUserAgent("*");
      setAllowText("/");
      setDisallowText("");
    } else if (preset === "block-all") {
      setUserAgent("*");
      setAllowText("");
      setDisallowText("/");
    } else {
      setUserAgent("*");
      setAllowText("/");
      setDisallowText("/admin/\n/api/\n/private/");
    }
  }

  function downloadFile() {
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "robots.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset("standard")}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Standard Preset
          </button>
          <button
            type="button"
            onClick={() => applyPreset("allow-all")}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Allow All Bots
          </button>
          <button
            type="button"
            onClick={() => applyPreset("block-all")}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Disallow All
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ua"
              className="text-xs font-semibold text-slate-700"
            >
              User-agent
            </label>
            <input
              id="ua"
              type="text"
              value={userAgent}
              onChange={(e) => setUserAgent(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="delay"
              className="text-xs font-semibold text-slate-700"
            >
              Crawl-delay (seconds, optional)
            </label>
            <input
              id="delay"
              type="number"
              min={0}
              value={crawlDelay}
              onChange={(e) => setCrawlDelay(e.target.value)}
              placeholder="e.g. 5"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="allow-paths"
            className="text-xs font-semibold text-slate-700"
          >
            Allow Paths (one per line)
          </label>
          <textarea
            id="allow-paths"
            rows={2}
            value={allowText}
            onChange={(e) => setAllowText(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
          />
        </div>

        <div>
          <label
            htmlFor="disallow-paths"
            className="text-xs font-semibold text-slate-700"
          >
            Disallow Paths (one per line)
          </label>
          <textarea
            id="disallow-paths"
            rows={3}
            value={disallowText}
            onChange={(e) => setDisallowText(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
          />
        </div>

        <div>
          <label
            htmlFor="sitemap-url"
            className="text-xs font-semibold text-slate-700"
          >
            Sitemap URL
          </label>
          <input
            id="sitemap-url"
            type="url"
            value={sitemapUrl}
            onChange={(e) => setSitemapUrl(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">
            robots.txt Output
          </span>
          <div className="flex gap-2">
            <CopyButton text={output} />
            <button
              type="button"
              onClick={downloadFile}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        </div>
        <pre className="min-h-[260px] overflow-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
          <code>{output}</code>
        </pre>
      </div>
    </div>
  );
}
