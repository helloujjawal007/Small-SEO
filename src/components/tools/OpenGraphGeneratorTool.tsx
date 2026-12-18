"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import {
  generateOpenGraphTags,
  type OpenGraphInput,
} from "@/lib/tools/meta-tags";

export function OpenGraphGeneratorTool() {
  const [form, setForm] = useState<OpenGraphInput>({
    title: "Modern SEO Toolkit for Fast Websites",
    description:
      "Audit meta tags, compress images locally, and inspect redirects with zero tracking walls.",
    url: "https://example.com/seo-toolkit",
    siteName: "ToolCraft",
    type: "website",
    imageUrl: "https://example.com/og-cover.png",
    twitterCard: "summary_large_image",
    twitterHandle: "@toolcraft",
  });

  const output = useMemo(() => generateOpenGraphTags(form), [form]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="og-title"
            className="text-xs font-semibold text-slate-700"
          >
            Social Title (og:title)
          </label>
          <input
            id="og-title"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="og-desc"
            className="text-xs font-semibold text-slate-700"
          >
            Social Description (og:description)
          </label>
          <textarea
            id="og-desc"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="og-url"
              className="text-xs font-semibold text-slate-700"
            >
              Page URL (og:url)
            </label>
            <input
              id="og-url"
              type="url"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="og-site"
              className="text-xs font-semibold text-slate-700"
            >
              Site Name (og:site_name)
            </label>
            <input
              id="og-site"
              type="text"
              value={form.siteName}
              onChange={(e) => setForm({ ...form, siteName: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="og-image"
            className="text-xs font-semibold text-slate-700"
          >
            Image URL (1200×630 recommended)
          </label>
          <input
            id="og-image"
            type="url"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="og-type"
              className="text-xs font-semibold text-slate-700"
            >
              og:type
            </label>
            <select
              id="og-type"
              value={form.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  type: e.target.value as OpenGraphInput["type"],
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="website">website</option>
              <option value="article">article</option>
              <option value="product">product</option>
              <option value="profile">profile</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="tw-card"
              className="text-xs font-semibold text-slate-700"
            >
              twitter:card
            </label>
            <select
              id="tw-card"
              value={form.twitterCard}
              onChange={(e) =>
                setForm({
                  ...form,
                  twitterCard: e.target.value as OpenGraphInput["twitterCard"],
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="summary_large_image">summary_large_image</option>
              <option value="summary">summary</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="tw-handle"
              className="text-xs font-semibold text-slate-700"
            >
              @handle
            </label>
            <input
              id="tw-handle"
              type="text"
              value={form.twitterHandle}
              onChange={(e) =>
                setForm({ ...form, twitterHandle: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Social Card Preview
          </p>
          <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex h-36 items-center justify-center bg-gradient-to-br from-indigo-500 to-sky-600 px-4 text-center text-xs font-medium text-white">
              {form.imageUrl
                ? `Preview Image: ${form.imageUrl}`
                : "No og:image set"}
            </div>
            <div className="p-3.5">
              <p className="text-[11px] font-medium text-slate-500 uppercase">
                {form.siteName || "example.com"}
              </p>
              <p className="mt-0.5 text-sm font-bold text-slate-900">
                {form.title || "Social Title"}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                {form.description || "Social description preview."}
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              Open Graph &amp; Twitter Meta Tags
            </span>
            <CopyButton text={output} label="Copy Tags" />
          </div>
          <pre className="max-h-64 overflow-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
            <code>{output}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
