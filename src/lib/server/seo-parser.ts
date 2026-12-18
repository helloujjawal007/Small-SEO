export interface SeoCheckItem {
  id: string;
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
  points: number;
  maxPoints: number;
}

export interface ParsedMetaReport {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  viewport: string;
  ogTags: Record<string, string>;
  twitterTags: Record<string, string>;
  headings: { h1: number; h2: number; h3: number };
  images: { total: number; missingAlt: number };
  linksCount: number;
  score: number;
  checks: SeoCheckItem[];
}

function decodeBasicEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function getAttr(tag: string, attrName: string): string {
  const re = new RegExp(
    `${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i"
  );
  const match = re.exec(tag);
  return decodeBasicEntities(match?.[1] ?? match?.[2] ?? match?.[3] ?? "");
}

export function parseHtmlForSeo(html: string): ParsedMetaReport {
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  const title = titleMatch ? decodeBasicEntities(titleMatch[1]) : "";

  let description = "";
  let robots = "";
  let viewport = "";
  const ogTags: Record<string, string> = {};
  const twitterTags: Record<string, string> = {};

  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of metaTags) {
    const name = getAttr(tag, "name").toLowerCase();
    const property = getAttr(tag, "property").toLowerCase();
    const content = getAttr(tag, "content");

    if (name === "description" && !description) description = content;
    if (name === "robots" && !robots) robots = content;
    if (name === "viewport" && !viewport) viewport = content;
    if (property.startsWith("og:") && content) ogTags[property] = content;
    if (name.startsWith("twitter:") && content) twitterTags[name] = content;
  }

  let canonical = "";
  const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of linkTags) {
    const rel = getAttr(tag, "rel").toLowerCase();
    if (rel === "canonical") {
      canonical = getAttr(tag, "href");
      break;
    }
  }

  const h1 = (html.match(/<h1\b[^>]*>/gi) ?? []).length;
  const h2 = (html.match(/<h2\b[^>]*>/gi) ?? []).length;
  const h3 = (html.match(/<h3\b[^>]*>/gi) ?? []).length;

  const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
  let missingAlt = 0;
  for (const img of imgTags) {
    const hasAlt = /\balt\s*=\s*(?:"[^"]+"|'[^']+'|[^\s>]+)/i.test(img);
    if (!hasAlt) missingAlt += 1;
  }

  const linksCount = (html.match(/<a\b[^>]*>/gi) ?? []).length;

  const checks: SeoCheckItem[] = [
    {
      id: "title",
      label: "Title Tag",
      maxPoints: 20,
      points:
        title.length >= 25 && title.length <= 65
          ? 20
          : title.length > 0
            ? 12
            : 0,
      status:
        title.length >= 25 && title.length <= 65
          ? "pass"
          : title.length > 0
            ? "warn"
            : "fail",
      detail: title
        ? `${title.length} characters ("${title.slice(0, 70)}")`
        : "Missing <title> tag",
    },
    {
      id: "description",
      label: "Meta Description",
      maxPoints: 15,
      points:
        description.length >= 70 && description.length <= 165
          ? 15
          : description.length > 0
            ? 9
            : 0,
      status:
        description.length >= 70 && description.length <= 165
          ? "pass"
          : description.length > 0
            ? "warn"
            : "fail",
      detail: description
        ? `${description.length} characters`
        : "Missing meta description",
    },
    {
      id: "h1",
      label: "H1 Heading",
      maxPoints: 15,
      points: h1 === 1 ? 15 : h1 > 1 ? 10 : 0,
      status: h1 === 1 ? "pass" : h1 > 1 ? "warn" : "fail",
      detail:
        h1 === 1
          ? "Single <h1> found"
          : h1 > 1
            ? `${h1} <h1> tags found (prefer 1)`
            : "No <h1> tag found",
    },
    {
      id: "canonical",
      label: "Canonical URL",
      maxPoints: 15,
      points: canonical ? 15 : 0,
      status: canonical ? "pass" : "warn",
      detail: canonical || "No <link rel='canonical'> tag",
    },
    {
      id: "viewport",
      label: "Mobile Viewport",
      maxPoints: 15,
      points: viewport ? 15 : 0,
      status: viewport ? "pass" : "fail",
      detail: viewport || "Missing meta viewport tag",
    },
    {
      id: "images",
      label: "Image Alt Attributes",
      maxPoints: 10,
      points:
        imgTags.length === 0 || missingAlt === 0
          ? 10
          : missingAlt < imgTags.length
            ? 5
            : 0,
      status:
        imgTags.length === 0 || missingAlt === 0
          ? "pass"
          : missingAlt <= 2
            ? "warn"
            : "fail",
      detail:
        imgTags.length === 0
          ? "No <img> tags on page"
          : `${imgTags.length - missingAlt}/${imgTags.length} images have alt text`,
    },
    {
      id: "og",
      label: "Open Graph Tags",
      maxPoints: 10,
      points: ogTags["og:title"] && ogTags["og:description"] ? 10 : ogTags["og:title"] ? 5 : 0,
      status:
        ogTags["og:title"] && ogTags["og:description"]
          ? "pass"
          : ogTags["og:title"]
            ? "warn"
            : "fail",
      detail: `${Object.keys(ogTags).length} Open Graph tag(s) detected`,
    },
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);

  return {
    title,
    description,
    canonical,
    robots,
    viewport,
    ogTags,
    twitterTags,
    headings: { h1, h2, h3 },
    images: { total: imgTags.length, missingAlt },
    linksCount,
    score,
    checks,
  };
}
