import { describe, expect, it } from "vitest";
import { calculateAge, calculateWorkHours } from "@/lib/tools/calculators";
import { formatJson, inspectHtmlStats } from "@/lib/tools/dev-tools";
import {
  decodeBase64Utf8,
  encodeBase64Utf8,
  generateLoremIpsum,
  generateSlug,
  transformText,
} from "@/lib/tools/extra-tools";
import {
  analyzeKeywordDensity,
  generateLongTailKeywords,
} from "@/lib/tools/keyword-tools";
import {
  generateMetaTags,
  generateOpenGraphTags,
} from "@/lib/tools/meta-tags";
import {
  generateRobotsTxt,
  generateXmlSitemap,
} from "@/lib/tools/robots-sitemap";
import {
  analyzeTextStats,
  binaryToText,
  convertCase,
  textToBinary,
  toSmallCaps,
} from "@/lib/tools/text-tools";

describe("Meta & Open Graph generators", () => {
  it("escapes HTML attributes in generated meta tags", () => {
    const html = generateMetaTags({
      title: 'Best "SEO" & Tools',
      description: "Fast <meta> generator",
      keywords: "seo",
      author: "Jane",
      canonicalUrl: "https://example.com/?a=1&b=2",
      robotsIndex: "index",
      robotsFollow: "follow",
      viewport: true,
      charset: "UTF-8",
    });

    expect(html).toContain("<title>Best &quot;SEO&quot; &amp; Tools</title>");
    expect(html).toContain('content="Fast &lt;meta&gt; generator"');
    expect(html).toContain('href="https://example.com/?a=1&amp;b=2"');
  });

  it("normalizes Twitter handle with @ prefix", () => {
    const og = generateOpenGraphTags({
      title: "Title",
      description: "Desc",
      url: "https://example.com",
      siteName: "ToolCraft",
      type: "website",
      imageUrl: "https://example.com/og.png",
      twitterCard: "summary_large_image",
      twitterHandle: "toolcraft",
    });

    expect(og).toContain('content="@toolcraft"');
    expect(og).toContain('property="og:image"');
  });
});

describe("Robots.txt & XML Sitemap generators", () => {
  it("generates robots.txt with rules and sitemap", () => {
    const txt = generateRobotsTxt({
      rules: [
        {
          userAgent: "*",
          allow: ["/"],
          disallow: ["/admin/"],
          crawlDelay: 5,
        },
      ],
      sitemapUrl: "https://example.com/sitemap.xml",
    });

    expect(txt).toContain("User-agent: *");
    expect(txt).toContain("Disallow: /admin/");
    expect(txt).toContain("Crawl-delay: 5");
    expect(txt).toContain("Sitemap: https://example.com/sitemap.xml");
  });

  it("deduplicates valid URLs and skips invalid ones in sitemap", () => {
    const res = generateXmlSitemap({
      rawUrls:
        "https://example.com/\nhttps://example.com/\nnot-a-url\nftp://example.com/file",
      changefreq: "weekly",
      priority: "0.8",
    });

    expect(res.validUrls).toEqual(["https://example.com/"]);
    expect(res.invalidUrls).toEqual(["not-a-url", "ftp://example.com/file"]);
    expect(res.xml).toContain("<loc>https://example.com/</loc>");
  });
});

describe("Text & Binary tools", () => {
  it("analyzes word, character, and sentence counts", () => {
    const stats = analyzeTextStats("Hello world. Second sentence!");
    expect(stats.words).toBe(4);
    expect(stats.sentences).toBe(2);
    expect(stats.paragraphs).toBe(1);
  });

  it("converts cases accurately", () => {
    expect(convertCase("hello world of seo", "title")).toBe(
      "Hello World of Seo"
    );
    expect(convertCase("hello world", "camel")).toBe("helloWorld");
    expect(convertCase("Hello World", "snake")).toBe("hello_world");
  });

  it("converts text to small caps and UTF-8 binary round-trip", () => {
    expect(toSmallCaps("abc")).toBe("ᴀʙᴄ");
    const bin = textToBinary("Hi!");
    expect(binaryToText(bin)).toEqual({ text: "Hi!" });
    expect(binaryToText("101").error).toBeDefined();
  });
});

describe("Keyword tools", () => {
  it("computes keyword density and filters stop words", () => {
    const report = analyzeKeywordDensity(
      "SEO tools help with SEO audits and SEO speed.",
      true
    );
    expect(report.oneWord[0].phrase).toBe("seo");
    expect(report.oneWord[0].count).toBe(3);
  });

  it("generates long-tail keyword ideas for selected groups", () => {
    const ideas = generateLongTailKeywords("Technical SEO", ["questions"]);
    expect(ideas.length).toBeGreaterThan(3);
    expect(ideas[0].keyword).toContain("technical seo");
  });
});

describe("Developer tools", () => {
  it("formats valid JSON and reports errors for invalid JSON", () => {
    const ok = formatJson('{"a":1}', 2);
    expect(ok.valid).toBe(true);
    expect(ok.stats?.keys).toBe(1);

    const bad = formatJson("{a:1}", 2);
    expect(bad.valid).toBe(false);
    expect(bad.error).toBeDefined();
  });

  it("counts HTML elements, links, images, and headings", () => {
    const stats = inspectHtmlStats(
      '<h1>Title</h1><p><a href="/">Link</a><img src="a.png" alt="a"></p>'
    );
    expect(stats.headings).toBe(1);
    expect(stats.links).toBe(1);
    expect(stats.images).toBe(1);
  });
});

describe("Calculators", () => {
  it("calculates exact calendar age", () => {
    const { result } = calculateAge("2000-01-15", "2026-03-20");
    expect(result?.years).toBe(26);
    expect(result?.months).toBe(2);
    expect(result?.days).toBe(5);
  });

  it("handles overnight shifts in hours calculator", () => {
    const { result } = calculateWorkHours("22:00", "06:30", 30);
    expect(result?.crossedMidnight).toBe(true);
    expect(result?.hours).toBe(8);
    expect(result?.minutes).toBe(0);
    expect(result?.decimalHours).toBe(8);
  });
});

describe("Extra text & encoding tools", () => {
  it("generates clean URL slugs with optional stop-word removal", () => {
    expect(generateSlug("10 Best SEO Tips for 2026!", true)).toBe(
      "10-best-seo-tips-2026"
    );
    expect(generateSlug("Café & Résumé Guide", false)).toBe(
      "cafe-resume-guide"
    );
  });

  it("deduplicates lines and strips HTML tags", () => {
    expect(transformText("a\nb\na", "dedupe")).toBe("a\nb");
    expect(transformText("<p>Hello <b>world</b></p>", "strip-html")).toBe(
      "Hello world"
    );
  });

  it("encodes and decodes UTF-8 Base64", () => {
    const encoded = encodeBase64Utf8("SEO 🚀");
    expect(decodeBase64Utf8(encoded)).toEqual({ text: "SEO 🚀" });
  });

  it("generates requested lorem ipsum counts", () => {
    const words = generateLoremIpsum(5, "words").split(/\s+/);
    expect(words.length).toBe(5);
  });
});
