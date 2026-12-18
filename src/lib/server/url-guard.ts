export const CRAWLER_USER_AGENT =
  "ToolCraftBot/1.0 (+https://toolcraft.example.com/about)";

const PRIVATE_IP_PATTERNS = [
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^::1$/,
  /^fc00:/i,
  /^fe80:/i,
];

export function isPrivateHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === "localhost" ||
    lower.endsWith(".localhost") ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal")
  ) {
    return true;
  }
  return PRIVATE_IP_PATTERNS.some((re) => re.test(lower));
}

export function validatePublicHttpUrl(raw: string): {
  url?: URL;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { error: "Please enter a URL." };
  }

  const normalized = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(normalized);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { error: "Only http:// and https:// URLs are supported." };
    }
    if (isPrivateHost(parsed.hostname)) {
      return {
        error: "Private, loopback, and local network addresses are not allowed.",
      };
    }
    return { url: parsed };
  } catch {
    return { error: "Please enter a valid URL (e.g. https://example.com)." };
  }
}
