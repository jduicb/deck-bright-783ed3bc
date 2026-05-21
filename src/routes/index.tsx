import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, FileText, AlertCircle } from "lucide-react";
import {
  parseFile,
  parseImportedText,
  autoMap,
  splitTags,
  cleanText,
  type ParsedFile,
} from "@/lib/flashcards/parse";
import { useFlash } from "@/lib/flashcards/store";
import { useT } from "@/lib/i18n";
import type { Card, ColumnMapping } from "@/lib/flashcards/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "העלאת קובץ — ריקול" },
      { name: "description", content: "העלו קובץ CSV או TSV כדי ליצור חפיסת כרטיסיות." },
    ],
  }),
  component: UploadPage,
});

const NONE = "__none__";
const DEFAULT_DECK_URL = "/decks/kurose_full_with_images.tsv";
const DEFAULT_DECK_LOADED_KEY = "defaultDeckLoaded";
const DEFAULT_DECK_NAME = "חפיסת קורוס המלאה";
const DEFAULT_DECK_MAPPING: Partial<ColumnMapping> = {
  front: "Front",
  back: "Back",
  image: "Images",
  tags: "Tags",
  difficulty: "Difficulty",
  priority: "Priority",
};
const PREVIEW_CELL_CLASS =
  "max-w-sm px-3 py-2 align-top whitespace-pre-wrap break-words text-muted-foreground";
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
  const value = raw.trim();
  if (!value) return undefined;
  if (value.startsWith("/")) return value;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

function splitImageUrls(raw: string): string[] {
  return raw
    .split(";")
    .map((x) => normalizeImageUrl(x))
    .filter((x): x is string => Boolean(x));
}

function cardsFromParsedFile(parsed: ParsedFile, mapping: Partial<ColumnMapping>): ImportedCard[] {
  if (!mapping.front || !mapping.back) return [];

  return parsed.rows
    .map((r) => {
      const front = cleanText(r[mapping.front!] ?? "");
      const back = cleanText(r[mapping.back!] ?? "");
      const images = mapping.image ? splitImageUrls(r[mapping.image] ?? "") : [];
      const image = images[0];
      const imageUrl = image;
      const tags = mapping.tags ? splitTags(r[mapping.tags] ?? "") : [];
      const difficulty = mapping.difficulty
        ? cleanText(r[mapping.difficulty] ?? "") || undefined
        : undefined;
      const priority = mapping.priority
        ? cleanText(r[mapping.priority] ?? "") || undefined
        : undefined;
      return {
        front,
        back,
        image,
        imageUrl,
        images: images.length ? images : undefined,
        tags,
        difficulty,
        priority,
      };
    })
    .filter((c): c is ImportedCard => Boolean(c.front && c.back));
}

