import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  BookOpenCheck,
  Keyboard,
  ListChecks,
  Play,
  RefreshCw,
  ChevronDown,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFlash } from "@/lib/flashcards/store";
import { deriveQuestionInteraction } from "@/lib/flashcards/practiceMode";
import type { Card as FlashCard, StudyMode } from "@/lib/flashcards/types";

// No module-level fetch. The PracticeHomePage useEffect will handle loading.

function getCardCategoryName(card: FlashCard): string {
  if (card.collection === "exam") return "מבחנים";
  if (card.collection === "interactive") return "אינטראקטיבי";
  if (card.collection === "practice") return "תרגול";
  if (card.collection === "chapter" && card.chapter) return `פרק ${card.chapter}`;
  if (card.chapter) return `פרק ${card.chapter}`;
  return "תרגול ושונות";
}

function getCardSection(card: FlashCard): number | undefined {
  if (card.section) return card.section;
  const value = `${card.cardId ?? ""} ${card.id ?? ""} ${card.source ?? ""}`;
  const match = value.match(/c\d+s(\d+)/i) || value.match(/[?&]s=(\d+)/i);
  return match ? Number(match[1]) : undefined;
}

function interleaveCards(pool: FlashCard[]): string[] {
  const byChapter: Record<string, FlashCard[]> = {};
  for (const c of pool) {
    if (c.chapter === 6 || c.chapter === 7) continue;
    const cat = getCardCategoryName(c);
    if (!byChapter[cat]) byChapter[cat] = [];
    byChapter[cat].push(c);
  }

  const shuffle = <T,>(arr: T[]) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  Object.keys(byChapter).forEach((k) => {
    byChapter[k] = shuffle(byChapter[k]);
  });

  const result: string[] = [];
  const keys = Object.keys(byChapter);

  let keepGoing = true;
  while (keepGoing) {
    keepGoing = false;
    const roundKeys = shuffle(keys);
    for (const k of roundKeys) {
      const bucket = byChapter[k];
      if (bucket && bucket.length > 0) {
        result.push(bucket.pop()!.id);
        keepGoing = true;
      }
    }
  }
  return result;
}

const BASE_URL = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
const DEFAULT_DECK_HREF = `${BASE_URL}/decks/study_mate_kurose_merged_he_clean_with_exams.tsv?v=1.1`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "תרגול Kurose" },
      { name: "description", content: "תרגול שאלות Kurose במצב אמריקאי כשאפשר או הקלדה." },
    ],
    links: [
      // Match the fetch() in store.ts exactly — no crossOrigin so the preload
      // is reused by the same-origin fetch, and same path as the actual load.
      { rel: "preload", as: "fetch", href: DEFAULT_DECK_HREF },
    ],
  }),
  component: PracticeHomePage,
});

