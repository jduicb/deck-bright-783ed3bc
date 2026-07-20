import Papa from "papaparse";
import type { ColumnMapping } from "./types";

export type ParsedFile = {
  headers: string[];
  rows: Record<string, string>[];
  delimiter: string;
  hasHeader: boolean;
};

type ParseImportedTextOptions = {
  delimiter?: string;
  defaultName?: string;
};

const FRONT_KEYS = ["front", "question", "q", "prompt", "term", "שאלה", "חזית"];
const BACK_KEYS = ["back", "answer", "a", "response", "definition", "תשובה", "גב"];
const TAG_KEYS = ["tags", "tag", "category", "categories", "תגיות", "תגית"];
const DIFF_KEYS = ["difficulty", "level", "רמה", "קושי"];
const PRIO_KEYS = ["priority", "importance", "עדיפות"];
const OPTION_KEYS = ["options", "choices", "answer_options", "distractors", "אפשרויות", "מסיחים"];
const IMAGE_KEYS = [
  "images",
  "image",
  "imageurl",
  "image_url",
  "img",
  "picture",
  "figure",
  "diagram",
  "תמונה",
];
const MIN_PARTIAL_MATCH_LENGTH = 2;

function looksLikeHeader(row: string[]): boolean {
  const normalize = (v: string) =>
    v
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "");
  const normalizedRow = row.map(normalize);
  const headerKeys = [...FRONT_KEYS, ...BACK_KEYS, ...TAG_KEYS].map(normalize);
  const joined = normalizedRow.join(" ");
  return (
    headerKeys.some((k) => normalizedRow.includes(k)) ||
    /question|answer|front|back|שאלה|תשובה/.test(joined)
  );
}

function stripUtf8Bom(text: string): string {
  return text.replace(/^\uFEFF/, "");
}

export function parseText(textInput: string, options: ParseImportedTextOptions = {}): ParsedFile {
  const text = stripUtf8Bom(textInput);
  if (!text.trim()) throw new Error("הקובץ ריק.");

  const result = Papa.parse<string[]>(text, {
    delimiter: options.delimiter ?? "",
    delimitersToGuess: [",", "\t", ";", "|"],
    skipEmptyLines: true,
  });

  if (result.errors && result.errors.length > 0) {
    const errorMsg = result.errors.map((e) => `${e.type}: ${e.message} (row ${e.row})`).join(", ");
    throw new Error(`PapaParse errors: ${errorMsg}`);
  }

  const data = result.data.filter((r) => r.length > 0);
  if (data.length === 0) throw new Error("לא נמצאו שורות בקובץ.");

  const hasHeader = looksLikeHeader(data[0]);
  let headers: string[];
  let bodyRows: string[][];

  if (hasHeader) {
    headers = data[0].map((h, i) => h.trim() || `Column ${i + 1}`);
    bodyRows = data.slice(1);
  } else {
    const cols = Math.max(...data.map((r) => r.length));
    headers = Array.from({ length: cols }, (_, i) => `Column ${i + 1}`);
    bodyRows = data;
  }

  const rows = bodyRows.map((r) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = (r[i] ?? "").toString();
    });
    return obj;
  });

  return { headers, rows, delimiter: result.meta.delimiter ?? ",", hasHeader };
}

export async function parseFile(file: File): Promise<ParsedFile> {
  return parseText(await file.text());
}

export function parseImportedText(
  text: string,
  options: ParseImportedTextOptions = {},
): ParsedFile {
  return parseText(text, options);
}

export function autoMap(headers: string[]): Partial<ColumnMapping> {
  const normalize = (v: string) =>
    v
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "");
  const normalized = headers.map(normalize);
  const find = (keys: string[]) => {
    const normalizedKeys = keys.map(normalize);
    for (const k of normalizedKeys) {
      const i = normalized.indexOf(k);
      if (i >= 0) return headers[i];
    }
    for (const k of normalizedKeys.filter((x) => x.length >= MIN_PARTIAL_MATCH_LENGTH)) {
      const i = normalized.findIndex((h) => h.includes(k) || k.includes(h));
      if (i >= 0) return headers[i];
    }
    return undefined;
  };
  const front = find(FRONT_KEYS);
  const back = find(BACK_KEYS);
  return {
    front: front ?? headers[0],
    back: back ?? headers[1],
    image: find(IMAGE_KEYS),
    options: find(OPTION_KEYS),
    tags: find(TAG_KEYS),
    difficulty: find(DIFF_KEYS),
    priority: find(PRIO_KEYS),
  };
}

export function cleanText(s: string): string {
  return s
    .replace(/&lt;br\s*\/?&gt;/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/&nbsp;/gi, " ")
    .replace(/ \| /g, "\n")
    .replace(/ (GET|POST|HEAD|PUT|DELETE) \//g, "\n$1 /")
    .replace(
      / (Host|Accept|Accept-Language|If-Modified-Since|User Agent|Connection|Content-Type|Content-Length|Date|Server|Last-Modified|ETag):/g,
      "\n$1:",
    )
    .replace(/\s+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function splitTags(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(/[,;|]+|\s{2,}/)
    .map((t) => t.trim())
    .filter(Boolean);
}
