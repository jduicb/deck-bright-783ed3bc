import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BidiText } from "@/components/flashcards/BidiText";
import { useFlash } from "@/lib/flashcards/store";
import { loadLastSession } from "@/lib/flashcards/storage";
import type { SessionResult } from "@/lib/flashcards/types";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "ריקול — תוצאות" },
      { name: "description", content: "סיכום מפגש הלימוד שלכם." },
    ],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  const navigate = useNavigate();
  const { t } = useT();
  const deck = useFlash((s) => s.deck);
  const startSession = useFlash((s) => s.startSession);
  const loadDefaultDeck = useFlash((s) => s.loadDefaultDeck);
  const hydrated = useFlash((s) => s.hydrated);
  const [result, setResult] = useState<SessionResult | null>(null);

  useEffect(() => {
    if (!hydrated) loadDefaultDeck().catch(console.error);
    setResult(loadLastSession());
  }, [hydrated, loadDefaultDeck]);

  if (!result || !deck) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-muted-foreground">{t("noRecent")}</p>
        <Button className="mt-4" asChild>
          <Link to="/">{t("newSession")}</Link>
        </Button>
      </main>
    );
  }

  const total = result.total || 1;
  const success = ((result.good + result.easy) / total) * 100;
  const missedCards = result.missedCardIds
    .map((id) => deck.cards.find((c) => c.id === id))
    .filter(Boolean);

  function practiceMistakes() {
    if (result!.missedCardIds.length === 0) return;
    startSession({
      cardIds: result!.missedCardIds,
      mode: "mcq_or_typed",
      shuffle: true,
      description: t("mistakes"),
    });
    navigate({ to: "/quiz" });
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{t("sessionComplete")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {result.total} {result.total === 1 ? t("card") : t("cards")} {t("studied")}
      </p>

      <Card className="mt-6 p-6">
        <div className="text-center">
          <div dir="ltr" className="text-5xl font-semibold tabular-nums">
            {Math.round(success)}%
          </div>
          <div className="mt-1 text-sm text-muted-foreground">{t("successRate")}</div>
        </div>
        <div className="mt-6 grid grid-cols-4 gap-2 text-center text-sm">
          <Stat
            label={t("again")}
            value={result.again}
            color="bg-rate-again text-rate-again-foreground"
          />
          <Stat
            label={t("hard")}
            value={result.hard}
            color="bg-rate-hard text-rate-hard-foreground"
          />
          <Stat
            label={t("good")}
            value={result.good}
            color="bg-rate-good text-rate-good-foreground"
          />
          <Stat
            label={t("easy")}
            value={result.easy}
            color="bg-rate-easy text-rate-easy-foreground"
          />
        </div>
      </Card>

      {result.weakestTags.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">{t("weakestTags")}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {result.weakestTags.map((tg) => (
              <span key={tg.tag} className="rounded-full border border-border px-3 py-1 text-xs">
                <span dir="auto">{tg.tag}</span>{" "}
                <span className="text-muted-foreground">
                  · {tg.misses} {tg.misses === 1 ? t("miss") : t("misses")}
                </span>
              </span>
            ))}
          </div>
        </Card>
      )}

      {missedCards.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">
            {t("missedCards")} ({missedCards.length})
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {missedCards.map(
              (c) =>
                c && (
                  <li key={c.id} className="py-3">
                    <BidiText text={c.front} className="bidi-text font-medium" />
                    {c.images?.[0] && (
                      <img
                        src={c.images[0]}
                        alt={c.front}
                        className="mt-2 max-h-24 rounded border object-contain"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                    <BidiText
                      text={c.back}
                      className="bidi-text mt-1 text-sm text-muted-foreground"
                    />
                  </li>
                ),
            )}
          </ul>
        </Card>
      )}

      <div className="mt-6 grid gap-2 sm:grid-cols-3">
        <Button onClick={practiceMistakes} disabled={missedCards.length === 0}>
          {t("practiceMistakes")}
        </Button>
        <Button variant="outline" asChild>
          <Link to="/">{t("newSession")}</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link to="/">{t("backToDeck")}</Link>
        </Button>
      </div>
    </main>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className={`rounded-lg ${color} p-3`}>
      <div dir="ltr" className="text-2xl font-semibold tabular-nums">
        {value}
      </div>
      <div className="text-xs opacity-80">{label}</div>
    </div>
  );
}
