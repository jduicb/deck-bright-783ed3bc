import type { ParsedFile } from "./parse";
import { cleanText, splitTags } from "./parse";
import type { Card, ColumnMapping } from "./types";

type ImportedCard = Omit<
  Card,
  | "id"
  | "timesSeen"
  | "timesAgain"
  | "timesHard"
  | "timesGood"
  | "timesEasy"
  | "isMistake"
>;

function normalizeImageUrl(raw: string): string | undefined {
  let value = raw.trim();
  if (!value) return undefined;

  // Prefer the WebP variant for any local PNG references (deck images were converted).
  if (/\.png(\?|$)/i.test(value) && !/^https?:/i.test(value)) {
    value = value.replace(/\.png(\?|$)/i, ".webp$1");
  }

  const base = import.meta.env.BASE_URL || '/';

  if (value.startsWith("/")) {
    return base.replace(/\/$/, '') + value;
  }
  if (value.startsWith("img/") || value.startsWith("decks/")) {
    return base.replace(/\/$/, '') + '/' + value;
  }

  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    if (url.protocol === "http:") url.protocol = "https:";
    return url.toString();
  } catch {
    return undefined;
  }
}

function splitImageUrls(raw: string): string[] {
  return raw
    .split(/[;|]+/)
    .map((x) => normalizeImageUrl(x))
    .filter((x): x is string => Boolean(x));
}

function splitOptions(raw: string): string[] | undefined {
  const separator = /\r?\n|[;|]+/.test(raw) ? /\r?\n|[;|]+/ : /,+/;
  const options = raw
    .split(separator)
    .map(cleanText)
    .filter(Boolean);

  return options.length ? options : undefined;
}

export function buildCardsFromParsed(
  parsed: ParsedFile,
  mapping: Partial<ColumnMapping>,
): ImportedCard[] {
  if (!mapping.front || !mapping.back) {
    throw new Error("Missing front/back mapping.");
  }

  const seenIds = new Set<string>();

  return parsed.rows
    .map((r) => {
      const front = cleanText(r[mapping.front!] ?? "");
      const back = cleanText(r[mapping.back!] ?? "");
      const cardId = mapping.cardId ? cleanText(r[mapping.cardId] ?? "") || undefined : undefined;
      const images = mapping.image ? splitImageUrls(r[mapping.image] ?? "") : [];
      const options = mapping.options ? splitOptions(r[mapping.options] ?? "") : undefined;
      const tags = mapping.tags ? splitTags(r[mapping.tags] ?? "") : [];
      const difficulty = mapping.difficulty
        ? cleanText(r[mapping.difficulty] ?? "") || undefined
        : undefined;
      const priority = mapping.priority
        ? cleanText(r[mapping.priority] ?? "") || undefined
        : undefined;
      const source = mapping.source
        ? cleanText(r[mapping.source] ?? "") || undefined
        : undefined;

      let chapter: number | undefined;
      let section: number | undefined;

      const chapterSource = `${cardId ?? ""} ${source ?? ""}`;
      const cMatch =
        chapterSource.match(/c(\d+)s\d+/i) ||
        chapterSource.match(/[?&]c=(\d+)/i) ||
        chapterSource.match(/chapter-(\d+)/i);
      if (cMatch) chapter = parseInt(cMatch[1], 10);

      const sMatch = chapterSource.match(/c\d+s(\d+)/i) || chapterSource.match(/[?&]s=(\d+)/i);
      if (sMatch) section = parseInt(sMatch[1], 10);

      return {
        cardId,
        front,
        back,
        image: images[0],
        imageUrl: images[0],
        images: images.length ? images : undefined,
        options,
        tags,
        difficulty,
        priority,
        source,
        chapter,
        section,
      };
    })
    .filter((c) => {
      if (!c.front || !c.back) {
        console.warn(`Skipping card due to missing front or back text. ID: ${c.cardId || "Unknown"}`);
        return false;
      }
      if (c.cardId) {
        if (seenIds.has(c.cardId)) {
          console.error(`Validation Error: Duplicate CardID found: ${c.cardId}. Skipping duplicate.`);
          return false;
        }
        seenIds.add(c.cardId);
      }
      return true;
    });
}
