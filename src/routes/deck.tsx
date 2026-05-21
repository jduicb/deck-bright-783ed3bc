import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFlash } from "@/lib/flashcards/store";
import { Shuffle, Play, AlertCircle } from "lucide-react";
import type { StudyMode } from "@/lib/flashcards/types";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/deck")({
  head: () => ({
    meta: [
      { title: "ריקול — חפיסה" },
      { name: "description", content: "בדקו את החפיסה והתחילו מפגש לימוד." },
    ],
  }),
  component: DeckPage,
});

function DeckPage() {
  const navigate = useNavigate();
  const { t } = useT();
  const deck = useFlash((s) => s.deck);
  const loadDefaultDeck = useFlash((s) => s.loadDefaultDeck);
  const hydrated = useFlash((s) => s.hydrated);
  const startSession = useFlash((s) => s.startSession);

  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [mode, setMode] = useState<StudyMode>("flashcard");
  const [shuffle, setShuffle] = useState(true);
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated) loadDefaultDeck().catch(console.error);
  }, [hydrated, loadDefaultDeck]);

  const tagCounts = useMemo(() => {
    const m: Record<string, number> = {};
    deck?.cards.forEach((c) => c.tags.forEach((tag) => (m[tag] = (m[tag] || 0) + 1)));
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  }, [deck]);

  const priorities = useMemo(() => {
    const s = new Set<string>();
    deck?.cards.forEach((c) => c.priority && s.add(c.priority));
    return Array.from(s);
  }, [deck]);

  const mistakeCount = useMemo(
    () => deck?.cards.filter((c) => c.isMistake).length ?? 0,
    [deck],
  );

  if (hydrated && !deck) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-semibold">{t("noDeck")}</h1>
        <p className="mt-2 text-muted-foreground">{t("noDeckSub")}</p>
        <Button className="mt-6" onClick={() => navigate({ to: "/" })}>
          {t("uploadFile")}
        </Button>
      </main>
    );
  }
  if (!deck) return null;

  function filteredIds(opts: { onlyMistakes?: boolean } = {}) {
    return deck!.cards
      .filter((c) => {
        if (opts.onlyMistakes && !c.isMistake) return false;
        if (selectedTags.size > 0 && !c.tags.some((tag) => selectedTags.has(tag))) return false;
        if (priorityFilter && c.priority !== priorityFilter) return false;
        return true;
      })
      .map((c) => c.id);
  }

  function start(opts: { onlyMistakes?: boolean; description: string }) {
    const ids = filteredIds({ onlyMistakes: opts.onlyMistakes });
    if (ids.length === 0) return;
    startSession({ cardIds: ids, mode, shuffle, description: opts.description });
    navigate({ to: "/quiz" });
  }

  function toggleTag(tag: string) {
    const next = new Set(selectedTags);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    setSelectedTags(next);
  }

  const totalFiltered = filteredIds().length;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6">
        <h1 dir="auto" className="text-3xl font-semibold tracking-tight">
          {deck.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {deck.cards.length} {t("cards")} · {tagCounts.length} {t("tags")} · {mistakeCount}{" "}
          {t("misses")}
        </p>
      </div>

      {tagCounts.length > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">{t("tags")}</h2>
            {selectedTags.size > 0 && (
              <button
                className="text-xs text-muted-foreground hover:text-foreground"
                onClick={() => setSelectedTags(new Set())}
              >
                {t("clear")}
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {tagCounts.map(([tag, n]) => {
              const active = selectedTags.has(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={
                    "rounded-full border px-3 py-1 text-xs transition " +
                    (active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:border-primary/40")
                  }
                >
                  <span dir="auto">{tag}</span>{" "}
                  <span className="opacity-70">· {n}</span>
                </button>
              );
            })}
          </div>
        </Card>
      )}

      {priorities.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">{t("priority")}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => setPriorityFilter(null)}
              className={
                "rounded-full border px-3 py-1 text-xs " +
                (priorityFilter === null
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border")
              }
            >
              {t("any")}
            </button>
            {priorities.map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={
                  "rounded-full border px-3 py-1 text-xs " +
                  (priorityFilter === p
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border")
                }
              >
                <span dir="auto">{p}</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      <Card className="mt-4 p-5">
        <h2 className="text-sm font-semibold">{t("studyMode")}</h2>
        <RadioGroup
          value={mode}
          onValueChange={(v) => setMode(v as StudyMode)}
          className="mt-3 grid gap-2 sm:grid-cols-2"
        >
          <Label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
            <RadioGroupItem value="flashcard" className="mt-1" />
            <div>
              <div className="font-medium">{t("modeFlashcard")}</div>
              <div className="text-xs text-muted-foreground">{t("modeFlashcardSub")}</div>
            </div>
          </Label>
          <Label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
            <RadioGroupItem value="written" className="mt-1" />
            <div>
              <div className="font-medium">{t("modeWritten")}</div>
              <div className="text-xs text-muted-foreground">{t("modeWrittenSub")}</div>
            </div>
          </Label>
        </RadioGroup>

        <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={shuffle}
            onChange={(e) => setShuffle(e.target.checked)}
            className="h-4 w-4 rounded border-border"
          />
          <Shuffle className="h-4 w-4" /> {t("shuffle")}
        </label>
      </Card>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button
          size="lg"
          className="h-14 text-base"
          disabled={totalFiltered === 0}
          onClick={() =>
            start({
              description:
                selectedTags.size > 0
                  ? `${t("tags")}: ${Array.from(selectedTags).join(", ")}`
                  : t("allCards"),
            })
          }
        >
          <Play className="h-4 w-4" />
          {t("studyN")} {totalFiltered} {totalFiltered === 1 ? t("card") : t("cards")}
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-14 text-base"
          disabled={mistakeCount === 0}
          onClick={() => start({ onlyMistakes: true, description: t("mistakes") })}
        >
          {t("studyMistakes")} ({mistakeCount})
        </Button>
      </div>

      <div className="mt-6 text-center">
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
          {t("uploadDifferent")}
        </Link>
      </div>
    </main>
  );
}
