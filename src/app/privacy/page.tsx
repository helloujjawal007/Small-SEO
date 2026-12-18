import type { Metadata } from "next";
import { SITE_NAME } from "@/data/tools";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} handles browser-side processing, temporary server checks, and user privacy.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600">
        <p>
          <strong>Client-side tools:</strong> All browser-based utilities on{" "}
          {SITE_NAME} (including Image Compressor, Favicon Generator, Meta Tag
          Generator, JSON Viewer, Word Counter, and Calculators) execute
          entirely in your browser memory. Files, images, and text inputs are
          never uploaded to our servers.
        </p>
        <p>
          <strong>Server-backed diagnostics:</strong> Tools labeled{" "}
          <em>Live server check</em> (Website SEO Score Checker, Meta Tags
          Analyzer, Redirect Checker, Server Status, Page Speed Test, and GEO IP
          Locator) send only the target URL or IP you submit to our API route so
          the server can fetch public headers or HTML on your behalf.
        </p>
        <p>
          <strong>No persistent storage:</strong> We do not persist uploaded
          files or personal tool inputs to a database. Short-lived in-memory
          caches (1–5 minutes) may hold public URL audit results to prevent
          redundant requests to target websites.
        </p>
        <p>
          <strong>No ad-blocker walls:</strong> We do not block visitors using
          privacy extensions or ad blockers.
        </p>
      </div>
    </div>
  );
}
