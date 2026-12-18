export interface MetaTagInput {
  title: string;
  description: string;
  keywords: string;
  author: string;
  canonicalUrl: string;
  robotsIndex: "index" | "noindex";
  robotsFollow: "follow" | "nofollow";
  viewport: boolean;
  charset: string;
}

export interface OpenGraphInput {
  title: string;
  description: string;
  url: string;
  siteName: string;
  type: "website" | "article" | "product" | "profile";
  imageUrl: string;
  twitterCard: "summary_large_image" | "summary";
  twitterHandle: string;
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function generateMetaTags(input: MetaTagInput): string {
  const lines: string[] = [];

  if (input.charset) {
    lines.push(`<meta charset="${escapeHtmlAttr(input.charset)}" />`);
  }
  if (input.viewport) {
    lines.push(
      `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`
    );
  }
  if (input.title.trim()) {
    lines.push(`<title>${escapeHtmlAttr(input.title.trim())}</title>`);
  }
  if (input.description.trim()) {
    lines.push(
      `<meta name="description" content="${escapeHtmlAttr(input.description.trim())}" />`
    );
  }
  if (input.keywords.trim()) {
    lines.push(
      `<meta name="keywords" content="${escapeHtmlAttr(input.keywords.trim())}" />`
    );
  }
  if (input.author.trim()) {
    lines.push(
      `<meta name="author" content="${escapeHtmlAttr(input.author.trim())}" />`
    );
  }
  lines.push(
    `<meta name="robots" content="${input.robotsIndex}, ${input.robotsFollow}" />`
  );
  if (input.canonicalUrl.trim()) {
    lines.push(
      `<link rel="canonical" href="${escapeHtmlAttr(input.canonicalUrl.trim())}" />`
    );
  }

  return lines.join("\n");
}

export function generateOpenGraphTags(input: OpenGraphInput): string {
  const lines: string[] = [];

  lines.push(`<meta property="og:type" content="${escapeHtmlAttr(input.type)}" />`);
  if (input.title.trim()) {
    lines.push(
      `<meta property="og:title" content="${escapeHtmlAttr(input.title.trim())}" />`
    );
  }
  if (input.description.trim()) {
    lines.push(
      `<meta property="og:description" content="${escapeHtmlAttr(input.description.trim())}" />`
    );
  }
  if (input.url.trim()) {
    lines.push(
      `<meta property="og:url" content="${escapeHtmlAttr(input.url.trim())}" />`
    );
  }
  if (input.siteName.trim()) {
    lines.push(
      `<meta property="og:site_name" content="${escapeHtmlAttr(input.siteName.trim())}" />`
    );
  }
  if (input.imageUrl.trim()) {
    lines.push(
      `<meta property="og:image" content="${escapeHtmlAttr(input.imageUrl.trim())}" />`
    );
  }

  lines.push(
    `<meta name="twitter:card" content="${escapeHtmlAttr(input.twitterCard)}" />`
  );
  if (input.twitterHandle.trim()) {
    const handle = input.twitterHandle.trim().startsWith("@")
      ? input.twitterHandle.trim()
      : `@${input.twitterHandle.trim()}`;
    lines.push(`<meta name="twitter:site" content="${escapeHtmlAttr(handle)}" />`);
  }
  if (input.title.trim()) {
    lines.push(
      `<meta name="twitter:title" content="${escapeHtmlAttr(input.title.trim())}" />`
    );
  }
  if (input.description.trim()) {
    lines.push(
      `<meta name="twitter:description" content="${escapeHtmlAttr(input.description.trim())}" />`
    );
  }
  if (input.imageUrl.trim()) {
    lines.push(
      `<meta name="twitter:image" content="${escapeHtmlAttr(input.imageUrl.trim())}" />`
    );
  }

  return lines.join("\n");
}
