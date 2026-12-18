import type { Metadata } from "next";
import { SITE_NAME, TOOLS } from "@/data/tools";

export const metadata: Metadata = {
  title: "About & Crawler Policy",
  description: `Architecture, crawler User-Agent disclosure, and ethical guidelines for ${SITE_NAME}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        About {SITE_NAME} &amp; Crawler Policy
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600">
        <p>
          {SITE_NAME} is a clean, modern rebuild of essential SEO, content,
          image, and developer utilities—currently shipping {TOOLS.length}{" "}
          focused tools built with Next.js App Router, TypeScript, and Tailwind
          CSS.
        </p>
        <p>
          <strong>Identifiable Crawler User-Agent:</strong> When you run an
          on-page SEO audit, meta tag analysis, or redirect check, our server
          identifies itself with{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
            ToolCraftBot/1.0
          </code>
          .
        </p>
        <p>
          <strong>Security &amp; Rate Limiting:</strong> Server endpoints enforce
          per-IP rate limits, 8–10 second fetch timeouts, and strict SSRF
          protection that blocks private, loopback, and internal network
          addresses.
        </p>
      </div>
    </div>
  );
}
