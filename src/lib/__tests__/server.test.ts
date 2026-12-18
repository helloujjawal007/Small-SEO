import { describe, expect, it } from "vitest";
import {
  checkRateLimit,
  getCached,
  setCached,
} from "@/lib/server/rate-limit-cache";
import { parseHtmlForSeo } from "@/lib/server/seo-parser";
import { validatePublicHttpUrl } from "@/lib/server/url-guard";

describe("URL SSRF guard", () => {
  it("blocks private and loopback hosts", () => {
    expect(validatePublicHttpUrl("http://localhost:3000").error).toBeDefined();
    expect(validatePublicHttpUrl("http://127.0.0.1/admin").error).toBeDefined();
    expect(validatePublicHttpUrl("http://192.168.1.1").error).toBeDefined();
    expect(validatePublicHttpUrl("http://10.0.0.1").error).toBeDefined();
  });

  it("allows and normalizes public HTTP/HTTPS URLs", () => {
    const res = validatePublicHttpUrl("example.com/test");
    expect(res.error).toBeUndefined();
    expect(res.url?.toString()).toBe("https://example.com/test");
  });
});

describe("Rate limiter and cache", () => {
  it("enforces request limits per key", () => {
    const key = `test-ip-${Date.now()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(false);
  });

  it("stores and retrieves cached values", () => {
    setCached("k1", { ok: true }, 10_000);
    expect(getCached<{ ok: boolean }>("k1")).toEqual({ ok: true });
  });
});

describe("SEO HTML parser", () => {
  it("scores a well-structured HTML document at 100", () => {
    const html = `
      <!doctype html>
      <html>
        <head>
          <title>Modern Technical SEO Guide for Fast Sites</title>
          <meta name="description" content="Learn how to optimize Core Web Vitals, meta tags, canonicals, and headings for better organic search rankings." />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="canonical" href="https://example.com/guide" />
          <meta property="og:title" content="Modern Technical SEO Guide" />
          <meta property="og:description" content="Complete technical SEO checklist." />
        </head>
        <body>
          <h1>Modern Technical SEO Guide</h1>
          <img src="/hero.webp" alt="SEO architecture diagram" />
        </body>
      </html>
    `;
    const report = parseHtmlForSeo(html);
    expect(report.score).toBe(100);
    expect(report.headings.h1).toBe(1);
    expect(report.images.missingAlt).toBe(0);
  });
});
