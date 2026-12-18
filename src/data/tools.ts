import type { ToolCategory, ToolDefinition } from "@/types/tool";

export const SITE_NAME = "ToolCraft";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://toolcraft.example.com";

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: "text",
    name: "Text & Content Tools",
    description:
      "Count words, convert letter casing, clean up lines, generate slugs, and create small text.",
    colorClass: "bg-blue-600 text-white",
  },
  {
    id: "images",
    name: "Image Editing Tools",
    description:
      "Compress images to WebP/JPEG/PNG, convert SVGs, and generate multi-size favicons.",
    colorClass: "bg-emerald-600 text-white",
  },
  {
    id: "pdf",
    name: "PDF Tools",
    description:
      "Merge, split, and rotate PDF documents directly in your browser with zero uploads.",
    colorClass: "bg-rose-600 text-white",
  },
  {
    id: "keywords",
    name: "Keyword Tools",
    description:
      "Analyze keyword density, n-grams, and expand seed terms into long-tail ideas.",
    colorClass: "bg-amber-500 text-white",
  },
  {
    id: "website-management",
    name: "Website Management Tools",
    description:
      "Build robots.txt files, XML sitemaps, and audit on-page SEO and page speed.",
    colorClass: "bg-indigo-600 text-white",
  },
  {
    id: "website-tracking",
    name: "Website Tracking Tools",
    description:
      "Trace HTTP redirect chains, check server uptime, and inspect IP & browser details.",
    colorClass: "bg-sky-600 text-white",
  },
  {
    id: "domains",
    name: "Domain Tools",
    description:
      "Check domain registration age via RDAP and inspect live DNS & hosting records.",
    colorClass: "bg-teal-600 text-white",
  },
  {
    id: "meta-tags",
    name: "Meta Tag Tools",
    description:
      "Generate and audit HTML meta tags, Open Graph cards, and Twitter/X social previews.",
    colorClass: "bg-violet-600 text-white",
  },
  {
    id: "development",
    name: "Development Tools",
    description:
      "Format JSON, preview HTML safely, encode Base64/URLs, hash text, and convert binary.",
    colorClass: "bg-slate-800 text-white",
  },
  {
    id: "calculators",
    name: "Calculators",
    description:
      "Fast, accurate age and working hours calculators with zero server round-trips.",
    colorClass: "bg-orange-500 text-white",
  },
];

