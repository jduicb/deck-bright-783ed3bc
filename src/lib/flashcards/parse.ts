import Papa from "papaparse";
import type { ColumnMapping } from "./types";

export type ParsedFile = {
  headers: string[];
  rows: Record<string, string>[];
  delimiter: string;
  hasHeader: boolean;
};

const FRONT_KEYS = ["front", "question", "q", "prompt", "term"];
const BACK_KEYS = ["back", "answer", "a", "response", "definition"];
const TAG_KEYS = ["tags", "tag", "category", "categories"];
const DIFF_KEYS = ["difficulty", "level"];
const PRIO_KEYS = ["priority", "importance"];

function detectDelimiter(text: string): string {
  const sample = text.split("\n").slice(0, 10).join("\n");
  const tabs = (sample.match(/\t/g) || []).length;
  const commas = (sample.match(/,/g) || []).length;
  const semis = (sample.match(/;/g) || []).length;
  if (tabs > commas && tabs > semis) return "\t";
  if (semis > commas) return ";";
  return ",";
}

function looksLikeHeader(row: string[]): boolean {
  const joined = row.join(" ").toLowerCase();
  return [...FRONT_KEYS, ...BACK_KEYS, ...TAG_KEYS].some((k) =>
    row.some((c) => c.trim().toLowerCase() === k),
  ) || /question|answer|front|back/i.test(joined);
}

export async function parseFile(file: File): Promise<ParsedFile> {
  const text = await file.text();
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
  const lower = headers.map((h) => h.trim().toLowerCase());
  const find = (keys: string[]) => {
    for (const k of keys) {
      const i = lower.indexOf(k);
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
