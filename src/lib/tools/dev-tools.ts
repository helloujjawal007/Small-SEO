export interface JsonFormatResult {
  valid: boolean;
  output: string;
  error?: string;
  stats?: {
    bytes: number;
    keys: number;
    depth: number;
  };
}

function measureJson(value: unknown, depth = 0): { keys: number; depth: number } {
  if (value === null || typeof value !== "object") {
    return { keys: 0, depth };
  }
  if (Array.isArray(value)) {
    let keys = 0;
    let maxDepth = depth;
    for (const item of value) {
      const sub = measureJson(item, depth + 1);
      keys += sub.keys;
      if (sub.depth > maxDepth) maxDepth = sub.depth;
    }
    return { keys, depth: maxDepth };
  }

  const entries = Object.entries(value as Record<string, unknown>);
  let keys = entries.length;
  let maxDepth = depth;
  for (const [, v] of entries) {
    const sub = measureJson(v, depth + 1);
    keys += sub.keys;
    if (sub.depth > maxDepth) maxDepth = sub.depth;
  }
  return { keys, depth: maxDepth };
}

export function formatJson(
  raw: string,
  indent: 2 | 4 | 0 = 2
): JsonFormatResult {
  if (!raw.trim()) {
    return { valid: true, output: "" };
  }

  try {
    const parsed = JSON.parse(raw);
    const output =
      indent === 0 ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
    const metrics = measureJson(parsed);
    return {
      valid: true,
      output,
      stats: {
        bytes: new TextEncoder().encode(output).length,
        keys: metrics.keys,
        depth: metrics.depth,
      },
    };
  } catch (err) {
    return {
      valid: false,
      output: "",
      error: err instanceof Error ? err.message : "Invalid JSON",
    };
  }
}

export interface HtmlStats {
  elements: number;
  links: number;
  images: number;
  headings: number;
  bytes: number;
}

export function inspectHtmlStats(html: string): HtmlStats {
  const tagMatches = html.match(/<[a-zA-Z][^>]*>/g) ?? [];
  const links = (html.match(/<a\b[^>]*>/gi) ?? []).length;
  const images = (html.match(/<img\b[^>]*>/gi) ?? []).length;
  const headings = (html.match(/<h[1-6]\b[^>]*>/gi) ?? []).length;

  return {
    elements: tagMatches.length,
    links,
    images,
    headings,
    bytes: new TextEncoder().encode(html).length,
  };
}
