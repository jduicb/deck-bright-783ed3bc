import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ImageIcon,
  SkipForward,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { BidiText, bidiDirection } from "@/components/flashcards/BidiText";
import { useFlash } from "@/lib/flashcards/store";
import { deriveQuestionInteraction } from "@/lib/flashcards/practiceMode";
import type { Card, Rating } from "@/lib/flashcards/types";
import { QuestionComments } from "@/components/QuestionComments";

export const Route = createFileRoute("/quiz-mobile")({
  head: () => ({
    meta: [
      { title: "תרגול Kurose — מובייל" },
      { name: "description", content: "תרגול שאלות Kurose — ממשק מותאם מובייל." },
    ],
  }),
  component: MobileQuizPage,
});

function MobileQuizPage() {
  const navigate = useNavigate();
  const deck = useFlash((s) => s.deck);
  const session = useFlash((s) => s.session);
  const loadDefaultDeck = useFlash((s) => s.loadDefaultDeck);
  const hydrated = useFlash((s) => s.hydrated);
  const loadError = useFlash((s) => s.loadError);
  const rate = useFlash((s) => s.rate);
  const skip = useFlash((s) => s.skip);
  const endSession = useFlash((s) => s.endSession);

  const [revealed, setRevealed] = useState(false);
  const [written, setWritten] = useState("");
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [imageExpanded, setImageExpanded] = useState(false);

  useEffect(() => {
    if (!hydrated && !loadError) loadDefaultDeck().catch(console.error);
  }, [hydrated, loadDefaultDeck, loadError]);

  useEffect(() => {
    if (hydrated && !loadError && !session) navigate({ to: "/" });
  }, [hydrated, loadError, session, navigate]);

  const card = useMemo(() => {
    if (!session || !deck || !session.currentId) return null;
    return deck.cards.find((c) => c.id === session.currentId) ?? null;
  }, [session, deck]);

  useEffect(() => {
    setRevealed(false);
    setWritten("");
    setSelectedOptionIds([]);
    setImageExpanded(false);
  }, [session?.currentId]);

  const totalUnique = useMemo(() => {
    if (!session) return 0;
    const remaining = new Set(session.queue);
    session.studiedIds.forEach((id) => remaining.add(id));
    return remaining.size;
  }, [session]);

  const interaction = useMemo(() => {
    if (!session || !card) return { kind: "typed" as const };
    if (session.mode === "typed") return { kind: "typed" as const };

    const derived = deriveQuestionInteraction(card);
    if (session.mode === "mcq_only" && derived.kind !== "mcq") {
      return { kind: "typed" as const };
    }
    return derived;
  }, [session, card]);

  if (loadError) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-lg flex-col items-center justify-center px-4 text-center">
        <h2 className="text-lg font-semibold">הטעינה נכשלה</h2>
        <p className="mt-2 text-sm text-muted-foreground">{loadError}</p>
        <Button
          className="mt-5"
          onClick={() => loadDefaultDeck(undefined, true).catch(console.error)}
        >
          נסה שוב
        </Button>
      </main>
    );
  }
  if (!hydrated) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-lg flex-col items-center justify-center px-4 text-center">
        <h2 className="text-lg font-semibold">טוען שאלות…</h2>
        <p className="mt-2 text-sm text-muted-foreground">רגע, מכינים את החפיסה.</p>
      </main>
    );
  }
  if (!session || !card) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-lg flex-col items-center justify-center px-4 text-center">
        <h2 className="text-lg font-semibold">אין תרגול פעיל</h2>
        <p className="mt-2 text-sm text-muted-foreground">חוזרים לעמוד הבית להתחלת סשן.</p>
        <Button className="mt-5" onClick={() => navigate({ to: "/" })}>
          חזרה לעמוד הבית
        </Button>
      </main>
    );
  }

  const position = session.studiedIds.size + 1;
  const progress = totalUnique > 0 ? (session.studiedIds.size / totalUnique) * 100 : 0;

  const isMultiSelect =
    interaction.kind === "mcq" && interaction.options.filter((o) => o.correct).length > 1;

  const images = (
    card.images?.length
      ? card.images
      : (card.image ?? card.imageUrl)
        ? [card.image ?? card.imageUrl]
        : []
  ).filter((src): src is string => Boolean(src));

  const isCorrect =
    interaction.kind === "mcq" &&
    interaction.options.filter((o) => o.correct && !selectedOptionIds.includes(o.id)).length ===
      0 &&
    selectedOptionIds.every((id) => interaction.options.find((o) => o.id === id)?.correct);

  function handleRate(rating: Rating) {
    const result = rate(rating);
    if (result) navigate({ to: "/results" });
  }

  function handleEnd() {
    const result = endSession();
    if (result) navigate({ to: "/results" });
    else navigate({ to: "/" });
  }

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-background">
      {/* Top bar */}
      <div className="sticky top-14 z-10 border-b border-border bg-background/90 px-4 py-2 backdrop-blur">
        <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span dir="ltr" className="tabular-nums font-medium">
            {Math.min(position, totalUnique)} / {totalUnique}
          </span>
          <button onClick={handleEnd} className="hover:text-foreground">
            סיים תרגול
          </button>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 pt-4">
        {/* Question type badge */}
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
          {interaction.kind === "mcq"
            ? "שאלה אמריקאית"
            : interaction.kind === "matching"
              ? "שאלת התאמה"
              : "הקלדה"}
          {card.difficulty && (
            <>
              <span className="opacity-40">·</span>
              <span>{card.difficulty}</span>
            </>
          )}
        </div>

        {/* Question text */}
        <BidiText
          text={card.front}
          className={`bidi-text ${
            card.front.length > 150
              ? "text-base font-normal leading-7"
              : "text-xl font-semibold leading-8"
          }`}
        />

        {/* Answer input / options */}
        {interaction.kind === "mcq" && (
          <div className="mt-5 grid gap-2.5">
            {interaction.options.map((option) => {
              const selected = selectedOptionIds.includes(option.id);
              const showResult = revealed;
              const resultClass =
                showResult && option.correct
                  ? "border-green-500 bg-green-50 text-green-900"
                  : showResult && selected
                    ? "border-red-500 bg-red-50 text-red-900"
                    : selected
                      ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                      : "border-border bg-card hover:border-primary/40 active:bg-muted/60";

              return (
                <button
                  key={option.id}
                  type="button"
                  dir={bidiDirection(option.text)}
                  className={`bidi-control flex min-h-[3rem] w-full items-center gap-3 rounded-xl border p-4 text-right transition active:scale-[0.99] ${resultClass}`}
                  disabled={showResult}
                  onClick={() => {
                    if (isMultiSelect) {
                      setSelectedOptionIds((prev) =>
                        prev.includes(option.id)
                          ? prev.filter((x) => x !== option.id)
                          : [...prev, option.id],
                      );
                    } else {
                      setSelectedOptionIds([option.id]);
                      setRevealed(true);
                    }
                  }}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                    {showResult && option.correct ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : showResult && selected ? (
                      <XCircle className="h-5 w-5" />
                    ) : (
                      <span className="h-2.5 w-2.5 rounded-full bg-current opacity-30" />
                    )}
                  </span>
                  <BidiText
                    as="span"
                    text={option.text}
                    className="bidi-control flex-1 leading-6"
                  />
                </button>
              );
            })}
          </div>
        )}

        {interaction.kind === "matching" && (
          <MobileMatchingInput
            interaction={interaction}
            revealed={revealed}
            onAnswerChange={(val) => setWritten(val)}
          />
        )}

        {interaction.kind === "typed" && !revealed && (
          <Textarea
            value={written}
            onChange={(e) => setWritten(e.target.value)}
            placeholder="כתוב את התשובה..."
            dir={bidiDirection(written || card.front)}
            className="bidi-control mt-5 min-h-36 resize-none text-base"
            autoFocus
          />
        )}

        {/* Revealed answer */}
        {revealed && (
          <div className="mt-5 rounded-xl border border-border bg-card p-4">
            {interaction.kind === "mcq" && selectedOptionIds.length > 0 && (
              <div
                className={`mb-3 rounded-lg p-2.5 text-sm font-medium ${
                  isCorrect ? "bg-green-50 text-green-900" : "bg-red-50 text-red-900"
                }`}
              >
                {isCorrect ? "✓ נכון!" : "✗ לא נכון"}
              </div>
            )}
            {interaction.kind === "typed" && written.trim() && (
              <div className="mb-3 rounded-lg bg-muted/50 p-3 text-sm">
                <div className="mb-1 text-xs text-muted-foreground">התשובה שלך</div>
                <BidiText text={written} className="bidi-text" />
              </div>
            )}
            <div className="text-xs font-medium text-muted-foreground">תשובה נכונה</div>
            <BidiText
              text={card.back}
              className={`bidi-text mt-1.5 ${
                card.back.length > 150 ? "text-sm leading-6" : "text-base leading-7"
              }`}
            />
            <QuestionComments cardId={card.id} />
          </div>
        )}

        {/* Inline image toggle */}
        {images.length > 0 && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setImageExpanded((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <span className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-primary" />
                {images.length === 1 ? "תמונה" : `${images.length} תמונות`}
              </span>
              {imageExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {imageExpanded && (
              <div className="mt-2 grid gap-3 rounded-xl border border-border bg-card p-3">
                {images.map((src, idx) => (
                  <MobileCardImage key={`${src}-${idx}`} src={src} alt={card.front} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tags */}
        {card.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {card.tags.slice(0, 8).map((tag) => (
              <span
                key={tag}
                dir="auto"
                className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Sticky bottom action bar */}
      <div className="sticky bottom-0 border-t border-border bg-card/95 px-4 py-3 backdrop-blur">
        {!revealed ? (
          <div className="flex items-center gap-2">
            {interaction.kind !== "mcq" || isMultiSelect ? (
              <Button
                className="h-14 flex-1 text-base"
                onClick={() => setRevealed(true)}
                disabled={isMultiSelect && selectedOptionIds.length === 0}
              >
                בדוק / הצג תשובה
              </Button>
            ) : (
              <div className="flex-1 px-1 text-sm text-muted-foreground">
                בחר תשובה כדי לראות אם צדקת.
              </div>
            )}
            <Button size="lg" variant="ghost" className="h-14 px-4" onClick={skip}>
              <SkipForward className="h-5 w-5 -scale-x-100" />
            </Button>
          </div>
        ) : (
          <div className="space-y-2" dir="rtl">
            <div className="px-1 text-right text-sm font-semibold">דרג את התשובה שלך</div>
            <div className="grid grid-cols-2 gap-2">
              <MobileRateBtn
                label="לא ידעתי"
                hint="יחזור עוד רגע"
                color="rate-again"
                onClick={() => handleRate("again")}
              />
              <MobileRateBtn
                label="ידעתי בקושי"
                hint="צריך חזרה"
                color="rate-hard"
                onClick={() => handleRate("hard")}
              />
              <MobileRateBtn
                label="ידעתי טוב"
                hint="ממשיכים הלאה"
                color="rate-good"
                onClick={() => handleRate("good")}
              />
              <MobileRateBtn
                label="ידעתי בקלות"
                hint="סיים להיום"
                color="rate-easy"
                onClick={() => handleRate("easy")}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Matching interaction ── */

function MobileMatchingInput({
  interaction,
  revealed,
  onAnswerChange,
}: {
  interaction: Extract<ReturnType<typeof deriveQuestionInteraction>, { kind: "matching" }>;
  revealed: boolean;
  onAnswerChange: (val: string) => void;
}) {
  const [selectedPromptIndex, setSelectedPromptIndex] = useState<number | null>(null);
  const [matchedAnswers, setMatchedAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    setSelectedPromptIndex(null);
    setMatchedAnswers({});
  }, [interaction]);

  const usedAnswers = new Set(Object.values(matchedAnswers));
  const needsAnswer = selectedPromptIndex !== null && !matchedAnswers[selectedPromptIndex];

  function formatAnswer(matches: Record<number, string>) {
    return interaction.prompts
      .map((prompt, index) => {
        const answer = matches[index];
        return answer ? `${index + 1}. ${prompt} -> ${answer}` : "";
      })
      .filter(Boolean)
      .join("\n");
  }

  return (
    <div className="mt-5 grid gap-4" dir="rtl">
      <div className="text-sm font-medium text-foreground">התאם כל מושג לתשובה המתאימה</div>

      {/* Prompts */}
      <div className="grid gap-2">
        {interaction.prompts.map((prompt, index) => {
          const selected = selectedPromptIndex === index;
          const answer = matchedAnswers[index];
          return (
            <div
              key={`${prompt}-${index}`}
              role="button"
              tabIndex={revealed ? -1 : 0}
              onClick={() => !revealed && setSelectedPromptIndex(index)}
              onKeyDown={(e) => {
                if (!revealed && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  setSelectedPromptIndex(index);
                }
              }}
              className={`rounded-xl border p-3 transition ${
                selected
                  ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                  : "border-border bg-card"
              }`}
            >
              <BidiText text={prompt} className="bidi-text text-sm font-medium" />
              <div
                className={`mt-2 rounded-lg border px-3 py-1.5 text-sm ${
                  answer
                    ? "border-primary/30 bg-primary/10 text-foreground"
                    : "border-dashed border-border bg-muted/30 text-muted-foreground"
                }`}
              >
                {answer ? (
                  <span className="flex items-center justify-between gap-2">
                    <BidiText as="span" text={answer} className="bidi-text" />
                    {!revealed && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const next = { ...matchedAnswers };
                          delete next[index];
                          setMatchedAnswers(next);
                          onAnswerChange(formatAnswer(next));
                          setSelectedPromptIndex(index);
                        }}
                        className="shrink-0 rounded-full border border-border bg-background px-2 py-0.5 text-xs"
                      >
                        נקה
                      </button>
                    )}
                  </span>
                ) : (
                  "בחר תשובה..."
                )}
              </div>
              {selected && !revealed && (
                <div className="mt-1.5 text-xs font-medium text-primary">בחר תשובה מהבנק</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Answer bank */}
      {interaction.answerChoices.length > 0 && (
        <div className="rounded-xl border border-border bg-muted/20 p-3">
          <div className="mb-2 text-sm font-semibold">בנק תשובות</div>
          <div className="flex flex-wrap gap-2">
            {interaction.answerChoices.map((choice, idx) => {
              const used = usedAnswers.has(choice);
              return (
                <button
                  key={`${choice}-${idx}`}
                  type="button"
                  disabled={used || revealed}
                  onClick={() => {
                    if (used || revealed || selectedPromptIndex === null) return;
                    const next = Object.fromEntries(
                      Object.entries(matchedAnswers).filter(([, v]) => v !== choice),
                    ) as Record<number, string>;
                    next[selectedPromptIndex] = choice;
                    setMatchedAnswers(next);
                    onAnswerChange(formatAnswer(next));
                    const nextEmpty = interaction.prompts.findIndex((_, i) => !next[i]);
                    setSelectedPromptIndex(nextEmpty >= 0 ? nextEmpty : null);
                  }}
                  className={`bidi-control rounded-full border px-3 py-1.5 text-sm transition active:scale-95 ${
                    used
                      ? "border-primary/20 bg-primary/10 text-muted-foreground line-through opacity-70"
                      : needsAnswer
                        ? "border-primary/40 bg-background hover:bg-primary/10"
                        : "border-border bg-background hover:border-primary/50"
                  }`}
                >
                  <BidiText as="span" text={choice} className="bidi-text" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Image ── */

function MobileCardImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/30 px-3 py-6 text-center text-xs text-muted-foreground">
        התמונה לא זמינה
      </div>
    );
  }

  const secureSrc = src.startsWith("http:") ? src.replace("http:", "https:") : src;

  return (
    <img
      src={secureSrc}
      alt={alt}
      className="mx-auto max-h-64 w-full rounded-lg object-contain"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

/* ── Rate button ── */

function MobileRateBtn({
  label,
  hint,
  color,
  onClick,
}: {
  label: string;
  hint: string;
  color: "rate-again" | "rate-hard" | "rate-good" | "rate-easy";
  onClick: () => void;
}) {
  const cls = {
    "rate-again": "bg-rate-again text-rate-again-foreground",
    "rate-hard": "bg-rate-hard text-rate-hard-foreground",
    "rate-good": "bg-rate-good text-rate-good-foreground",
    "rate-easy": "bg-rate-easy text-rate-easy-foreground",
  }[color];

  return (
    <button
      onClick={onClick}
      className={`flex h-16 flex-col items-center justify-center rounded-xl text-sm font-medium transition active:scale-95 ${cls}`}
    >
      <span>{label}</span>
      <span className="text-[10px] opacity-70">{hint}</span>
    </button>
  );
}