function UploadPage() {
  const navigate = useNavigate();
  const { t } = useT();
  const setDeck = useFlash((s) => s.setDeck);
  const hydrate = useFlash((s) => s.hydrate);
  const hydrated = useFlash((s) => s.hydrated);
  const existingDeck = useFlash((s) => s.deck);

  const [file, setFile] = useState<File | null>(null);
  const [parsed, setParsed] = useState<ParsedFile | null>(null);
  const [mapping, setMapping] = useState<Partial<ColumnMapping>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  useEffect(() => {
    if (!hydrated || existingDeck) return;

    async function loadDefaultDeck() {
      if (localStorage.getItem(DEFAULT_DECK_LOADED_KEY)) return;

      try {
        const res = await fetch(DEFAULT_DECK_URL);
        if (!res.ok) throw new Error(`לא ניתן לטעון את חפיסת ברירת המחדל: ${res.status}`);

        const text = await res.text();
        const parsedDefaultDeck = parseImportedText(text, {
          delimiter: "\t",
          defaultName: DEFAULT_DECK_NAME,
        });
        const cards = cardsFromParsedFile(parsedDefaultDeck, DEFAULT_DECK_MAPPING);

        if (cards.length === 0) throw new Error("לא נמצאו כרטיסים בחפיסת ברירת המחדל.");

        setDeck(cards, DEFAULT_DECK_NAME);
        localStorage.setItem(DEFAULT_DECK_LOADED_KEY, "true");
      } catch (e) {
        console.error(e);
      }
    }

    loadDefaultDeck();
  }, [existingDeck, hydrated, setDeck]);

  async function handleFile(f: File) {
    setError(null);
    setFile(f);
    try {
      const p = await parseFile(f);
      if (p.headers.length < 2) {
        setError(t("errOneCol"));
        setParsed(null);
        return;
      }
      setParsed(p);
      setMapping(autoMap(p.headers));
    } catch (e) {
      setError(e instanceof Error ? e.message : t("errReadFile"));
      setParsed(null);
    }
  }

  function createDeck() {
    if (!parsed || !mapping.front || !mapping.back) {
      setError(t("errChooseCols"));
      return;
    }
    if (mapping.front === mapping.back) {
      setError(t("errSameCol"));
      return;
    }
    const cards = cardsFromParsedFile(parsed, mapping);

    if (cards.length === 0) {
      setError(t("errNoRows"));
      return;
    }
    setDeck(cards, file?.name ?? t("deck"));
    navigate({ to: "/deck" });
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t("uploadTitle")}</h1>
        <p className="mt-3 text-muted-foreground">{t("uploadSubtitle")}</p>
      </div>

      {existingDeck && !parsed && (
        <Card className="mb-6 border-primary/30 bg-primary/5 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm">
              <div className="font-medium">{t("savedDeck")}</div>
              <div className="text-muted-foreground">
                {existingDeck.name} · {existingDeck.cards.length} {t("cards")}
              </div>
            </div>
            <Button onClick={() => navigate({ to: "/deck" })}>{t("continue")}</Button>
          </div>
        </Card>
      )}

      <Card className="p-6">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/40 px-6 py-12 text-center transition hover:border-primary/50 hover:bg-muted">
          <Upload className="h-8 w-8 text-muted-foreground" />
          <div className="max-w-full break-all text-base font-medium">
            {file ? file.name : t("chooseFile")}
          </div>
          <div className="text-xs text-muted-foreground">{t("fileHint")}</div>
          <input
            type="file"
            accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </label>

        <div className="mt-5 rounded-lg bg-muted/40 p-4 text-sm">
          <div className="mb-2 flex items-center gap-2 font-medium">
            <FileText className="h-4 w-4" /> {t("exampleFormat")}
          </div>
          <pre
            dir="ltr"
            className="overflow-x-auto text-start text-xs leading-relaxed text-muted-foreground"
          >
            {`שאלה,תשובה,תגיות,תמונה
מה DNS עושה?,מתרגם שם דומיין לכתובת IP,"DNS,רשתות",https://example.com/dns.png
מה זה TCP?,פרוטוקול תעבורה אמין ומבוסס חיבור,TCP,https://example.com/tcp.png`}
          </pre>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </Card>

      {parsed && (
        <Card className="mt-6 p-6">
          <h2 className="text-lg font-semibold">{t("preview")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {parsed.rows.length} {t("rowsDetected")}{" "}
            <code className="rounded bg-muted px-1">
              {parsed.delimiter === "\t" ? t("tab") : parsed.delimiter}
            </code>
          </p>

          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  {parsed.headers.map((h) => (
                    <th key={h} className="px-3 py-2 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parsed.rows.slice(0, 5).map((r, i) => (
                  <tr key={i} className="border-t border-border">
                    {parsed.headers.map((h) => (
                      <td key={h} dir="auto" className={PREVIEW_CELL_CLASS} title={r[h]}>
                        {r[h]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 text-sm font-semibold">{t("columnMapping")}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <MapSelect
              label={t("question")}
              value={mapping.front}
              onChange={(v) => setMapping({ ...mapping, front: v })}
              options={parsed.headers}
              placeholder={t("selectColumn")}
            />
            <MapSelect
              label={t("answer")}
              value={mapping.back}
              onChange={(v) => setMapping({ ...mapping, back: v })}
              options={parsed.headers}
              placeholder={t("selectColumn")}
            />
            <MapSelect
              label={t("image")}
              value={mapping.image}
              onChange={(v) => setMapping({ ...mapping, image: v })}
              options={parsed.headers}
              optional
              noneLabel={t("none")}
              placeholder={t("selectColumn")}
            />
            <MapSelect
              label={t("tags")}
              value={mapping.tags}
              onChange={(v) => setMapping({ ...mapping, tags: v })}
              options={parsed.headers}
              optional
              noneLabel={t("none")}
              placeholder={t("selectColumn")}
            />
            <MapSelect
              label={t("priority")}
              value={mapping.priority}
              onChange={(v) => setMapping({ ...mapping, priority: v })}
              options={parsed.headers}
              optional
              noneLabel={t("none")}
              placeholder={t("selectColumn")}
            />
            <MapSelect
              label={t("difficulty")}
              value={mapping.difficulty}
              onChange={(v) => setMapping({ ...mapping, difficulty: v })}
              options={parsed.headers}
              optional
              noneLabel={t("none")}
              placeholder={t("selectColumn")}
            />
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <Button
              variant="ghost"
              onClick={() => {
                setParsed(null);
                setFile(null);
              }}
            >
              {t("cancel")}
            </Button>
            <Button onClick={createDeck}>{t("createDeck")}</Button>
          </div>
        </Card>
      )}
    </main>
  );
}

function MapSelect({
  label,
  value,
  onChange,
  options,
  optional,
  noneLabel = "— ללא —",
  placeholder = "בחרו עמודה",
}: {
  label: string;
  value?: string;
  onChange: (v: string | undefined) => void;
  options: string[];
  optional?: boolean;
  noneLabel?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Select
        value={value ?? (optional ? NONE : undefined)}
        onValueChange={(v) => onChange(v === NONE ? undefined : v)}
      >
        <SelectTrigger className="mt-1">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {optional && <SelectItem value={NONE}>{noneLabel}</SelectItem>}
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