export const TOOLS: ToolDefinition[] = [
  // 1. Meta Tag Generator
  {
    slug: "meta-tag-generator",
    title: "Meta Tag Generator",
    shortDescription:
      "Create SEO-friendly HTML title, description, robots, and viewport meta tags with a live Google SERP preview.",
    category: "meta-tags",
    executionMode: "client",
    badge: "Popular",
    popular: true,
    howTo: [
      "Enter your page title (aim for 50–60 characters) and meta description (120–160 characters).",
      "Optionally add comma-separated keywords, author name, and canonical URL.",
      "Choose your robots indexing directive (index/noindex, follow/nofollow) and character encoding.",
      "Inspect the live Google search snippet preview and copy the generated HTML into your <head>.",
    ],
    explanation: [
      "HTML meta tags live inside the <head> element of a webpage and give search engines and browsers structured context about the page before they render the body. While search engines evaluate far more than meta tags when ranking a URL, well-crafted title tags and meta descriptions directly influence click-through rate (CTR) on search engine results pages.",
      "A strong title tag clearly states the primary topic of the page and places the most important words near the front so they are not truncated on mobile or desktop viewports. Google typically displays around 50 to 60 characters (or roughly 580 pixels) before adding an ellipsis. Keeping your title concise and unique per URL prevents keyword cannibalization and helps users immediately confirm your page matches their intent.",
      "The meta description does not act as a direct ranking signal, yet it serves as your organic ad copy. Summarizing the concrete value of the page in 120 to 160 characters encourages searchers to click your result instead of a competitor's. Including a robots meta tag also gives you explicit control over whether crawlers should index the page or follow its outbound links.",
    ],
    faqs: [
      {
        question: "What is the ideal length for a title tag and meta description?",
        answer:
          "Keep title tags between 50 and 60 characters and meta descriptions between 120 and 160 characters so they display cleanly without truncation on most desktop and mobile screens.",
      },
      {
        question: "Do meta keywords still matter for Google?",
        answer:
          "Google ignores the meta keywords tag for web search rankings, though a few niche search engines and internal site search tools still read it. Leaving it empty or concise is completely fine.",
      },
      {
        question: "Where do I paste the generated meta tags?",
        answer:
          "Paste the generated HTML snippet inside the <head> section of your HTML document or configure the equivalent fields in your CMS or Next.js Metadata API.",
      },
      {
        question: "Does this tool send my page data to a server?",
        answer:
          "No. Everything runs locally in your browser so your draft titles, descriptions, and URLs never leave your device.",
      },
    ],
    relatedSlugs: [
      "open-graph-generator",
      "meta-tags-analyzer",
      "seo-score-checker",
      "robots-txt-generator",
    ],
  },

  // 2. Open Graph Generator
  {
    slug: "open-graph-generator",
    title: "Open Graph & Twitter Card Generator",
    shortDescription:
      "Build og:title, og:description, og:image, and Twitter/X card meta tags with a live social share preview.",
    category: "meta-tags",
    executionMode: "client",
    howTo: [
      "Fill in your social title, description, canonical page URL, and site name.",
      "Select the Open Graph object type (website, article, product, or profile) and Twitter card style.",
      "Provide an absolute HTTPS image URL (recommended 1200×630 px) for the share thumbnail.",
      "Review the live social card preview and copy the generated meta tags into your <head>.",
    ],
    explanation: [
      "Open Graph (OG) tags control how your URLs appear when shared on LinkedIn, Facebook, Slack, Discord, WhatsApp, and iMessage. Without explicit Open Graph metadata, messaging apps and social networks guess which headline and image to pull from the page—often picking a navigation logo or an awkward mid-sentence snippet.",
      "Adding og:title, og:description, og:image, og:url, and og:type ensures every shared link renders as a clean, clickable rich card. Pair those with Twitter/X card tags (twitter:card, twitter:title, twitter:description, twitter:image) so X displays a large summary image card rather than a plain text link.",
      "For best results across platforms, use an absolute HTTPS URL for og:image, keep the image aspect ratio close to 1.91:1 (1200×630 pixels), and keep the file size under 5 MB. After deploying, you can verify your live page with our Meta Tags Analyzer.",
    ],
    faqs: [
      {
        question: "What image size works best for Open Graph?",
        answer:
          "1200×630 pixels (1.91:1 aspect ratio) in PNG, JPEG, or WebP format is widely supported across Facebook, LinkedIn, Slack, Discord, and X.",
      },
      {
        question: "Do I need both Open Graph and Twitter Card tags?",
        answer:
          "X falls back to Open Graph tags if Twitter-specific tags are missing, but including twitter:card='summary_large_image' explicitly guarantees the large image layout.",
      },
      {
        question: "Can I use a relative path for og:image?",
        answer:
          "No. Social crawlers require a full absolute URL starting with https:// (for example, https://example.com/og-image.png).",
      },
      {
        question: "Why didn't my updated image show up immediately when sharing?",
        answer:
          "Social platforms cache Open Graph metadata aggressively. Use the platform's link debugger or append a version query parameter to the image URL to refresh the cache.",
      },
    ],
    relatedSlugs: [
      "meta-tag-generator",
      "meta-tags-analyzer",
      "seo-score-checker",
      "xml-sitemap-generator",
    ],
  },

  // 3. Meta Tags Analyzer
  {
    slug: "meta-tags-analyzer",
    title: "Meta Tags Analyzer",
    shortDescription:
      "Fetch any live URL and inspect its title, meta description, canonical, robots, Open Graph, and Twitter tags.",
    category: "meta-tags",
    executionMode: "server",
    howTo: [
      "Enter a public http:// or https:// URL you want to inspect.",
      "Click Analyze Meta Tags to fetch the page's HTML head from our server.",
      "Review character counts, length warnings, canonical URL, robots directives, and social tags.",
      "Fix any missing or truncated tags using our Meta Tag Generator or Open Graph Generator.",
    ],
    explanation: [
      "Even when a site looks right in a browser, subtle mistakes in the <head>—such as a stray noindex directive, missing canonical link, duplicate meta description, or broken relative og:image—can silently hurt organic traffic and social sharing.",
      "Our Meta Tags Analyzer fetches the target URL with an identifiable crawler User-Agent, parses the HTML head, and surfaces every SEO-relevant tag alongside practical length and completeness checks. You can immediately see whether your title falls inside the 50–60 character sweet spot and whether your canonical URL matches the fetched page.",
      "Because browsers block cross-origin HTML fetches due to CORS, this tool runs via a lightweight server endpoint with rate limiting and short-lived caching. Private network and localhost addresses are blocked for security.",
    ],
    faqs: [
      {
        question: "Why does this tool run on the server instead of the browser?",
        answer:
          "Browsers enforce Same-Origin Policy (CORS) and block JavaScript from reading the HTML of third-party websites. Our server fetches the public page safely and returns the parsed metadata.",
      },
      {
        question: "What if a site blocks automated requests?",
        answer:
          "Some sites use strict bot protection or disallow crawlers. If a target returns HTTP 403 or 429, the analyzer reports the exact status code instead of guessing.",
      },
      {
        question: "Does the analyzer execute client-side JavaScript?",
        answer:
          "It inspects the initial server-returned HTML, which is also what many social scrapers and lightweight crawlers read first.",
      },
      {
        question: "Are inspected URLs or results stored permanently?",
        answer:
          "Responses may be cached briefly (up to a few minutes) to avoid hammering target servers, and are never sold or published.",
      },
    ],
    relatedSlugs: [
      "meta-tag-generator",
      "open-graph-generator",
      "seo-score-checker",
      "redirect-checker",
    ],
  },

  // 4. Robots.txt Generator
  {
    slug: "robots-txt-generator",
    title: "Robots.txt Generator",
    shortDescription:
      "Generate a clean, standards-compliant robots.txt file with crawler rules, crawl-delay, and sitemap directives.",
    category: "website-management",
    executionMode: "client",
    howTo: [
      "Start with a preset (Allow All, Block All, or Standard CMS) or customize rules per User-Agent.",
      "Add Allow or Disallow path patterns such as /admin/ or /api/.",
      "Optionally specify a crawl-delay in seconds and your XML sitemap URL.",
      "Copy or download the generated robots.txt file and place it at your domain root (/robots.txt).",
    ],
    explanation: [
      "The robots.txt file sits at the root of your domain (for example, https://example.com/robots.txt) and tells compliant search engine crawlers which URL paths they are allowed or disallowed from fetching. Managing crawl budget wisely ensures bots spend time on your high-value content pages instead of internal search results, admin panels, or temporary parameter URLs.",
      "Remember that robots.txt is a crawling directive, not an access-control or de-indexing mechanism. If another site links to a disallowed URL, search engines may still index the URL without crawling its content. To keep a page out of search results altogether, use a noindex meta tag or X-Robots-Tag header and leave the URL crawlable so bots can see the directive.",
      "Always include a Sitemap: directive pointing to your canonical XML sitemap URL so search engines discover new and updated pages quickly.",
    ],
    faqs: [
      {
        question: "Where must robots.txt be hosted?",
        answer:
          "It must be served at the exact root path of each protocol and subdomain, such as https://example.com/robots.txt.",
      },
      {
        question: "Does Disallow in robots.txt hide a page from Google?",
        answer:
          "Not reliably. Disallow stops crawling, not indexing. Use a meta robots noindex tag (without blocking the page in robots.txt) if you want a URL removed from search results.",
      },
      {
        question: "Should I block CSS and JavaScript files?",
        answer:
          "No. Modern search engines render pages like a browser and need access to CSS and JS assets to understand layout and mobile usability.",
      },
      {
        question: "Does Google obey Crawl-delay?",
        answer:
          "Googlebot ignores the Crawl-delay directive, though Bing, Yandex, and several other crawlers respect it.",
      },
    ],
    relatedSlugs: [
      "xml-sitemap-generator",
      "meta-tag-generator",
      "seo-score-checker",
      "redirect-checker",
    ],
  },

  // 5. XML Sitemap Generator
  {
    slug: "xml-sitemap-generator",
    title: "XML Sitemap Generator",
    shortDescription:
      "Turn a list of URLs into a valid sitemap.xml file with lastmod, changefreq, and priority attributes.",
    category: "website-management",
    executionMode: "client",
    howTo: [
      "Paste one absolute URL per line (including https://).",
      "Choose default lastmod date, change frequency, and priority values.",
      "Click Generate Sitemap to validate URLs and build standards-compliant XML.",
      "Copy the XML or download sitemap.xml and submit it in Google Search Console.",
    ],
    explanation: [
      "An XML sitemap acts as a machine-readable directory of the canonical URLs you want search engines to discover, crawl, and index. While search engines can find pages by following internal links, a clean sitemap speeds up discovery for new websites, deep category pages, and recently updated content.",
      "A single XML sitemap file can list up to 50,000 URLs and must stay under 50 MB uncompressed. Only include canonical URLs that return HTTP 200 OK—never include 301 redirects, 404 pages, or URLs marked with noindex.",
      "Our generator automatically escapes special XML characters, validates each URL, deduplicates entries, and formats a clean UTF-8 sitemap ready to upload to your root directory and reference in robots.txt.",
    ],
    faqs: [
      {
        question: "Where should I put my sitemap.xml file?",
        answer:
          "Place it at your site root (https://example.com/sitemap.xml) and reference it in your robots.txt file and Google Search Console.",
      },
      {
        question: "Do changefreq and priority affect rankings?",
        answer:
          "Google has stated it largely ignores changefreq and priority, focusing instead on accurate <lastmod> timestamps when they reflect real content updates.",
      },
      {
        question: "Should I include redirected or noindex URLs?",
        answer:
          "No. Keep your sitemap restricted to canonical, indexable URLs returning a 200 status code.",
      },
      {
        question: "Is there a URL limit?",
        answer:
          "The official sitemaps.org protocol allows up to 50,000 URLs per sitemap file. Larger sites should split URLs across multiple files linked from a sitemap index.",
      },
    ],
    relatedSlugs: [
      "robots-txt-generator",
      "seo-score-checker",
      "meta-tag-generator",
      "redirect-checker",
    ],
  },

  // 6. Website SEO Score Checker
  {
    slug: "seo-score-checker",
    title: "Website SEO Score Checker",
    shortDescription:
      "Run an instant on-page SEO audit on any public URL: title, description, headings, alt tags, canonical, and links.",
    category: "website-management",
    executionMode: "server",
    badge: "Popular",
    popular: true,
    howTo: [
      "Enter a full public URL (e.g., https://example.com) and click Run SEO Audit.",
      "Our server fetches the page with a polite timeout and parses key on-page SEO signals.",
      "Review your 0–100 score broken down across metadata, headings, images, and technical tags.",
      "Follow the prioritized recommendations to fix missing alt attributes, heading hierarchy, or meta lengths.",
    ],
    explanation: [
      "On-page SEO ensures both users and search crawlers can immediately understand what a page is about. Even great content can underperform if it lacks a descriptive <title>, has multiple competing <h1> tags, misses image alt attributes, or accidentally ships with a noindex tag.",
      "This Website SEO Score Checker inspects the live HTML returned by your server and evaluates core technical and content signals: HTTP status, title presence and length, meta description presence and length, single <h1> usage, heading hierarchy (H1–H3), images missing alt text, canonical link tag, viewport meta tag, and Open Graph coverage.",
      "Each check contributes transparently to a 100-point score with clear pass/warn/fail explanations—no black-box metrics or paywalled reports.",
    ],
    faqs: [
      {
        question: "What does a 100/100 score mean?",
        answer:
          "It means all core on-page HTML signals (title, description, H1, canonical, viewport, image alt text, and social tags) meet technical best practices. Rankings also depend on content quality, search intent, and backlinks.",
      },
      {
        question: "Why did my SPA (Single Page App) score lower?",
        answer:
          "If your site renders all tags client-side with JavaScript, the initial HTML response may appear empty. Using SSR or SSG (like Next.js) ensures crawlers receive complete HTML immediately.",
      },
      {
        question: "Does the crawler respect timeouts and rate limits?",
        answer:
          "Yes. Requests use a 10-second timeout, identify themselves with the ToolCraftBot User-Agent, and are rate-limited per IP.",
      },
      {
        question: "Can I test localhost URLs?",
        answer:
          "No. Private, loopback, and local network addresses are blocked to prevent SSRF abuse.",
      },
    ],
    relatedSlugs: [
      "meta-tags-analyzer",
      "page-speed-test",
      "redirect-checker",
      "server-status-checker",
    ],
  },

  // 7. Page Speed Test
  {
    slug: "page-speed-test",
    title: "Page Speed Test",
    shortDescription:
      "Measure TTFB, response size, and Core Web Vitals (via PageSpeed Insights API when configured, or live server timing).",
    category: "website-management",
    executionMode: "server",
    howTo: [
      "Enter the public URL you want to benchmark and select Mobile or Desktop strategy.",
      "Click Run Speed Test to measure server response time and page payload.",
      "If Google PageSpeed Insights API is configured on the server, full Lighthouse Lab & Core Web Vitals metrics are displayed.",
      "Review actionable tips to reduce TTFB, HTML payload size, and render-blocking assets.",
    ],
    explanation: [
      "Page speed directly affects both user conversion rates and search visibility through Google's Core Web Vitals: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). Slow server response times (high TTFB) delay everything downstream.",
      "Our Page Speed Test measures live Time to First Byte (TTFB), total download time, uncompressed HTML payload size, compression headers (gzip/brotli), and script/stylesheet tag counts directly from the server. When a Google PageSpeed Insights API key is configured, it also fetches official Lighthouse Performance scores and Core Web Vitals.",
      "Aim for TTFB under 200 ms, LCP under 2.5 seconds, and minimal render-blocking scripts on the critical path.",
    ],
    faqs: [
      {
        question: "What is a good Time to First Byte (TTFB)?",
        answer:
          "Under 200 ms is fast, 200–500 ms is acceptable, and over 600 ms usually indicates uncached database queries, slow origin servers, or missing CDN edge caching.",
      },
      {
        question: "How do I enable full Lighthouse scores in self-hosted mode?",
        answer:
          "Set the PAGESPEED_API_KEY environment variable with a Google PageSpeed Insights API key. Without it, the tool still performs a live server timing and asset audit.",
      },
      {
        question: "Why do scores vary slightly between runs?",
        answer:
          "Network latency, cold CDN caches, and origin server load fluctuate from second to second. Test 2–3 times and look at the median.",
      },
    ],
    relatedSlugs: [
      "seo-score-checker",
      "server-status-checker",
      "image-compressor",
      "redirect-checker",
    ],
  },

  // 8. Redirect Checker
  {
    slug: "redirect-checker",
    title: "Redirect Checker",
    shortDescription:
      "Trace every 301, 302, 307, and 308 HTTP redirect hop from start URL to final destination.",
    category: "website-tracking",
    executionMode: "server",
    howTo: [
      "Enter any public URL (for example, http://example.com or a shortened link).",
      "Click Trace Redirects to follow each hop step-by-step without auto-skipping.",
      "Inspect each hop's HTTP status code, Location header, and response time.",
      "Eliminate long redirect chains and replace temporary 302s with permanent 301s where appropriate.",
    ],
    explanation: [
      "Redirect chains—such as http:// to https://, then non-www to www, then an old slug to a new slug—waste crawl budget, add hundreds of milliseconds of latency on mobile networks, and dilute link equity.",
      "Our Redirect Checker follows each HTTP redirect manually (up to 10 hops) so you can see every intermediate status code (301, 302, 303, 307, 308), the exact Location header, and how many milliseconds each hop took.",
      "Ideally, any old URL should resolve to its final canonical destination in a single 301 (or 308) hop, and redirect loops should be fixed immediately.",
    ],
    faqs: [
      {
        question: "What is the difference between 301 and 302 redirects?",
        answer:
          "301 signals a permanent move and passes canonical signals to the new URL. 302 signals a temporary move and tells search engines to keep the original URL indexed.",
      },
      {
        question: "How many redirect hops are too many?",
        answer:
          "Aim for at most 1 hop. Chains of 3 or more hops slow down users and risk crawlers stopping before reaching the final page.",
      },
      {
        question: "Does this detect redirect loops?",
        answer:
          "Yes. If a URL redirects back to a previously visited URL or exceeds 10 hops, the tool flags the loop and stops safely.",
      },
    ],
    relatedSlugs: [
      "server-status-checker",
      "seo-score-checker",
      "meta-tags-analyzer",
      "geo-ip-locator",
    ],
  },

  // 9. Server Status Checker
  {
    slug: "server-status-checker",
    title: "Check Server Status & Is It Down",
    shortDescription:
      "Verify whether a website is online, inspect its HTTP status code, latency, and key response headers.",
    category: "website-tracking",
    executionMode: "server",
    howTo: [
      "Enter the domain or URL you want to check (e.g., https://example.com).",
      "Click Check Server Status to send an HTTP request from our server.",
      "See whether the site is Up or Down, along with status code, response time in ms, and server headers.",
    ],
    explanation: [
      "When a website fails to load on your device, it can be hard to tell whether the site itself is experiencing an outage or if the issue is local to your ISP, DNS cache, or browser.",
      "Checking from an independent server immediately confirms whether the origin responds with a healthy 2xx/3xx status code or returns a 5xx server error or connection timeout. You also get visibility into response latency and headers like Server, Cache-Control, and Content-Type.",
    ],
    faqs: [
      {
        question: "What HTTP status codes mean a site is healthy?",
        answer:
          "200 OK (and 301/302 redirects to a 200 page) indicate the server is up and serving responses. 500, 502, 503, and 504 indicate server-side errors.",
      },
      {
        question: "Why might a site show Down here when it works for me?",
        answer:
          "Some firewalls or CDNs block cloud server IP ranges or require browser cookies/challenges. That returns a 403 or timeout even though browsers can load it.",
      },
      {
        question: "What timeout does the checker use?",
        answer:
          "Requests time out after 8 seconds so unresponsive hosts do not hang your session.",
      },
    ],
    relatedSlugs: [
      "redirect-checker",
      "page-speed-test",
      "geo-ip-locator",
      "seo-score-checker",
    ],
  },

  // 10. GEO IP & Browser Info
  {
    slug: "geo-ip-locator",
    title: "GEO IP Locator & Browser Info",
    shortDescription:
      "Inspect your current browser, OS, viewport, and look up public IP geolocation details.",
    category: "website-tracking",
    executionMode: "server",
    howTo: [
      "Your current browser, platform, language, screen resolution, and user-agent are detected instantly on load.",
      "To look up a public IPv4 or IPv6 address (or leave blank for your current request IP), click Lookup IP.",
      "Review country, region, city, ISP/organization, and timezone details when available.",
    ],
    explanation: [
      "Debugging regional redirects, CDN routing, and browser-specific layout bugs often starts with knowing two things: what user-agent and viewport your browser reports, and which IP address and geographic region your traffic originates from.",
      "This combined utility displays your live client environment (browser engine, OS, screen dimensions, timezone, and User-Agent string) alongside a server-side public IP lookup. When running on localhost during local development, it clearly notes private/loopback IPs instead of failing.",
    ],
    faqs: [
      {
        question: "Why does localhost show a private IP?",
        answer:
          "When running locally, requests come from 127.0.0.1 or ::1, which have no public geolocation. Enter any public IPv4 address (like 8.8.8.8) to test geolocation lookups.",
      },
      {
        question: "Do you log or store my IP address?",
        answer:
          "No. IP lookups are performed on demand and are not persisted to a database.",
      },
      {
        question: "How accurate is IP geolocation?",
        answer:
          "Country-level accuracy is typically 95%+, while city-level accuracy varies by ISP and mobile carrier routing.",
      },
    ],
    relatedSlugs: [
      "server-status-checker",
      "redirect-checker",
      "page-speed-test",
      "json-viewer",
    ],
  },

  // 11. Keyword Density Checker
  {
    slug: "keyword-density-checker",
    title: "Keyword Density Checker",
    shortDescription:
      "Analyze 1-word, 2-word, and 3-word phrase frequencies and density percentages in any text.",
    category: "keywords",
    executionMode: "client",
    howTo: [
      "Paste your article, draft, or landing page copy into the text box.",
      "Toggle whether common English stop words (the, and, is, of) should be excluded.",
      "Inspect the top 1-word, 2-word, and 3-word phrases sorted by count and percentage density.",
    ],
    explanation: [
      "Keyword density measures how often a word or multi-word phrase appears relative to the total word count of a document. While modern search engines rely on semantic understanding rather than rigid keyword ratios, checking n-gram frequencies helps writers spot accidental keyword stuffing or confirm that core topics actually appear in the draft.",
      "Looking at 2-word (bigrams) and 3-word (trigrams) phrases is especially useful because real search queries are usually multi-word concepts rather than isolated single words. Filtering out stop words surfaces the meaningful nouns and phrases that define your article.",
      "Aim for natural prose first—typically 0.5% to 2% for a primary topic—and use the density table to diversify phrasing with synonyms when a single term repeats too often.",
    ],
    faqs: [
      {
        question: "What is an ideal keyword density percentage?",
        answer:
          "There is no magic number, but keeping a primary phrase around 0.5%–2% usually reads naturally while signaling topic relevance.",
      },
      {
        question: "Why filter out stop words?",
        answer:
          "Words like 'the', 'and', 'to', and 'in' dominate raw word counts. Filtering them reveals the actual topical keywords in your content.",
      },
      {
        question: "How is keyword density calculated?",
        answer:
          "For single words: (occurrences / total words) × 100. For multi-word phrases, occurrences are compared against total words (or n-gram slots) to give a consistent percentage.",
      },
    ],
    relatedSlugs: [
      "long-tail-keyword-generator",
      "word-counter",
      "meta-tag-generator",
      "seo-score-checker",
    ],
  },

  // 12. Long Tail Keyword Generator
  {
    slug: "long-tail-keyword-generator",
    title: "Long Tail Keyword Generator",
    shortDescription:
      "Expand any seed topic into dozens of question, comparison, intent, and modifier-based long-tail keyword ideas.",
    category: "keywords",
    executionMode: "client",
    howTo: [
      "Enter a seed keyword or product topic (e.g., 'running shoes' or 'technical seo').",
      "Select modifier groups such as Questions, Comparisons, Commercial Intent, or Alphabet Expansion.",
      "Filter the generated keyword list, copy selected ideas, or download them as a CSV file.",
    ],
    explanation: [
      "Long-tail keywords are specific, multi-word search queries—often 3 to 6 words long—that carry clearer user intent and lower competition than broad head terms. For newer sites, targeting well-structured long-tail queries is one of the fastest ways to earn qualified organic traffic.",
      "This generator combines your seed keyword with proven search modifiers: question starters (how, what, why, when, best way to), commercial modifiers (best, vs, alternative, pricing, free, review), and A–Z autocomplete prefixes. You can export the list to CSV and validate search volume in Google Search Console or your preferred keyword tool.",
    ],
    faqs: [
      {
        question: "Why target long-tail keywords?",
        answer:
          "They have clearer intent, higher conversion rates, and significantly lower competition than broad 1–2 word keywords.",
      },
      {
        question: "Does this tool show monthly search volume?",
        answer:
          "No—accurate search volume requires paid third-party SERP databases. This browser tool generates structured keyword ideas for free so you can prioritize topics without API limits.",
      },
      {
        question: "Can I export the generated keywords?",
        answer:
          "Yes. You can copy the list to your clipboard or download it as a CSV file.",
      },
    ],
    relatedSlugs: [
      "keyword-density-checker",
      "word-counter",
      "meta-tag-generator",
      "open-graph-generator",
    ],
  },

  // 13. Word Counter & Case Converter
  {
    slug: "word-counter",
    title: "Word Counter & Case Converter",
    shortDescription:
      "Count words, characters, sentences, paragraphs, and reading time, plus convert text between 6 letter cases.",
    category: "text",
    executionMode: "client",
    badge: "Popular",
    popular: true,
    howTo: [
      "Type or paste your text into the editor.",
      "View live counts for words, characters (with and without spaces), sentences, paragraphs, and estimated reading time.",
      "Click any case button (UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case) to transform your text.",
    ],
    explanation: [
      "Whether you are trimming a meta description to 155 characters, hitting a 1,200-word editorial target, or normalizing messy all-caps headings into Title Case, having accurate counts and instant case conversion in one place saves constant context switching.",
      "Our Word Counter calculates reading time at an average pace of 200 words per minute and speaking time at 130 words per minute. All text processing happens instantaneously in memory inside your browser.",
    ],
    faqs: [
      {
        question: "How is reading time estimated?",
        answer:
          "Reading time assumes an average adult reading speed of 200 words per minute, rounded up to the nearest minute or seconds.",
      },
      {
        question: "Does Title Case handle small words like 'and' or 'of'?",
        answer:
          "Yes, standard minor words are kept lowercase unless they are the first or last word of the title.",
      },
      {
        question: "Is there a character limit?",
        answer:
          "No artificial limit—everything runs locally in your browser.",
      },
    ],
    relatedSlugs: [
      "keyword-density-checker",
      "small-text-generator",
      "meta-tag-generator",
      "text-to-binary",
    ],
  },

  // 14. Small Text & Invisible Character
  {
    slug: "small-text-generator",
    title: "Small Text & Invisible Character Generator",
    shortDescription:
      "Convert text into Unicode small caps, superscript, or subscript, and copy zero-width invisible characters.",
    category: "text",
    executionMode: "client",
    howTo: [
      "Type your text to preview Small Caps, Superscript, Subscript, and Upside-Down Unicode variants.",
      "Click Copy next to any style to use it in social bios, notes, or headings.",
      "Use the Invisible Character panel to copy a zero-width space (U+200B) or Hangul Filler (U+3164) with one click.",
    ],
    explanation: [
      "Small text generators map standard ASCII letters to Unicode superscript, subscript, and small-capital phonetic characters. Because they are real Unicode characters rather than HTML styling, they work inside plain-text fields such as social media bios, filenames, and chat messages.",
      "Use stylized Unicode sparingly on websites: screen readers may read Unicode phonetic symbols unpredictably, so keep primary page headings and SEO titles in standard ASCII/UTF-8 text.",
    ],
    faqs: [
      {
        question: "Why do a few letters look slightly different in Small Caps?",
        answer:
          "Unicode does not have a dedicated small-cap glyph for every single letter (like 'x' in some blocks), so the closest standard Unicode glyph is used.",
      },
      {
        question: "What is an invisible character used for?",
        answer:
          "Characters like Zero Width Space (U+200B) or Hangul Filler (U+3164) let you create blank formatting lines in social bios or test edge cases in form validation.",
      },
    ],
    relatedSlugs: [
      "word-counter",
      "text-to-binary",
      "open-graph-generator",
      "json-viewer",
    ],
  },

  // 15. Image Compressor
  {
    slug: "image-compressor",
    title: "Image Compressor & Format Converter",
    shortDescription:
      "Compress and convert PNG, JPEG, and WebP images directly in your browser using the HTML5 Canvas API.",
    category: "images",
    executionMode: "client",
    badge: "Popular",
    popular: true,
    howTo: [
      "Drop or select a PNG, JPEG, or WebP image from your device.",
      "Choose your target output format (WebP, JPEG, or PNG), quality level (10%–100%), and optional max width.",
      "Compare the original vs. compressed file size and download the optimized image.",
    ],
    explanation: [
      "Uncompressed images are the single most common cause of slow Largest Contentful Paint (LCP) scores on the web. Converting oversized PNGs or JPEGs to modern WebP format and resizing them to match their display container often cuts file sizes by 60% to 85% with no visible quality loss.",
      "Because this tool uses your browser's native HTML5 Canvas API, your images are never uploaded to a remote server. Compression happens instantaneously on your device with complete privacy.",
    ],
    faqs: [
      {
        question: "Are my images uploaded to a server?",
        answer:
          "Never. All resizing, re-encoding, and format conversion happen locally in your browser memory.",
      },
      {
        question: "Which format should I pick for web SEO?",
        answer:
          "WebP offers the best balance of small file size, sharp quality, and universal browser support. Use JPEG for legacy compatibility or PNG when lossless transparency is required.",
      },
      {
        question: "Why did PNG compression not shrink a photograph?",
        answer:
          "PNG is lossless and ignores the quality slider for photographic content. Switch the output format to WebP or JPEG for dramatic size reductions on photos.",
      },
    ],
    relatedSlugs: [
      "favicon-generator",
      "page-speed-test",
      "seo-score-checker",
      "open-graph-generator",
    ],
  },

  // 16. Favicon Generator
  {
    slug: "favicon-generator",
    title: "Favicon Generator",
    shortDescription:
      "Generate crisp 16×16, 32×32, 180×180 Apple Touch, and 192×192 PNG favicons from an image or text badge.",
    category: "images",
    executionMode: "client",
    howTo: [
      "Upload a square logo image OR switch to Text/Emoji mode to design a quick badge icon.",
      "Customize background color, text color, and corner radius if using Text/Emoji mode.",
      "Preview all standard icon sizes (16×16, 32×32, 180×180, 192×192), download each PNG, and copy the HTML <link> tags.",
    ],
    explanation: [
      "A sharp favicon makes your site recognizable in crowded browser tabs, bookmarks, iOS home screens, and Google mobile search results. Modern websites need more than a single 16×16 icon: high-DPI displays use 32×32 PNGs, iOS Safari looks for a 180×180 apple-touch-icon, and Android/PWA manifests use 192×192.",
      "Our Favicon Generator renders every size locally on an HTML5 Canvas so you can download clean PNGs and drop the matching <link> tags straight into your <head>.",
    ],
    faqs: [
      {
        question: "What favicon sizes do I actually need?",
        answer:
          "At minimum, provide 32×32 for desktop browsers, 180×180 for Apple Touch Icon, and 192×192 for Android/web manifests.",
      },
      {
        question: "Can I make a favicon without a graphic designer?",
        answer:
          "Yes! Switch to Text/Emoji mode, pick your brand color and 1–2 initials or an emoji, and export all sizes in seconds.",
      },
    ],
    relatedSlugs: [
      "image-compressor",
      "meta-tag-generator",
      "open-graph-generator",
      "seo-score-checker",
    ],
  },

  // 17. JSON Viewer
  {
    slug: "json-viewer",
    title: "JSON Viewer & Formatter",
    shortDescription:
      "Validate, pretty-print, minify, and inspect JSON payloads with exact syntax error details.",
    category: "development",
    executionMode: "client",
    howTo: [
      "Paste raw or minified JSON into the input editor (or load a sample).",
      "Click Format (2 spaces or 4 spaces) or Minify to transform the payload.",
      "Inspect key counts, nesting depth, and byte size, or fix any highlighted syntax errors.",
    ],
    explanation: [
      "Whether you are debugging an API response, editing a JSON-LD structured data block, or inspecting a package.json file, unreadable single-line JSON slows down development. Our JSON Viewer validates syntax using the native parser, formats with clean indentation, and reports exact parse errors when a trailing comma or unquoted key breaks validity.",
      "Everything runs locally in your browser—safe for API payloads, config files, and schema markup.",
    ],
    faqs: [
      {
        question: "Does this support JSON-LD structured data?",
        answer:
          "Yes! JSON-LD is standard JSON, so you can validate and format Schema.org blocks here before embedding them in a <script type='application/ld+json'> tag.",
      },
      {
        question: "Why does JSON reject trailing commas or single quotes?",
        answer:
          "The official RFC 8259 JSON specification requires double-quoted keys and strings and disallows trailing commas and comments.",
      },
    ],
    relatedSlugs: [
      "html-viewer",
      "text-to-binary",
      "meta-tag-generator",
      "seo-score-checker",
    ],
  },

  // 18. HTML Viewer
  {
    slug: "html-viewer",
    title: "HTML Viewer & Live Preview",
    shortDescription:
      "Write or paste HTML snippets, preview them safely in a sandboxed iframe, and format or minify markup.",
    category: "development",
    executionMode: "client",
    howTo: [
      "Paste your HTML snippet into the editor.",
      "View the live rendered output side-by-side inside a sandboxed preview frame.",
      "Use Minify or Format and inspect element counts (links, images, headings).",
    ],
    explanation: [
      "Testing email templates, landing-page widgets, or meta/markup snippets is much faster when you can see the rendered result alongside the source code. Our HTML Viewer uses a sandboxed iframe (without same-origin privileges) so untrusted HTML previews safely without accessing your session.",
    ],
    faqs: [
      {
        question: "Is the HTML preview sandboxed?",
        answer:
          "Yes. The preview uses an iframe with restrictive sandbox attributes so scripts inside the snippet cannot access parent page storage or cookies.",
      },
      {
        question: "Can I see how many headings or images are in my HTML?",
        answer:
          "Yes, the stats bar counts tags, headings, links, and images automatically.",
      },
    ],
    relatedSlugs: [
      "json-viewer",
      "meta-tag-generator",
      "seo-score-checker",
      "text-to-binary",
    ],
  },

  // 19. Text to Binary
  {
    slug: "text-to-binary",
    title: "Text to Binary & Hex Converter",
    shortDescription:
      "Convert UTF-8 text to 8-bit binary, hexadecimal, or Base64—and decode binary back to readable text.",
    category: "development",
    executionMode: "client",
    howTo: [
      "Select the conversion direction (Text → Binary/Hex or Binary → Text).",
      "Type or paste your input in the left panel.",
      "Copy the converted 8-bit binary, hexadecimal, or decoded UTF-8 output immediately.",
    ],
    explanation: [
      "Computers store and transmit characters as sequences of bytes (8-bit binary numbers). Converting text to UTF-8 binary and hexadecimal is useful for teaching computer science fundamentals, debugging character encoding issues, and inspecting raw byte representations.",
      "Our converter handles full UTF-8 encoding via TextEncoder and TextDecoder, meaning emojis and non-Latin characters encode and decode accurately.",
    ],
    faqs: [
      {
        question: "Does this support UTF-8 characters and emojis?",
        answer:
          "Yes. Multi-byte UTF-8 characters are encoded into their exact sequence of 8-bit binary octets.",
      },
      {
        question: "How should binary input be formatted when decoding?",
        answer:
          "Space-separated 8-bit groups (e.g. 01001000 01101001) or continuous multiples of 8 bits both work.",
      },
    ],
    relatedSlugs: [
      "json-viewer",
      "word-counter",
      "small-text-generator",
      "html-viewer",
    ],
  },

  // 20. Age Calculator
  {
    slug: "age-calculator",
    title: "Age Calculator",
    shortDescription:
      "Calculate exact age in years, months, and days, plus total days lived and next birthday countdown.",
    category: "calculators",
    executionMode: "client",
    howTo: [
      "Select your Date of Birth.",
      "Optionally change the 'Age at Date' field (defaults to today).",
      "View your exact age breakdown in years, months, days, total weeks, total days, and days until your next birthday.",
    ],
    explanation: [
      "Calculating exact calendar age isn't just dividing days by 365—months vary between 28 and 31 days and leap years add February 29 every four years. Our Age Calculator computes exact calendar years, months, and remaining days while also providing total days and weeks between the two dates.",
    ],
    faqs: [
      {
        question: "Does the calculator account for leap years?",
        answer:
          "Yes. Calendar month lengths and leap years (including February 29) are handled accurately.",
      },
      {
        question: "Can I calculate age on a future or past date?",
        answer:
          "Yes. Adjust the 'As of Date' input to calculate age at any past or future milestone.",
      },
    ],
    relatedSlugs: [
      "hours-calculator",
      "word-counter",
      "json-viewer",
      "meta-tag-generator",
    ],
  },

  // 21. Hours Calculator
  {
    slug: "hours-calculator",
    title: "Hours & Time Duration Calculator",
    shortDescription:
      "Compute elapsed hours and minutes between start and end times with optional unpaid break deductions.",
    category: "calculators",
    executionMode: "client",
    howTo: [
      "Enter a Start Time and End Time (supports overnight shifts if End Time is earlier than Start Time).",
      "Enter an optional Break Duration in minutes.",
      "Read the net working duration in HH:MM format and decimal hours for timesheets or invoicing.",
    ],
    explanation: [
      "Converting clock times like 9:15 AM to 5:45 PM minus a 45-minute lunch break into decimal hours (7.75 hours) is a daily chore for freelancers, payroll, and project tracking. Our Hours Calculator handles overnight shifts automatically and outputs both hours:minutes and decimal hours.",
    ],
    faqs: [
      {
        question: "What if my shift crosses midnight?",
        answer:
          "If the end time is earlier than the start time (e.g., 22:00 to 06:00), the calculator automatically treats the end time as the next day.",
      },
      {
        question: "Why show decimal hours?",
        answer:
          "Timesheets and invoicing tools multiply hourly rates by decimal hours (for example, 7 hours 45 minutes = 7.75 hours).",
      },
    ],
    relatedSlugs: [
      "age-calculator",
      "word-counter",
      "json-viewer",
      "keyword-density-checker",
    ],
  },

  // 22. Merge PDF
  {
    slug: "merge-pdf",
    title: "Merge PDF",
    shortDescription:
      "Combine multiple PDF documents into a single file directly in your browser with zero server uploads.",
    category: "pdf",
    executionMode: "client",
    badge: "Popular",
    popular: true,
    howTo: [
      "Select 2 or more PDF files from your device.",
      "Review the file order and total count.",
      "Click Merge PDFs & Download to save the combined document locally.",
    ],
    explanation: [
      "Combining invoices, reports, or scanned chapters into one clean PDF shouldn't require uploading sensitive documents to a third-party server. Using pdf-lib in WebAssembly/JavaScript, this tool merges your PDFs entirely inside your browser memory.",
    ],
    faqs: [
      {
        question: "Are my PDFs uploaded anywhere?",
        answer: "No. Everything is processed locally in your browser.",
      },
      {
        question: "Does it work with password-protected PDFs?",
        answer: "Encrypted PDFs must be unlocked before merging.",
      },
    ],
    relatedSlugs: ["split-pdf", "rotate-pdf", "image-compressor", "word-counter"],
  },

  // 23. Split PDF
  {
    slug: "split-pdf",
    title: "Split PDF",
    shortDescription:
      "Extract a custom page range from any PDF document locally in your browser.",
    category: "pdf",
    executionMode: "client",
    howTo: [
      "Select a PDF file from your device.",
      "Choose the From Page and To Page range.",
      "Click Split & Download PDF to save the extracted pages.",
    ],
    explanation: [
      "Quickly pull out just the pages you need from a large report, contract, or eBook without installing desktop PDF software.",
    ],
    faqs: [
      {
        question: "Does splitting reduce page quality?",
        answer: "No. Pages are copied losslessly into a new PDF container.",
      },
    ],
    relatedSlugs: ["merge-pdf", "rotate-pdf", "image-compressor", "word-counter"],
  },

  // 24. Rotate PDF
  {
    slug: "rotate-pdf",
    title: "Rotate PDF",
    shortDescription:
      "Rotate all pages in a PDF document by 90°, 180°, or 270° clockwise in your browser.",
    category: "pdf",
    executionMode: "client",
    howTo: [
      "Upload the PDF file you want to fix.",
      "Choose 90°, 180°, or 270° clockwise rotation.",
      "Click Rotate & Download PDF.",
    ],
    explanation: [
      "Fix sideways scanned documents or landscape slides in seconds without uploading files to external servers.",
    ],
    faqs: [
      {
        question: "Is the rotation permanent in the downloaded file?",
        answer: "Yes, the page rotation metadata is updated and saved in the output PDF.",
      },
    ],
    relatedSlugs: ["merge-pdf", "split-pdf", "image-compressor", "favicon-generator"],
  },

  // 25. Domain Age Checker
  {
    slug: "domain-age-checker",
    title: "Domain Age Checker",
    shortDescription:
      "Look up domain registration date, expiration date, registrar, and exact age via public RDAP.",
    category: "domains",
    executionMode: "server",
    popular: true,
    howTo: [
      "Enter any domain name (e.g., github.com).",
      "Click Check Domain Age to query the public RDAP registry.",
      "Review registration date, expiration date, registrar, and calculated age in years.",
    ],
    explanation: [
      "Evaluating an expired domain or researching a competitor often starts with checking how long the domain has been registered. Our Domain Age Checker queries the modern RDAP (Registration Data Access Protocol) directory for structured, up-to-date registration timestamps.",
    ],
    faqs: [
      {
        question: "What is RDAP?",
        answer:
          "RDAP (Registration Data Access Protocol) is the modern, structured JSON replacement for legacy port-43 WHOIS.",
      },
    ],
    relatedSlugs: [
      "domain-hosting-checker",
      "server-status-checker",
      "seo-score-checker",
      "redirect-checker",
    ],
  },

  // 26. Domain Hosting & DNS Checker
  {
    slug: "domain-hosting-checker",
    title: "Domain Hosting & DNS Checker",
    shortDescription:
      "Inspect live A, AAAA, NS (nameservers), MX, and TXT DNS records for any domain.",
    category: "domains",
    executionMode: "server",
    howTo: [
      "Enter a domain name (e.g., example.com).",
      "Click Check DNS & Hosting.",
      "Inspect IPv4/IPv6 addresses, nameservers, mail servers, and TXT/SPF records.",
    ],
    explanation: [
      "Verify DNS propagation after migrating hosts, check which provider hosts a domain's nameservers, or audit SPF/DMARC TXT records in one click.",
    ],
    faqs: [
      {
        question: "Why might AAAA or TXT records be empty?",
        answer: "Not every domain configures IPv6 (AAAA) or TXT records.",
      },
    ],
    relatedSlugs: [
      "domain-age-checker",
      "server-status-checker",
      "geo-ip-locator",
      "redirect-checker",
    ],
  },

  // 27. Online Text Editor
  {
    slug: "online-text-editor",
    title: "Online Text Editor & Line Cleaner",
    shortDescription:
      "Find & replace text, remove duplicate lines, sort A–Z/Z–A, trim whitespace, and strip HTML tags.",
    category: "text",
    executionMode: "client",
    howTo: [
      "Paste your text or list into the editor.",
      "Click any cleanup action (Remove Duplicate Lines, Sort A–Z, Strip HTML) or use Find & Replace.",
      "Copy the cleaned output.",
    ],
    explanation: [
      "Cleaning keyword lists, deduplicating URLs, or stripping stray HTML tags from copied content is effortless with one-click browser transforms.",
    ],
    faqs: [
      {
        question: "Does Remove Duplicate Lines preserve order?",
        answer: "Yes, it keeps the first occurrence of each line in its original order.",
      },
    ],
    relatedSlugs: [
      "word-counter",
      "slug-generator",
      "keyword-density-checker",
      "lorem-ipsum-generator",
    ],
  },

  // 28. URL Slug Generator
  {
    slug: "slug-generator",
    title: "URL Slug Generator",
    shortDescription:
      "Convert any article title into a clean, lowercase, hyphenated SEO-friendly URL slug.",
    category: "text",
    executionMode: "client",
    howTo: [
      "Type or paste your article headline.",
      "Toggle stop-word removal if you want shorter slugs.",
      "Copy the generated URL slug.",
    ],
    explanation: [
      "Clean, descriptive URL slugs help both users and search engines understand page topics at a glance while removing special characters and accents.",
    ],
    faqs: [
      {
        question: "Should I remove stop words from URL slugs?",
        answer:
          "Removing filler words like 'the', 'and', or 'for' keeps URLs concise and readable, though keeping them is fine if needed for clarity.",
      },
    ],
    relatedSlugs: [
      "meta-tag-generator",
      "word-counter",
      "online-text-editor",
      "long-tail-keyword-generator",
    ],
  },

  // 29. Lorem Ipsum Generator
  {
    slug: "lorem-ipsum-generator",
    title: "Lorem Ipsum Placeholder Generator",
    shortDescription:
      "Generate clean placeholder paragraphs, sentences, or words for wireframes and mockups.",
    category: "text",
    executionMode: "client",
    howTo: [
      "Enter how many paragraphs, sentences, or words you need.",
      "Select the unit and copy the generated placeholder text.",
    ],
    explanation: [
      "Quickly populate UI prototypes, card layouts, and typography tests with natural-length placeholder copy.",
    ],
    faqs: [
      {
        question: "How many paragraphs can I generate at once?",
        answer: "Up to 50 paragraphs, sentences, or words per click.",
      },
    ],
    relatedSlugs: ["word-counter", "online-text-editor", "html-viewer", "json-viewer"],
  },

  // 30. SVG Converter
  {
    slug: "svg-converter",
    title: "SVG to PNG & WebP Converter",
    shortDescription:
      "Render inline SVG markup onto an HTML5 Canvas at 1x, 2x, or 4x resolution and export PNG or WebP.",
    category: "images",
    executionMode: "client",
    howTo: [
      "Paste valid SVG markup (with an xmlns attribute).",
      "Select 1x, 2x, or 4x output scale.",
      "Click Export PNG or Export WebP.",
    ],
    explanation: [
      "When social platforms or email clients don't accept SVG logos, exporting a crisp 2x or 4x PNG/WebP right in your browser saves opening a design tool.",
    ],
    faqs: [
      {
        question: "Why do I need xmlns in my SVG?",
        answer:
          "Browsers require xmlns='http://www.w3.org/2000/svg' when rendering standalone SVG blobs onto a Canvas.",
      },
    ],
    relatedSlugs: [
      "image-compressor",
      "favicon-generator",
      "html-viewer",
      "open-graph-generator",
    ],
  },

  // 31. Base64 & URL Encoder
  {
    slug: "base64-url-encoder",
    title: "Base64 & URL Encoder / Decoder",
    shortDescription:
      "Encode and decode UTF-8 text to Base64 or URL-safe percent-encoded strings.",
    category: "development",
    executionMode: "client",
    howTo: [
      "Choose Base64 Encode/Decode or URL Encode/Decode.",
      "Paste your string and copy the instant output.",
    ],
    explanation: [
      "Safely encode query parameters, API tokens, or UTF-8 text to Base64 without sending sensitive strings to any backend.",
    ],
    faqs: [
      {
        question: "Does Base64 encoding handle emojis and UTF-8?",
        answer: "Yes, it uses TextEncoder/TextDecoder for full UTF-8 support.",
      },
    ],
    relatedSlugs: ["json-viewer", "text-to-binary", "hash-generator", "html-viewer"],
  },

  // 32. Hash & Password Generator
  {
    slug: "hash-generator",
    title: "SHA-256 Hash & Password Generator",
    shortDescription:
      "Compute cryptographic SHA-256 hashes and generate strong random passwords using the Web Crypto API.",
    category: "development",
    executionMode: "client",
    howTo: [
      "Type any text to compute its SHA-256 hex digest.",
      "Or choose a password length (8–48 chars) and click Generate.",
    ],
    explanation: [
      "Uses your browser's native window.crypto.subtle and crypto.getRandomValues APIs for fast, cryptographically secure hashing and password generation.",
    ],
    faqs: [
      {
        question: "Is SHA-256 reversible?",
        answer: "No. SHA-256 is a one-way cryptographic hash function.",
      },
    ],
    relatedSlugs: ["base64-url-encoder", "json-viewer", "text-to-binary", "slug-generator"],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(categoryId: string): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === categoryId);
}

export function getCategoryById(id: string): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((c) => c.id === id);
}
