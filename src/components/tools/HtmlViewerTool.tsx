"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { inspectHtmlStats } from "@/lib/tools/dev-tools";

const SAMPLE_HTML = `<article style="font-family: system-ui; padding: 16px;">
  <h1 style="margin: 0 0 8px; color: #1e293b;">Hello from HTML Viewer</h1>
  <p style="color: #475569; line-height: 1.5;">
    Preview markup safely in a sandboxed iframe.
  </p>
  <a href="https://example.com" style="color: #4f46e5;">Sample Link</a>
</article>`;

export function HtmlViewerTool() {
  const [html, setHtml] = useState(SAMPLE_HTML);
  const stats = useMemo(() => inspectHtmlStats(html), [html]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-3 text-xs text-slate-600">
          <span>Tags: {stats.elements}</span>
          <span>Headings: {stats.headings}</span>
          <span>Links: {stats.links}</span>
          <span>Images: {stats.images}</span>
          <span>Size: {stats.bytes} B</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setHtml(html.replace(/\s+/g, " ").replace(/>\s+</g, "><").trim())
            }
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Minify HTML
          </button>
          <CopyButton text={html} label="Copy HTML" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label
            htmlFor="html-source"
            className="text-xs font-semibold text-slate-700"
          >
            HTML Source
          </label>
          <textarea
            id="html-source"
            rows={12}
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            spellCheck={false}
            className="mt-1 w-full rounded-xl border border-slate-300 p-3 font-mono text-xs focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <span className="text-xs font-semibold text-slate-700">
            Sandboxed Preview
          </span>
          <iframe
            title="HTML live preview"
            sandbox=""
            srcDoc={html}
            className="mt-1 h-[278px] w-full rounded-xl border border-slate-300 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
