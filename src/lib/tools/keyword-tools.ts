const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "has",
  "he",
  "in",
  "is",
  "it",
  "its",
  "of",
  "on",
  "or",
  "that",
  "the",
  "to",
  "was",
  "were",
  "will",
  "with",
  "this",
  "you",
  "your",
  "we",
  "they",
  "their",
  "can",
  "if",
  "not",
  "but",
]);

export interface KeywordDensityItem {
  phrase: string;
  count: number;
  densityPercent: number;
}

export interface KeywordDensityReport {
  totalWords: number;
  oneWord: KeywordDensityItem[];
  twoWord: KeywordDensityItem[];
  threeWord: KeywordDensityItem[];
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^['-]+|['-]+$/g, ""))
    .filter(Boolean);
}

function buildNgrams(
  tokens: string[],
  n: number,
  totalWords: number,
  excludeStopWords: boolean
): KeywordDensityItem[] {
  const counts = new Map<string, number>();

  for (let i = 0; i <= tokens.length - n; i++) {
    const slice = tokens.slice(i, i + n);
    if (excludeStopWords) {
      if (n === 1 && STOP_WORDS.has(slice[0])) continue;
      if (n > 1 && slice.every((w) => STOP_WORDS.has(w))) continue;
    }
    const phrase = slice.join(" ");
    counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 15)
    .map(([phrase, count]) => ({
      phrase,
      count,
      densityPercent:
        totalWords > 0
          ? Number(((count / totalWords) * 100).toFixed(2))
          : 0,
    }));
}

export function analyzeKeywordDensity(
  text: string,
  excludeStopWords = true
): KeywordDensityReport {
  const tokens = tokenize(text);
  const totalWords = tokens.length;

  return {
    totalWords,
    oneWord: buildNgrams(tokens, 1, totalWords, excludeStopWords),
    twoWord: buildNgrams(tokens, 2, totalWords, excludeStopWords),
    threeWord: buildNgrams(tokens, 3, totalWords, excludeStopWords),
  };
}

export type LongTailGroup = "questions" | "commercial" | "comparisons" | "howto";

export interface LongTailIdea {
  keyword: string;
  group: LongTailGroup;
}

const QUESTION_TEMPLATES = [
  "what is {seed}",
  "how does {seed} work",
  "why use {seed}",
  "when to use {seed}",
  "is {seed} worth it",
  "what are the benefits of {seed}",
];

const COMMERCIAL_TEMPLATES = [
  "best {seed}",
  "best {seed} for beginners",
  "best {seed} for small business",
  "free {seed} tools",
  "affordable {seed} software",
  "{seed} pricing",
  "{seed} checklist",
];

const COMPARISON_TEMPLATES = [
  "{seed} vs alternatives",
  "{seed} comparison",
  "best alternative to {seed}",
  "{seed} pros and cons",
];

const HOWTO_TEMPLATES = [
  "how to start with {seed}",
  "how to improve {seed}",
  "how to audit {seed}",
  "{seed} step by step guide",
  "{seed} examples",
  "{seed} best practices",
];

export function generateLongTailKeywords(
  seed: string,
  groups: LongTailGroup[] = ["questions", "commercial", "comparisons", "howto"]
): LongTailIdea[] {
  const cleaned = seed.trim().toLowerCase();
  if (!cleaned) return [];

  const groupMap: Record<LongTailGroup, string[]> = {
    questions: QUESTION_TEMPLATES,
    commercial: COMMERCIAL_TEMPLATES,
    comparisons: COMPARISON_TEMPLATES,
    howto: HOWTO_TEMPLATES,
  };

  const results: LongTailIdea[] = [];
  for (const group of groups) {
    for (const tpl of groupMap[group]) {
      results.push({
        keyword: tpl.replace("{seed}", cleaned),
        group,
      });
    }
  }

  return results;
}
