import Papa from "papaparse";
import type { ColumnMapping } from "./types";

export type ParsedFile = {
  headers: string[];
  rows: Record<string, string>[];
  delimiter: string;
  hasHeader: boolean;
};

const FRONT_KEYS = ["front", "question", "q", "prompt", "term", "שאלה", "חזית"];
const BACK_KEYS = ["back", "answer", "a", "response", "definition", "תשובה", "גב"];
const TAG_KEYS = ["tags", "tag", "category", "categories", "תגיות", "תגית"];
const DIFF_KEYS = ["difficulty", "level", "רמה", "קושי"];
const PRIO_KEYS = ["priority", "importance", "עדיפות"];
const MIN_PARTIAL_MATCH_LENGTH = 2;

function detectDelimiter(text: string): string {
  const guessed = Papa.parse<string[]>(text, {
    preview: 10,
    skipEmptyLines: true,
    delimitersToGuess: [",", "\t", ";", "|"],
  }).meta.delimiter;
  if (guessed) return guessed;
  const sample = text.split(/\r?\n/).slice(0, 10).join("\n");
  const tabs = (sample.match(/\t/g) || []).length;
  const commas = (sample.match(/,/g) || []).length;
  const semis = (sample.match(/;/g) || []).length;
  if (tabs > commas && tabs > semis) return "\t";
  if (semis > commas) return ";";
  return ",";
}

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

export async function parseFile(file: File): Promise<ParsedFile> {
  const text = stripUtf8Bom(await file.text());
  if (!text.trim()) throw new Error("The file is empty.");
  const delimiter = detectDelimiter(text);

  const result = Papa.parse<string[]>(text, {
    delimiter,
    skipEmptyLines: true,
  });

  const data = result.data.filter((r) => r.length > 0);
  if (data.length === 0) throw new Error("No rows found in the file.");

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

  return { headers, rows, delimiter, hasHeader };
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
    tags: find(TAG_KEYS),
    difficulty: find(DIFF_KEYS),
    priority: find(PRIO_KEYS),
  };
}

export function splitTags(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(/[,;|]+|\s{2,}/)
    .map((t) => t.trim())
    .filter(Boolean);
}
