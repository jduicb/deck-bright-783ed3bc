import type { ParsedFile } from "./parse";
import { cleanText, splitTags } from "./parse";
import type { Card, ColumnMapping } from "./types";

type ImportedCard = Omit<
  Card,
  "id" | "timesSeen" | "timesAgain" | "timesHard" | "timesGood" | "timesEasy" | "isMistake"
>;

function normalizeImageUrl(raw: string): string | undefined {
  let value = raw.trim();
  if (!value) return undefined;

  // Prefer the WebP variant for any local PNG references (deck images were converted).
  if (/\.png(\?|$)/i.test(value) && !/^https?:/i.test(value)) {
    value = value.replace(/\.png(\?|$)/i, ".webp$1");
  }

  const base = import.meta.env.BASE_URL || "/";

  if (value.startsWith("/")) {
    return base.replace(/\/$/, "") + value;
  }
  if (value.startsWith("img/") || value.startsWith("decks/")) {
    return base.replace(/\/$/, "") + "/" + value;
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
  const options = raw.split(separator).map(cleanText).filter(Boolean);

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
      const source = mapping.source ? cleanText(r[mapping.source] ?? "") || undefined : undefined;

      let chapter: number | undefined;
      let section: number | undefined;
      let collection: "chapter" | "exam" | "interactive" | "practice" | "misc" = "misc";

      const chapterSource = `${cardId ?? ""} ${source ?? ""}`.toLowerCase();

      if (chapterSource.includes("exam")) collection = "exam";
      else if (chapterSource.includes("interactive")) collection = "interactive";
      else if (chapterSource.includes("practice")) collection = "practice";
      else if (
        chapterSource.match(/c(\d+)s\d+/i) ||
        chapterSource.match(/[?&]c=(\d+)/i) ||
        chapterSource.match(/chapter-(\d+)/i) ||
        chapterSource.match(/chapter_(\d+)/i)
      ) {
        collection = "chapter";
      }

      const cMatch =
        chapterSource.match(/^c(\d+)_q\d+/i) ||
        chapterSource.match(/practice_ch(\d+)_/i) ||
        chapterSource.match(/c(\d+)s\d+/i) ||
        chapterSource.match(/[?&]c=(\d+)/i) ||
        chapterSource.match(/chapter[_\s-]?(\d+)/i);
      
      if (cMatch) {
        chapter = parseInt(cMatch[1], 10);
      } else {
        if (chapterSource.includes("wireshark_ethernet_arp") || chapterSource.includes("learning_switch")) chapter = 6;
        else if (chapterSource.includes("circuit_switching") || chapterSource.includes("ps_versus_cs")) chapter = 1;
        else if (chapterSource.includes("tcp_rtt") || chapterSource.includes("tcp_retrans") || chapterSource.includes("rdt")) chapter = 3;
      }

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
        collection,
      };
    })
    .filter((c) => {
      if (!c.front || !c.back) {
        throw new Error(
          `Validation Error: Missing front or back text. ID: ${c.cardId || "Unknown"}`,
        );
      }
      if (mapping.cardId && !c.cardId) {
        throw new Error(
          `Validation Error: Missing CardID in row. Every card must have a CardID in production decks.`,
        );
      }
      if (c.cardId) {
        if (seenIds.has(c.cardId)) {
          throw new Error(`Validation Error: Duplicate CardID found: ${c.cardId}`);
        }
        seenIds.add(c.cardId);
      }
      return true;
    });
}