function PracticeHomePage() {
  const navigate = useNavigate();
  const deck = useFlash((s) => s.deck);
  const hydrated = useFlash((s) => s.hydrated);
  const loadDefaultDeck = useFlash((s) => s.loadDefaultDeck);
  const startSession = useFlash((s) => s.startSession);
  const language = useFlash((s) => s.language);
  const storeLoadError = useFlash((s) => s.loadError);
  const [mode, setMode] = useState<StudyMode>("mcq_or_typed");
  const [localError, setLocalError] = useState<string | null>(null);
  const [hideSeen, setHideSeen] = useState<boolean>(true);
  const [mobileMode, setMobileMode] = useState<boolean>(false);

  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [selectedSection, setSelectedSection] = useState<number | null>(null);

  const loadError = storeLoadError ?? localError;

  useEffect(() => {
    if (hydrated) return;
    loadDefaultDeck().catch((error) => {
      console.error(error);
      setLocalError("לא הצלחתי לטעון את דק Kurose.");
    });
  }, [hydrated, loadDefaultDeck]);

  // On a fresh deck, seed all chapters. Preserve user selection when the
  // same deck reloads (same id).
  useEffect(() => {
    if (!deck) return;
    const chapters = new Set<string>();
    for (const card of deck.cards) {
      if (card.chapter === 6 || card.chapter === 7) continue;
      const cat = getCardCategoryName(card);
      if (cat) chapters.add(cat);
    }
    // Sort chapters nicely: "פרק X" first, then others
    const sorted = Array.from(chapters).sort((a, b) => {
      const aIsChap = a.startsWith("פרק");
      const bIsChap = b.startsWith("פרק");
      if (aIsChap && bIsChap)
        return parseInt(a.replace(/[^\d]/g, ""), 10) - parseInt(b.replace(/[^\d]/g, ""), 10);
      if (aIsChap) return -1;
      if (bIsChap) return 1;
      return a.localeCompare(b);
    });
    setSelectedChapters(sorted);
    setSelectedSection(null);
  }, [deck?.id]);

  const mcqCount = useMemo(
    () => deck?.cards.filter((card) => deriveQuestionInteraction(card).kind === "mcq").length ?? 0,
    [deck],
  );

  const availableChapters = useMemo(() => {
    if (!deck) return [];
    const chapters = new Set<string>();
    for (const card of deck.cards) {
      if (card.chapter === 6 || card.chapter === 7) continue;
      const cat = getCardCategoryName(card);
      if (cat) chapters.add(cat);
    }
    return Array.from(chapters).sort((a, b) => {
      const aIsChap = a.startsWith("פרק");
      const bIsChap = b.startsWith("פרק");
      if (aIsChap && bIsChap)
        return parseInt(a.replace(/[^\d]/g, ""), 10) - parseInt(b.replace(/[^\d]/g, ""), 10);
      if (aIsChap) return -1;
      if (bIsChap) return 1;
      return a.localeCompare(b);
    });
  }, [deck]);

  const availableSections = useMemo(() => {
    if (!deck || selectedChapters.length !== 1 || !selectedChapters[0].startsWith("פרק")) return [];
    const sections = new Set<number>();
    for (const card of deck.cards) {
      if (card.chapter === 6 || card.chapter === 7) continue;
      const section = getCardSection(card);
      const cat = getCardCategoryName(card);
      if (cat === selectedChapters[0] && section) sections.add(section);
    }
    return Array.from(sections).sort((a, b) => a - b);
  }, [deck, selectedChapters]);

  function toggleChapter(c: string) {
    setSelectedChapters((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
    setSelectedSection(null);
  }

  const chaptersLabel =
    selectedChapters.length === 0
      ? "בחר פרקים"
      : selectedChapters.length === 1
        ? selectedChapters[0]
        : `${selectedChapters.length} נושאים נבחרו`;

  function startPractice() {
    if (!deck) return;

    let pool = deck.cards.filter((c) => c.chapter !== 6 && c.chapter !== 7);
    if (selectedChapters.length === 0) {
      alert("בחר לפחות פרק אחד.");
      return;
    }
    pool = pool.filter((c) => {
      const cat = getCardCategoryName(c);
      return selectedChapters.includes(cat);
    });
    if (selectedSection && selectedChapters.length === 1) {
      pool = pool.filter((c) => getCardSection(c) === selectedSection);
    }
    if (hideSeen) {
      pool = pool.filter((c) => c.timesSeen === 0);
    }
    if (mode === "mcq_only") {
      pool = pool.filter((c) => deriveQuestionInteraction(c).kind === "mcq");
    }

    if (pool.length === 0) {
      alert("לא נמצאו שאלות זמינות עם הסינונים הנוכחיים. אולי כדאי לאפס זיכרון או לבטל את ההסתרה.");
      return;
    }

    startSession({
      cardIds: interleaveCards(pool),
      mode,
      shuffle: false,
      description:
        mode === "mcq_or_typed"
          ? "אמריקאי/התאמה כשאפשר"
          : mode === "mcq_only"
            ? "אמריקאי בלבד"
            : "הקלדה",
    });
    navigate({ to: mobileMode ? "/quiz-mobile" : "/quiz" });
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-4xl flex-col px-4 py-6">
      <section className="grid flex-1 items-center gap-5 lg:grid-cols-[1fr_0.86fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
            <BookOpenCheck className="h-4 w-4 text-primary" />
            דק Kurose קבוע
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            מתחילים לתרגל.
            <br />
            בלי חפיסות, בלי בלגן.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            בחר מצב תשובה אחד וצא לסשן. שאלות בחירה יוצגו כאמריקאיות, שאלות התאמה יוצגו כמיפוי; כל
            השאר יעברו אוטומטית להקלדה.
          </p>
        </div>

        <Card className="p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">מצב תרגול</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {deck ? `${deck.cards.length} שאלות נטענו` : "טוען שאלות..."}
              </p>
            </div>
            <div className="rounded-md bg-primary/10 px-3 py-2 text-center">
              <div dir="ltr" className="text-xl font-semibold tabular-nums text-primary">
                {mcqCount}
              </div>
              <div className="text-[11px] text-muted-foreground">אמריקאיות</div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <Label>שפה / Language</Label>
              <button
                type="button"
                onClick={() => loadDefaultDeck(language, true)}
                className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <RefreshCw className="h-3 w-3" />
                רענן נתונים
              </button>
            </div>
            <div className="flex items-center gap-2 rounded-lg border p-1">
              <button
                type="button"
                onClick={() => loadDefaultDeck("he")}
                className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${language === "he" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted"}`}
              >
                עברית
              </button>
              <button
                type="button"
                onClick={() => loadDefaultDeck("en")}
                className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${language === "en" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted"}`}
              >
                English
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <Label>התקדמות / Progress</Label>
              <button
                type="button"
                onClick={() => {
                  if (confirm("האם לאפס את ההתקדמות (למחוק את הזיכרון של כל השאלות שנענו)?")) {
                    useFlash.getState().resetProgress();
                  }
                }}
                className="flex items-center gap-1 text-[11px] font-medium text-destructive hover:text-destructive/80 transition-colors"
              >
                איפוס זיכרון
              </button>
            </div>
            <Label className="flex items-center gap-3 rounded-md border border-border bg-card p-3 cursor-pointer mt-1">
              <Checkbox
                checked={hideSeen}
                onCheckedChange={(checked) => setHideSeen(checked === true)}
              />
              <span className="text-sm font-medium">הסתר שאלות שעשיתי כבר</span>
            </Label>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>מקורות ונושאים</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    disabled={availableChapters.length === 0}
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="truncate text-start">
                      {availableChapters.length === 0 ? "טוען פרקים..." : chaptersLabel}
                    </span>
                    <ChevronDown className="h-4 w-4 opacity-50" />
                  </button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-56 p-2">
                  <div className="flex items-center justify-between px-2 pb-2">
                    <button
                      type="button"
                      className="text-xs text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        setSelectedChapters([]);
                        setSelectedSection(null);
                      }}
                    >
                      נקה הכל
                    </button>
                    <button
                      type="button"
                      className="text-xs text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        setSelectedChapters(availableChapters);
                        setSelectedSection(null);
                      }}
                    >
                      בחר הכל
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {availableChapters.length === 0 ? (
                      <div className="px-2 py-3 text-center text-xs text-muted-foreground">
                        טוען פרקים...
                      </div>
                    ) : (
                      availableChapters.map((c) => (
                        <Label
                          key={c}
                          className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted"
                        >
                          <Checkbox
                            checked={selectedChapters.includes(c)}
                            onCheckedChange={() => toggleChapter(c)}
                          />
                          <span className="text-sm">{c}</span>
                        </Label>
                      ))
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label>תת-נושא</Label>
              <Select
                value={selectedSection ? String(selectedSection) : "all"}
                onValueChange={(v) => setSelectedSection(v === "all" ? null : Number(v))}
                disabled={selectedChapters.length !== 1 || availableSections.length === 0}
              >
                <SelectTrigger>
                  <SelectValue placeholder="הכל" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">הכל</SelectItem>
                  {availableSections.map((s) => (
                    <SelectItem key={s} value={String(s)}>
                      נושא {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <RadioGroup
            dir="rtl"
            value={mode}
            onValueChange={(value) => setMode(value as StudyMode)}
            className="mt-5 grid gap-3"
          >
            <PracticeModeOption
              value="mcq_or_typed"
              title="אמריקאי/התאמה כשאפשר"
              description="שאלות בחירה יוצגו לבחירה, שאלות התאמה יוצגו כמיפוי. אחרת תקבל הקלדה."
              icon={<ListChecks className="h-5 w-5" />}
            />
            <PracticeModeOption
              value="mcq_only"
              title="אמריקאי בלבד"
              description="רק שאלות בחירה אמריקאיות יוצגו. שאלות אחרות ידולגו."
              icon={<ListChecks className="h-5 w-5" />}
            />
            <PracticeModeOption
              value="typed"
              title="הקלדה בלבד"
              description="כל השאלות יוצגו כשאלה פתוחה עם בדיקה עצמית."
              icon={<Keyboard className="h-5 w-5" />}
            />
          </RadioGroup>

          {loadError && (
            <div className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
              {loadError}
            </div>
          )}

          <Label className="mt-5 flex cursor-pointer items-center gap-3 rounded-md border border-border bg-card p-3">
            <Checkbox
              checked={mobileMode}
              onCheckedChange={(checked) => setMobileMode(checked === true)}
            />
            <span className="flex items-center gap-2 text-sm font-medium">
              <Smartphone className="h-4 w-4 text-primary" />
              ממשק מובייל (מסך אחד, ללא פאנלים)
            </span>
          </Label>

          <Button
            size="lg"
            className="mt-3 h-14 w-full text-base"
            disabled={!deck}
            onClick={startPractice}
          >
            <Play className="h-5 w-5 -scale-x-100" />
            התחל תרגול
          </Button>
        </Card>
      </section>
    </main>
  );
}

function PracticeModeOption({
  value,
  title,
  description,
  icon,
}: {
  value: StudyMode;
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <Label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 transition hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
      <RadioGroupItem value={value} className="mt-1" />
      <span className="mt-0.5 text-primary">{icon}</span>
      <span>
        <span className="block font-medium">{title}</span>
        <span className="mt-1 block text-sm leading-6 text-muted-foreground">{description}</span>
      </span>
    </Label>
  );
}
