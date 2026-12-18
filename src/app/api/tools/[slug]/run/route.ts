import dns from "node:dns/promises";
import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getCached,
  getClientIp,
  setCached,
} from "@/lib/server/rate-limit-cache";
import { parseHtmlForSeo } from "@/lib/server/seo-parser";
import {
  CRAWLER_USER_AGENT,
  isPrivateHost,
  validatePublicHttpUrl,
} from "@/lib/server/url-guard";

interface RedirectHop {
  url: string;
  status: number;
  location?: string;
  durationMs: number;
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit & { timeoutMs?: number } = {}
): Promise<Response> {
  const { timeoutMs = 8000, ...rest } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...rest,
      signal: controller.signal,
      headers: {
        "User-Agent": CRAWLER_USER_AGENT,
        Accept: "text/html,application/xhtml+xml,*/*;q=0.8",
        ...(rest.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const ip = getClientIp(request);

  const rate = checkRateLimit(`${ip}:${slug}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a moment and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (slug === "geo-ip-locator") {
    const requestedIp =
      typeof body.ip === "string" && body.ip.trim() ? body.ip.trim() : ip;

    if (isPrivateHost(requestedIp) || requestedIp === "::1") {
      return NextResponse.json({
        ip: requestedIp,
        isPrivate: true,
        message:
          "This is a private or loopback IP address (common on localhost). Enter any public IPv4/IPv6 address like 8.8.8.8 to test geolocation.",
      });
    }

    const cacheKey = `geo:${requestedIp}`;
    const cached = getCached<Record<string, unknown>>(cacheKey);
    if (cached) {
      return NextResponse.json({ ...cached, cached: true });
    }

    try {
      const res = await fetchWithTimeout(
        `https://ipwho.is/${encodeURIComponent(requestedIp)}`,
        { timeoutMs: 5000 }
      );
      if (!res.ok) {
        return NextResponse.json(
          { error: "Geolocation provider returned an error." },
          { status: 502 }
        );
      }
      const data = (await res.json()) as Record<string, unknown>;
      if (data.success === false) {
        return NextResponse.json(
          { error: String(data.message ?? "Unable to geolocate IP.") },
          { status: 400 }
        );
      }
      const payload = {
        ip: String(data.ip ?? requestedIp),
        isPrivate: false,
        country: String(data.country ?? "Unknown"),
        region: String(data.region ?? ""),
        city: String(data.city ?? ""),
        timezone:
          typeof data.timezone === "object" && data.timezone !== null
            ? String((data.timezone as Record<string, unknown>).id ?? "")
            : "",
        isp:
          typeof data.connection === "object" && data.connection !== null
            ? String((data.connection as Record<string, unknown>).isp ?? "")
            : "",
      };
      setCached(cacheKey, payload, 300_000);
      return NextResponse.json(payload);
    } catch {
      return NextResponse.json(
        { error: "Could not reach geolocation service." },
        { status: 502 }
      );
    }
  }

  const rawUrl = typeof body.url === "string" ? body.url : "";
  const validated = validatePublicHttpUrl(rawUrl);
  if (!validated.url) {
    return NextResponse.json(
      { error: validated.error ?? "Invalid URL." },
      { status: 400 }
    );
  }
  const targetUrl = validated.url.toString();

  if (slug === "redirect-checker") {
    const cacheKey = `redirect:${targetUrl}`;
    const cached = getCached<Record<string, unknown>>(cacheKey);
    if (cached) return NextResponse.json({ ...cached, cached: true });

    const hops: RedirectHop[] = [];
    const visited = new Set<string>();
    let currentUrl = targetUrl;
    let loopDetected = false;

    try {
      for (let i = 0; i < 10; i++) {
        if (visited.has(currentUrl)) {
          loopDetected = true;
          break;
        }
        visited.add(currentUrl);

        const start = performance.now();
        const res = await fetchWithTimeout(currentUrl, {
          redirect: "manual",
          timeoutMs: 7000,
        });
        const durationMs = Math.round(performance.now() - start);
        const location = res.headers.get("location") ?? undefined;

        hops.push({
          url: currentUrl,
          status: res.status,
          location,
          durationMs,
        });

        if (res.status >= 300 && res.status < 400 && location) {
          const nextParsed = new URL(location, currentUrl);
          if (isPrivateHost(nextParsed.hostname)) {
            return NextResponse.json(
              { error: "Redirect target points to a disallowed private host." },
              { status: 400 }
            );
          }
          currentUrl = nextParsed.toString();
        } else {
          break;
        }
      }

      const payload = {
        startUrl: targetUrl,
        finalUrl: hops[hops.length - 1]?.url ?? targetUrl,
        hopCount: hops.length,
        loopDetected,
        hops,
      };
      setCached(cacheKey, payload, 60_000);
      return NextResponse.json(payload);
    } catch {
      return NextResponse.json(
        { error: "Failed to connect to the target URL within timeout." },
        { status: 502 }
      );
    }
  }

  if (slug === "server-status-checker") {
    const start = performance.now();
    try {
      const res = await fetchWithTimeout(targetUrl, { timeoutMs: 8000 });
      const latencyMs = Math.round(performance.now() - start);
      return NextResponse.json({
        url: targetUrl,
        up: res.status >= 200 && res.status < 500,
        status: res.status,
        statusText: res.statusText,
        latencyMs,
        headers: {
          server: res.headers.get("server") ?? "—",
          contentType: res.headers.get("content-type") ?? "—",
          cacheControl: res.headers.get("cache-control") ?? "—",
        },
      });
    } catch {
      return NextResponse.json({
        url: targetUrl,
        up: false,
        status: 0,
        statusText: "Connection failed or timed out",
        latencyMs: Math.round(performance.now() - start),
        headers: {},
      });
    }
  }

  if (slug === "seo-score-checker" || slug === "meta-tags-analyzer") {
    const cacheKey = `seo:${targetUrl}`;
    const cached = getCached<Record<string, unknown>>(cacheKey);
    if (cached) return NextResponse.json({ ...cached, cached: true });

    try {
      const start = performance.now();
      const res = await fetchWithTimeout(targetUrl, { timeoutMs: 10000 });
      const html = await res.text();
      const durationMs = Math.round(performance.now() - start);

      const report = parseHtmlForSeo(html.slice(0, 512_000));
      const payload = {
        url: res.url || targetUrl,
        status: res.status,
        durationMs,
        ...report,
      };
      setCached(cacheKey, payload, 120_000);
      return NextResponse.json(payload);
    } catch {
      return NextResponse.json(
        { error: "Unable to fetch HTML from the target URL." },
        { status: 502 }
      );
    }
  }

  if (slug === "page-speed-test") {
    const strategy = body.strategy === "desktop" ? "desktop" : "mobile";
    const apiKey = process.env.PAGESPEED_API_KEY;
    const cacheKey = `speed:${strategy}:${targetUrl}`;
    const cached = getCached<Record<string, unknown>>(cacheKey);
    if (cached) return NextResponse.json({ ...cached, cached: true });

    if (apiKey) {
      try {
        const endpoint = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(
          targetUrl
        )}&strategy=${strategy}&key=${encodeURIComponent(apiKey)}`;
        const psiRes = await fetchWithTimeout(endpoint, { timeoutMs: 15000 });
        if (psiRes.ok) {
          const data = (await psiRes.json()) as {
            lighthouseResult?: {
              categories?: { performance?: { score?: number } };
              audits?: Record<string, { displayValue?: string }>;
            };
          };
          const perf =
            data.lighthouseResult?.categories?.performance?.score ?? 0;
          const audits = data.lighthouseResult?.audits ?? {};
          const payload = {
            mode: "lighthouse",
            url: targetUrl,
            strategy,
            performanceScore: Math.round(perf * 100),
            lcp: audits["largest-contentful-paint"]?.displayValue ?? "—",
            cls: audits["cumulative-layout-shift"]?.displayValue ?? "—",
            fcp: audits["first-contentful-paint"]?.displayValue ?? "—",
            ttfb: audits["server-response-time"]?.displayValue ?? "—",
          };
          setCached(cacheKey, payload, 300_000);
          return NextResponse.json(payload);
        }
      } catch {
        // Fall through to live server timing audit
      }
    }

    try {
      const ttfbStart = performance.now();
      const res = await fetchWithTimeout(targetUrl, { timeoutMs: 10000 });
      const ttfbMs = Math.round(performance.now() - ttfbStart);
      const html = await res.text();
      const totalMs = Math.round(performance.now() - ttfbStart);
      const payloadBytes = new TextEncoder().encode(html).length;
      const scriptsCount = (html.match(/<script\b[^>]*>/gi) ?? []).length;
      const stylesCount = (
        html.match(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi) ?? []
      ).length;

      const payload = {
        mode: "server-timing",
        url: res.url || targetUrl,
        strategy,
        status: res.status,
        ttfbMs,
        totalMs,
        payloadKb: Number((payloadBytes / 1024).toFixed(1)),
        encoding: res.headers.get("content-encoding") ?? "none",
        scriptsCount,
        stylesCount,
      };
      setCached(cacheKey, payload, 60_000);
      return NextResponse.json(payload);
    } catch {
      return NextResponse.json(
        { error: "Failed to measure page speed for the target URL." },
        { status: 502 }
      );
    }
  }

  if (slug === "domain-age-checker") {
    const hostname = validated.url.hostname.replace(/^www\./, "");
    const cacheKey = `rdap:${hostname}`;
    const cached = getCached<Record<string, unknown>>(cacheKey);
    if (cached) return NextResponse.json({ ...cached, cached: true });

    try {
      const res = await fetchWithTimeout(
        `https://rdap.org/domain/${encodeURIComponent(hostname)}`,
        { timeoutMs: 8000 }
      );
      if (!res.ok) {
        return NextResponse.json(
          { error: `RDAP lookup failed with status ${res.status}.` },
          { status: 502 }
        );
      }
      const data = (await res.json()) as {
        events?: { eventAction?: string; eventDate?: string }[];
        entities?: {
          roles?: string[];
          vcardArray?: [string, unknown[]];
        }[];
      };

      const events = data.events ?? [];
      const regEvent = events.find((e) => e.eventAction === "registration");
      const expEvent = events.find((e) => e.eventAction === "expiration");
      const updEvent = events.find((e) => e.eventAction === "last changed");

      const registeredAt = regEvent?.eventDate ?? null;
      const ageYears = registeredAt
        ? Number(
            (
              (Date.now() - new Date(registeredAt).getTime()) /
              (365.25 * 86_400_000)
            ).toFixed(1)
          )
        : null;

      let registrar = "Unknown";
      const regEntity = (data.entities ?? []).find((e) =>
        e.roles?.includes("registrar")
      );
      if (regEntity?.vcardArray?.[1]) {
        const fnField = regEntity.vcardArray[1].find(
          (item) => Array.isArray(item) && item[0] === "fn"
        ) as unknown[] | undefined;
        if (fnField && typeof fnField[3] === "string") {
          registrar = fnField[3];
        }
      }

      const payload = {
        domain: hostname,
        registeredAt,
        expiresAt: expEvent?.eventDate ?? null,
        updatedAt: updEvent?.eventDate ?? null,
        ageYears,
        registrar,
      };
      setCached(cacheKey, payload, 600_000);
      return NextResponse.json(payload);
    } catch {
      return NextResponse.json(
        { error: "Unable to complete RDAP lookup for this domain." },
        { status: 502 }
      );
    }
  }

  if (slug === "domain-hosting-checker") {
    const hostname = validated.url.hostname;
    const cacheKey = `dns:${hostname}`;
    const cached = getCached<Record<string, unknown>>(cacheKey);
    if (cached) return NextResponse.json({ ...cached, cached: true });

    const [a, aaaa, ns, mx, txt] = await Promise.all([
      dns.resolve4(hostname).catch(() => [] as string[]),
      dns.resolve6(hostname).catch(() => [] as string[]),
      dns.resolveNs(hostname).catch(() => [] as string[]),
      dns.resolveMx(hostname).catch(() => [] as { exchange: string; priority: number }[]),
      dns.resolveTxt(hostname).catch(() => [] as string[][]),
    ]);

    const payload = {
      domain: hostname,
      a,
      aaaa,
      ns,
      mx,
      txt: txt.map((chunks) => chunks.join("")),
    };
    setCached(cacheKey, payload, 120_000);
    return NextResponse.json(payload);
  }

  return NextResponse.json(
    { error: `Unknown server tool: ${slug}` },
    { status: 404 }
  );
}
