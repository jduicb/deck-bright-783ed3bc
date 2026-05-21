import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFlash } from "@/lib/flashcards/store";
import { Shuffle, Play, AlertCircle } from "lucide-react";
import type { StudyMode } from "@/lib/flashcards/types";

export const Route = createFileRoute("/deck")({
  head: () => ({
    meta: [
      { title: "Your deck — Recall" },
      { name: "description", content: "Review your deck and start a study session." },
    ],
  }),
  component: DeckPage,
});

function DeckPage() {
  const navigate = useNavigate();
  const deck = useFlash((s) => s.deck);
  const hydrate = useFlash((s) => s.hydrate);
  const hydrated = useFlash((s) => s.hydrated);
  const startSession = useFlash((s) => s.startSession);

  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [mode, setMode] = useState<StudyMode>("flashcard");
  const [shuffle, setShuffle] = useState(true);
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  const tagCounts = useMemo(() => {
    const m: Record<string, number> = {};
    deck?.cards.forEach((c) => c.tags.forEach((t) => (m[t] = (m[t] || 0) + 1)));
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
        <h1 className="mt-4 text-2xl font-semibold">No deck yet</h1>
        <p className="mt-2 text-muted-foreground">Upload a CSV or TSV to get started.</p>
        <Button className="mt-6" onClick={() => navigate({ to: "/" })}>
          Upload a file
        </Button>
      </main>
    );
  }
  if (!deck) return null;

  function filteredIds(opts: { onlyMistakes?: boolean } = {}) {
    return deck!.cards
      .filter((c) => {
        if (opts.onlyMistakes && !c.isMistake) return false;
        if (selectedTags.size > 0 && !c.tags.some((t) => selectedTags.has(t))) return false;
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

  function toggleTag(t: string) {
    const next = new Set(selectedTags);
    if (next.has(t)) next.delete(t);
    else next.add(t);
    setSelectedTags(next);
  }

  const totalFiltered = filteredIds().length;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight">{deck.name}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {deck.cards.length} cards · {tagCounts.length} tags · {mistakeCount} marked as mistake
        </p>
      </div>

      {tagCounts.length > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Tags</h2>
            {selectedTags.size > 0 && (
              <button
                className="text-xs text-muted-foreground hover:text-foreground"
                onClick={() => setSelectedTags(new Set())}
              >
                Clear
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {tagCounts.map(([t, n]) => {
              const active = selectedTags.has(t);
              return (
                <button
                  key={t}
                  onClick={() => toggleTag(t)}
                  className={
                    "rounded-full border px-3 py-1 text-xs transition " +
                    (active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:border-primary/40")
                  }
                >
                  {t} <span className="opacity-70">· {n}</span>
                </button>
              );
            })}
          </div>
        </Card>
      )}

      {priorities.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">Priority</h2>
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
              Any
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
                {p}
              </button>
            ))}
          </div>
        </Card>
      )}

      <Card className="mt-4 p-5">
        <h2 className="text-sm font-semibold">Study mode</h2>
        <RadioGroup
          value={mode}
          onValueChange={(v) => setMode(v as StudyMode)}
          className="mt-3 grid gap-2 sm:grid-cols-2"
        >
          <Label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
            <RadioGroupItem value="flashcard" className="mt-1" />
            <div>
              <div className="font-medium">Flashcard</div>
              <div className="text-xs text-muted-foreground">Think it, reveal, rate.</div>
            </div>
          </Label>
          <Label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
            <RadioGroupItem value="written" className="mt-1" />
            <div>
              <div className="font-medium">Written</div>
              <div className="text-xs text-muted-foreground">Type, reveal, self-grade.</div>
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
          <Shuffle className="h-4 w-4" /> Shuffle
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
                  ? `Tags: ${Array.from(selectedTags).join(", ")}`
                  : "All cards",
            })
          }
        >
          <Play className="h-4 w-4" />
          Study {totalFiltered} card{totalFiltered === 1 ? "" : "s"}
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-14 text-base"
          disabled={mistakeCount === 0}
          onClick={() => start({ onlyMistakes: true, description: "Mistakes" })}
        >
          Study mistakes ({mistakeCount})
        </Button>
      </div>

      <div className="mt-6 text-center">
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
          Upload a different file
        </Link>
      </div>
    </main>
  );
}
