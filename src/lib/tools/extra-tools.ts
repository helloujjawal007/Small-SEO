const SLUG_STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "the",
  "of",
  "in",
  "on",
  "at",
  "to",
  "for",
  "with",
  "by",
  "is",
]);

export function generateSlug(text: string, removeStopWords = false): string {
  const words = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = removeStopWords
    ? words.filter((w) => !SLUG_STOP_WORDS.has(w))
    : words;

  return (filtered.length > 0 ? filtered : words).join("-");
}

const LOREM_SENTENCES = [
  "Fast websites earn higher engagement and better search visibility.",
  "Clean semantic HTML helps crawlers understand your page hierarchy immediately.",
  "Optimizing images to WebP reduces payload size without sacrificing clarity.",
  "Structured data gives search engines explicit context about your content.",
  "Consistent internal linking distributes authority across important landing pages.",
  "Reducing unused JavaScript keeps interaction latency low on mobile devices.",
  "Descriptive meta titles and descriptions improve organic click-through rates.",
  "A valid XML sitemap accelerates discovery of newly published articles.",
];

export function generateLoremIpsum(
  count: number,
  mode: "paragraphs" | "sentences" | "words"
): string {
  const safeCount = Math.max(1, Math.min(50, count));

  if (mode === "sentences") {
    return Array.from(
      { length: safeCount },
      (_, i) => LOREM_SENTENCES[i % LOREM_SENTENCES.length]
    ).join(" ");
  }

  if (mode === "words") {
    const allWords = LOREM_SENTENCES.join(" ").split(/\s+/);
    return Array.from(
      { length: safeCount },
      (_, i) => allWords[i % allWords.length]
    ).join(" ");
  }

  return Array.from({ length: safeCount }, (_, p) => {
    const start = (p * 3) % LOREM_SENTENCES.length;
    return [0, 1, 2, 3]
      .map((offset) => LOREM_SENTENCES[(start + offset) % LOREM_SENTENCES.length])
      .join(" ");
  }).join("\n\n");
}

export type LineTransformAction =
  | "dedupe"
  | "sort-asc"
  | "sort-desc"
  | "trim"
  | "remove-empty"
  | "strip-html";

export function transformText(text: string, action: LineTransformAction): string {
  switch (action) {
    case "dedupe": {
      const seen = new Set<string>();
      return text
        .split(/\r?\n/)
        .filter((line) => {
          if (seen.has(line)) return false;
          seen.add(line);
          return true;
        })
        .join("\n");
    }
    case "sort-asc":
      return text
        .split(/\r?\n/)
        .sort((a, b) => a.localeCompare(b))
        .join("\n");
    case "sort-desc":
      return text
        .split(/\r?\n/)
        .sort((a, b) => b.localeCompare(a))
        .join("\n");
    case "trim":
      return text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .join("\n");
    case "remove-empty":
      return text
        .split(/\r?\n/)
        .filter((l) => l.trim().length > 0)
        .join("\n");
    case "strip-html":
      return text.replace(/<[^>]*>/g, "");
  }
}

export function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary);
}

export function decodeBase64Utf8(b64: string): { text: string; error?: string } {
  try {
    const binary = atob(b64.trim());
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return { text: new TextDecoder().decode(bytes) };
  } catch {
    return { text: "", error: "Invalid Base64 string." };
  }
}
