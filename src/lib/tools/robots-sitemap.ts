export interface RobotsRule {
  userAgent: string;
  allow: string[];
  disallow: string[];
  crawlDelay?: number;
}

export interface RobotsInput {
  rules: RobotsRule[];
  sitemapUrl?: string;
}

export function generateRobotsTxt(input: RobotsInput): string {
  const blocks: string[] = [];

  for (const rule of input.rules) {
    const agent = rule.userAgent.trim() || "*";
    const lines: string[] = [`User-agent: ${agent}`];

    for (const path of rule.allow) {
      const cleaned = path.trim();
      if (cleaned) lines.push(`Allow: ${cleaned}`);
    }
    for (const path of rule.disallow) {
      const cleaned = path.trim();
      if (cleaned) lines.push(`Disallow: ${cleaned}`);
    }
    if (rule.allow.every((p) => !p.trim()) && rule.disallow.every((p) => !p.trim())) {
      lines.push("Disallow:");
    }
    if (rule.crawlDelay && rule.crawlDelay > 0) {
      lines.push(`Crawl-delay: ${rule.crawlDelay}`);
    }

    blocks.push(lines.join("\n"));
  }

  if (input.sitemapUrl && input.sitemapUrl.trim()) {
    blocks.push(`Sitemap: ${input.sitemapUrl.trim()}`);
  }

  return blocks.join("\n\n") + "\n";
}

export type ChangeFreq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export interface SitemapInput {
  rawUrls: string;
  lastmod?: string;
  changefreq?: ChangeFreq;
  priority?: string;
}

export interface SitemapResult {
  xml: string;
  validUrls: string[];
  invalidUrls: string[];
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function generateXmlSitemap(input: SitemapInput): SitemapResult {
  const lines = input.rawUrls
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const validUrls: string[] = [];
  const invalidUrls: string[] = [];

  for (const line of lines) {
    try {
      const parsed = new URL(line);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        invalidUrls.push(line);
        continue;
      }
      const normalized = parsed.toString();
      if (!seen.has(normalized)) {
        seen.add(normalized);
        validUrls.push(normalized);
      }
    } catch {
      invalidUrls.push(line);
    }
  }

  const urlNodes = validUrls
    .map((url) => {
      const inner: string[] = [`    <loc>${escapeXml(url)}</loc>`];
      if (input.lastmod && input.lastmod.trim()) {
        inner.push(`    <lastmod>${escapeXml(input.lastmod.trim())}</lastmod>`);
      }
      if (input.changefreq) {
        inner.push(`    <changefreq>${input.changefreq}</changefreq>`);
      }
      if (input.priority && input.priority.trim()) {
        inner.push(`    <priority>${escapeXml(input.priority.trim())}</priority>`);
      }
      return `  <url>\n${inner.join("\n")}\n  </url>`;
    })
    .join("\n");

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    urlNodes,
    `</urlset>`,
  ]
    .filter(Boolean)
    .join("\n");

  return { xml, validUrls, invalidUrls };
}
