import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ImageIcon,
  Maximize2,
  Minimize2,
  SkipForward,
  XCircle,
  GripVertical,
  GripHorizontal,
} from "lucide-react";
import {
  Group as ResizableGroup,
  Panel as ResizablePanel,
  Separator as ResizableSeparator,
} from "react-resizable-panels";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { BidiText, bidiDirection } from "@/components/flashcards/BidiText";
import { useFlash } from "@/lib/flashcards/store";
import { deriveQuestionInteraction } from "@/lib/flashcards/practiceMode";
import type { Card, Rating } from "@/lib/flashcards/types";
import { QuestionComments } from "@/components/QuestionComments";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "תרגול Kurose" },
      { name: "description", content: "תרגול שאלות קומפקטי במצב אמריקאי או הקלדה." },
    ],
  }),
  component: QuizPage,
});

function QuizPage() {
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
  const [selectedMatchIndex, setSelectedMatchIndex] = useState<number | null>(null);
  const [matchedAnswers, setMatchedAnswers] = useState<Record<number, string>>({});
  const [fullscreen, setFullscreen] = useState<"question" | "media" | null>(null);

  useEffect(() => {
    if (!hydrated && !loadError) loadDefaultDeck().catch(console.error);
  }, [hydrated, loadDefaultDeck, loadError]);

  useEffect(() => {
    // Only redirect once hydration succeeded and there really is no session.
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
    setSelectedMatchIndex(null);
    setMatchedAnswers({});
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

  if (loadError)
    return (
      <QuizStatus
        title="הטעינה נכשלה"
        message={loadError}
        action={{
          label: "נסה שוב",
          onClick: () => loadDefaultDeck(undefined, true).catch(console.error),
        }}
      />
    );
  if (!hydrated) return <QuizStatus title="טוען שאלות…" message="רגע, מכינים את החפיסה." />;
  if (!session || !card)
    return (
      <QuizStatus
        title="אין תרגול פעיל"
        message="חוזרים לעמוד הבית להתחלת סשן."
        action={{ label: "חזרה לעמוד הבית", onClick: () => navigate({ to: "/" }) }}
      />
    );

  const position = session.studiedIds.size + 1;
  const progress = totalUnique > 0 ? (session.studiedIds.size / totalUnique) * 100 : 0;

  const isMultiSelect =
    interaction.kind === "mcq" && interaction.options.filter((o) => o.correct).length > 1;

  const answered = revealed;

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
    <main className="h-[calc(100vh-3.5rem)] overflow-hidden bg-background">
      <div className="mx-auto flex h-full max-w-6xl flex-col gap-3 px-3 py-3 md:px-4">
        <header className="shrink-0">
          <div className="mb-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span dir="ltr" className="tabular-nums">
                {Math.min(position, totalUnique)} / {totalUnique}
              </span>
              <span className="hidden sm:inline">{session.filterDescription}</span>
            </div>
            <button onClick={handleEnd} className="hover:text-foreground">
              סיים תרגול
            </button>
          </div>
          <Progress value={progress} className="h-1.5" />
        </header>

        <section className="min-h-0 flex-1 overflow-hidden">
          <div className="hidden h-full min-h-0 lg:block">
            <ResizableGroup orientation="horizontal" className="h-full w-full">
              {fullscreen !== "media" && (
                <ResizablePanel
                  id="question-desktop"
                  defaultSize={fullscreen === "question" ? 100 : 65}
                  minSize={25}
                >
                  <QuestionPanel
                    card={card}
                    interaction={interaction}
                    selectedOptionIds={selectedOptionIds}
                    isMultiSelect={isMultiSelect}
                    onSelectOption={(id) => {
                      if (isMultiSelect) {
                        setSelectedOptionIds((prev) =>
                          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
                        );
                      } else {
                        setSelectedOptionIds([id]);
                        setRevealed(true);
                      }
                    }}
                    revealed={revealed}
                    written={written}
                    setWritten={setWritten}
                    selectedMatchIndex={selectedMatchIndex}
                    setSelectedMatchIndex={setSelectedMatchIndex}
                    matchedAnswers={matchedAnswers}
                    setMatchedAnswers={setMatchedAnswers}
                    isFullscreen={fullscreen === "question"}
                    onToggleFullscreen={() =>
                      setFullscreen((f) => (f === "question" ? null : "question"))
                    }
                  />
                </ResizablePanel>
              )}
              {fullscreen === null && (
                <ResizableSeparator className="group relative mx-2 flex w-3 items-center justify-center rounded-full bg-border/40 hover:bg-primary/50 transition-colors cursor-col-resize">
                  <GripVertical className="h-5 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </ResizableSeparator>
              )}
              {fullscreen !== "question" && (
                <ResizablePanel
                  id="media-desktop"
                  defaultSize={fullscreen === "media" ? 100 : 35}
                  minSize={20}
                >
                  <MediaPanel
                    card={card}
                    isFullscreen={fullscreen === "media"}
                    onToggleFullscreen={() =>
                      setFullscreen((f) => (f === "media" ? null : "media"))
                    }
                  />
                </ResizablePanel>
              )}
            </ResizableGroup>
          </div>

          <div className="block h-full min-h-0 lg:hidden">
            <ResizableGroup orientation="vertical" className="flex h-full w-full flex-col">
              {fullscreen !== "media" && (
                <ResizablePanel
                  id="question-mobile"
                  defaultSize={fullscreen === "question" ? 100 : 65}
                  minSize={25}
                >
                  <QuestionPanel
                    card={card}
                    interaction={interaction}
                    selectedOptionIds={selectedOptionIds}
                    isMultiSelect={isMultiSelect}
                    onSelectOption={(id) => {
                      if (isMultiSelect) {
                        setSelectedOptionIds((prev) =>
                          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
                        );
                      } else {
                        setSelectedOptionIds([id]);
                        setRevealed(true);
                      }
                    }}
                    revealed={revealed}
                    written={written}
                    setWritten={setWritten}
                    selectedMatchIndex={selectedMatchIndex}
                    setSelectedMatchIndex={setSelectedMatchIndex}
                    matchedAnswers={matchedAnswers}
                    setMatchedAnswers={setMatchedAnswers}
                    isFullscreen={fullscreen === "question"}
                    onToggleFullscreen={() =>
                      setFullscreen((f) => (f === "question" ? null : "question"))
                    }
                  />
                </ResizablePanel>
              )}
              {fullscreen === null && (
                <ResizableSeparator className="group relative my-2 flex h-3 w-full items-center justify-center rounded-full bg-border/40 hover:bg-primary/50 transition-colors cursor-row-resize">
                  <GripHorizontal className="h-4 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </ResizableSeparator>
              )}
              {fullscreen !== "question" && (
                <ResizablePanel
                  id="media-mobile"
                  defaultSize={fullscreen === "media" ? 100 : 35}
                  minSize={20}
                >
                  <MediaPanel
                    card={card}
                    isFullscreen={fullscreen === "media"}
                    onToggleFullscreen={() =>
                      setFullscreen((f) => (f === "media" ? null : "media"))
                    }
                  />
                </ResizablePanel>
              )}
            </ResizableGroup>
          </div>
        </section>

        <footer className="shrink-0 rounded-lg border border-border bg-card/95 p-2 shadow-sm">
          {!answered ? (
            <div className="flex items-center gap-2">
              {interaction.kind !== "mcq" || isMultiSelect ? (
                <Button
                  className="h-12 flex-1 text-base"
                  onClick={() => setRevealed(true)}
                  disabled={isMultiSelect && selectedOptionIds.length === 0}
                >
                  בדוק / הצג תשובה
                </Button>
              ) : (
                <div className="flex-1 px-2 text-sm text-muted-foreground">
                  בחר תשובה כדי לראות אם צדקת.
                </div>
              )}
              <Button size="lg" variant="ghost" className="h-12" onClick={skip}>
                <SkipForward className="h-4 w-4 -scale-x-100" />
                דלג
              </Button>
            </div>
          ) : (
            <div className="space-y-2" dir="rtl">
              <div className="px-1 text-right">
                <div className="text-sm font-semibold text-foreground">דרג את התשובה שלך</div>
                <div className="text-xs text-muted-foreground">
                  ככל שידעת טוב יותר, הכרטיס יחזור מאוחר יותר.
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <RateBtn
                  label="לא ידעתי"
                  hint="יחזור עוד רגע"
                  color="rate-again"
                  onClick={() => handleRate("again")}
                />
                <RateBtn
                  label="ידעתי בקושי"
                  hint="צריך חזרה"
                  color="rate-hard"
                  onClick={() => handleRate("hard")}
                />
                <RateBtn
                  label="ידעתי טוב"
                  hint="ממשיכים הלאה"
                  color="rate-good"
                  onClick={() => handleRate("good")}
                />
                <RateBtn
                  label="ידעתי בקלות"
                  hint="סיים להיום"
                  color="rate-easy"
                  onClick={() => handleRate("easy")}
                />
              </div>
            </div>
          )}
        </footer>
      </div>
    </main>
  );
}

function QuestionPanel({
  card,
  interaction,
  selectedOptionIds,
  isMultiSelect,
  onSelectOption,
  revealed,
  written,
  setWritten,
  selectedMatchIndex,
  setSelectedMatchIndex,
  matchedAnswers,
  setMatchedAnswers,
  isFullscreen,
  onToggleFullscreen,
}: {
  card: Card;
  interaction: ReturnType<typeof deriveQuestionInteraction>;
  selectedOptionIds: string[];
  isMultiSelect: boolean | undefined;
  onSelectOption: (id: string) => void;
  revealed: boolean;
  written: string;
  setWritten: (value: string) => void;
  selectedMatchIndex: number | null;
  setSelectedMatchIndex: (val: number | null) => void;
  matchedAnswers: Record<number, string>;
  setMatchedAnswers: (val: Record<number, string>) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}) {
  const isCorrect =
    interaction.kind === "mcq" &&
    interaction.options.filter((o) => o.correct && !selectedOptionIds.includes(o.id)).length ===
      0 &&
    selectedOptionIds.every((id) => interaction.options.find((o) => o.id === id)?.correct);

  return (
    <article className="h-full min-h-0 overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            {interaction.kind === "mcq"
              ? "שאלה אמריקאית"
              : interaction.kind === "matching"
                ? "שאלת התאמה"
                : "הקלדה"}
          </div>
          <div className="flex items-center gap-2">
            {card.difficulty && (
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {card.difficulty}
              </span>
            )}
            {onToggleFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? "צמצם" : "הרחב"}
                className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            )}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 md:p-5">
          <BidiText
            text={card.front}
            className={`bidi-text ${
              card.front.length > 150
                ? "text-base font-normal leading-7 md:text-lg md:leading-8"
                : "text-lg font-medium leading-8 md:text-xl md:leading-9"
            }`}
          />

          {interaction.kind === "mcq" ? (
            <div className="mt-5 grid gap-2">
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
                        : "border-border bg-background hover:border-primary/40";

                return (
                  <button
                    key={option.id}
                    type="button"
                    dir={bidiDirection(option.text)}
                    className={`bidi-control flex items-start gap-3 rounded-lg border p-3 transition ${resultClass} ${
                      selected && !showResult ? "shadow-sm" : ""
                    }`}
                    disabled={showResult}
                    onClick={() => onSelectOption(option.id)}
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                      {showResult && option.correct ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : showResult && selected ? (
                        <XCircle className="h-5 w-5" />
                      ) : (
                        <span className="h-2.5 w-2.5 rounded-full bg-current opacity-30" />
                      )}
                    </span>
                    <BidiText as="span" text={option.text} className="bidi-control leading-6" />
                  </button>
                );
              })}
            </div>
          ) : interaction.kind === "matching" ? (
            <div className="flex flex-col gap-4 mt-5">
              <MatchingPromptList
                interaction={interaction}
                matchedAnswers={matchedAnswers}
                selectedPromptIndex={selectedMatchIndex}
                revealed={revealed}
                onSelectPrompt={setSelectedMatchIndex}
                onSelectAnswer={(answer) => {
                  if (selectedMatchIndex === null) return;

                  const nextMatches = Object.fromEntries(
                    Object.entries(matchedAnswers).filter(([, value]) => value !== answer),
                  ) as Record<number, string>;
                  nextMatches[selectedMatchIndex] = answer;
                  setMatchedAnswers(nextMatches);
                  setWritten(formatMatchingAnswer(interaction.prompts, nextMatches));

                  const nextEmptyIndex = interaction.prompts.findIndex(
                    (_, index) => !nextMatches[index],
                  );
                  setSelectedMatchIndex(nextEmptyIndex >= 0 ? nextEmptyIndex : null);
                }}
                onClearAnswer={(promptIndex) => {
                  const nextMatches = { ...matchedAnswers };
                  delete nextMatches[promptIndex];
                  setMatchedAnswers(nextMatches);
                  setWritten(formatMatchingAnswer(interaction.prompts, nextMatches));
                  setSelectedMatchIndex(promptIndex);
                }}
              />
            </div>
          ) : (
            !revealed && (
              <Textarea
                value={written}
                onChange={(event) => setWritten(event.target.value)}
                placeholder="כתוב את התשובה..."
                dir={bidiDirection(written || card.front)}
                className="bidi-control mt-5 min-h-32 resize-none text-base"
                autoFocus
              />
            )
          )}

          {revealed && (
            <div className="mt-5 border-t border-border pt-5">
              {interaction.kind === "mcq" && selectedOptionIds.length > 0 && (
                <div
                  className={`mb-4 rounded-lg p-3 text-sm ${
                    isCorrect ? "bg-green-50 text-green-900" : "bg-red-50 text-red-900"
                  }`}
                >
                  {isCorrect ? "נכון." : "לא נכון."}
                </div>
              )}

              {interaction.kind === "typed" && written.trim() && (
                <div className="mb-4 rounded-lg bg-muted/50 p-3 text-sm">
                  <div className="mb-1 text-xs text-muted-foreground">התשובה שלך</div>
                  <BidiText text={written} className="bidi-text" />
                </div>
              )}

              <div className="text-xs font-medium text-muted-foreground">תשובה נכונה</div>
              <BidiText
                text={card.back}
                className={`bidi-text mt-2 ${
                  card.back.length > 150
                    ? "text-sm leading-6 md:text-base md:leading-7"
                    : "text-base leading-7 md:text-lg md:leading-8"
                }`}
              />
              <QuestionComments cardId={card.id} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function formatMatchingAnswer(prompts: string[], matches: Record<number, string>) {
  return prompts
    .map((prompt, index) => {
      const answer = matches[index];
      return answer ? `${index + 1}. ${prompt} -> ${answer}` : "";
    })
    .filter(Boolean)
    .join("\n");
}

function MatchingPromptList({
  interaction,
  matchedAnswers,
  selectedPromptIndex,
  revealed,
  onSelectPrompt,
  onSelectAnswer,
  onClearAnswer,
}: {
  interaction: Extract<ReturnType<typeof deriveQuestionInteraction>, { kind: "matching" }>;
  matchedAnswers: Record<number, string>;
  selectedPromptIndex: number | null;
  revealed: boolean;
  onSelectPrompt: (index: number) => void;
  onSelectAnswer: (answer: string) => void;
  onClearAnswer: (index: number) => void;
}) {
  const usedAnswers = new Set(Object.values(matchedAnswers));
  const needsAnswer = selectedPromptIndex !== null && !matchedAnswers[selectedPromptIndex];

  return (
    <div className="mt-5 grid gap-4 text-right" dir="rtl">
      <div>
        <div className="text-sm font-semibold text-foreground">התאם כל מושג לתשובה המתאימה</div>
        <div className="mt-1 text-xs text-muted-foreground">
          לחץ על מושג ואז לחץ על התשובה המתאימה.
        </div>
      </div>

      <div className="grid gap-2">
        {interaction.prompts.map((prompt, index) => {
          const selected = selectedPromptIndex === index;
          const answer = matchedAnswers[index];

          return (
            <div
              key={`${prompt}-${index}`}
              role="button"
              tabIndex={revealed ? -1 : 0}
              onClick={() => !revealed && onSelectPrompt(index)}
              onKeyDown={(event) => {
                if (!revealed && (event.key === "Enter" || event.key === " ")) {
                  event.preventDefault();
                  onSelectPrompt(index);
                }
              }}
              className={`bidi-control w-full cursor-pointer rounded-lg border p-3 text-right transition active:scale-[0.99] ${
                selected
                  ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                  : "border-border bg-background hover:border-primary/50 hover:bg-muted/40"
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <BidiText text={prompt} className="bidi-text text-sm font-medium leading-6" />
                <span
                  className={`min-h-10 rounded-md border px-3 py-2 text-sm leading-6 ${
                    answer
                      ? "border-primary/30 bg-primary/10 text-foreground"
                      : "border-dashed border-border bg-muted/30 text-muted-foreground"
                  }`}
                >
                  {answer ? (
                    <span className="flex items-center gap-2">
                      <BidiText as="span" text={answer} className="bidi-text" />
                      {!revealed && (
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(event) => {
                            event.stopPropagation();
                            onClearAnswer(index);
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              event.stopPropagation();
                              onClearAnswer(index);
                            }
                          }}
                          className="shrink-0 rounded-full border border-border bg-background px-2 py-0.5 text-xs text-muted-foreground hover:text-foreground"
                        >
                          נקה
                        </span>
                      )}
                    </span>
                  ) : (
                    "בחר תשובה..."
                  )}
                </span>
              </div>
              {selected && !revealed && (
                <div className="mt-2 text-xs font-medium text-primary">בחר עכשיו תשובה מהבנק</div>
              )}
            </div>
          );
        })}
      </div>

      {interaction.answerChoices.length > 0 && (
        <div className="rounded-lg border border-border bg-muted/20 p-3">
          <div className="text-sm font-semibold text-foreground">בנק תשובות</div>
          <div className="mb-3 mt-1 text-xs text-muted-foreground">תשובות לבחירה</div>
          <div className="flex flex-wrap gap-2">
            {interaction.answerChoices.map((choice, index) => {
              const used = usedAnswers.has(choice);

              return (
                <button
                  key={`${choice}-${index}`}
                  type="button"
                  onClick={() => !used && !revealed && onSelectAnswer(choice)}
                  disabled={used || revealed}
                  className={`bidi-control cursor-pointer rounded-full border px-3 py-1.5 text-sm leading-6 transition active:scale-95 ${
                    used
                      ? "border-primary/20 bg-primary/10 text-muted-foreground line-through opacity-70"
                      : needsAnswer
                        ? "border-primary/40 bg-background hover:bg-primary/10"
                        : "border-border bg-background hover:border-primary/50 hover:bg-muted/40"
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

function MediaPanel({
  card,
  isFullscreen,
  onToggleFullscreen,
}: {
  card: Card;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}) {
  const images = (
    card.images?.length
      ? card.images
      : (card.image ?? card.imageUrl)
        ? [card.image ?? card.imageUrl]
        : []
  ).filter((src): src is string => Boolean(src));

  return (
    <aside className="h-full min-h-0 overflow-hidden rounded-lg border border-border bg-card lg:min-h-0">
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3 text-sm font-medium">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-primary" />
            תמונה ומידע
          </div>
          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? "צמצם" : "הרחב"}
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          )}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {images.length > 0 ? (
            <div className="grid gap-3">
              {images.map((src, index) => (
                <CardImage key={`${src}-${index}`} src={src} alt={card.front} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg bg-muted/40 p-4 text-sm leading-6 text-muted-foreground">
              אין תמונה לשאלה הזו.
            </div>
          )}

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
      </div>
    </aside>
  );
}

function CardImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/30 px-3 py-8 text-center text-xs text-muted-foreground">
        התמונה לא זמינה
      </div>
    );
  }

  const secureSrc = src.startsWith("http:") ? src.replace("http:", "https:") : src;

  return (
    <img
      src={secureSrc}
      alt={alt}
      className="mx-auto max-h-[46vh] w-full rounded-md object-contain lg:max-h-[calc(100vh-15rem)]"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function RateBtn({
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
    "rate-again": "bg-rate-again text-rate-again-foreground hover:brightness-95",
    "rate-hard": "bg-rate-hard text-rate-hard-foreground hover:brightness-95",
    "rate-good": "bg-rate-good text-rate-good-foreground hover:brightness-95",
    "rate-easy": "bg-rate-easy text-rate-easy-foreground hover:brightness-95",
  }[color];

  return (
    <button
      onClick={onClick}
      className={`flex h-12 flex-col items-center justify-center rounded-md text-sm font-medium transition ${cls}`}
    >
      <span>{label}</span>
      <span className="text-[10px] opacity-70">{hint}</span>
    </button>
  );
}

function QuizStatus({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-lg flex-col items-center justify-center px-4 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{message}</p>
      {action && (
        <Button className="mt-5" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </main>
  );
}
