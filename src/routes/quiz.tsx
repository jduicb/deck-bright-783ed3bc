import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useFlash } from "@/lib/flashcards/store";
import type { Rating } from "@/lib/flashcards/types";
import { SkipForward } from "lucide-react";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "ריקול — תרגול" },
      { name: "description", content: "מפגש כרטיסיות לתרגול זכירה פעילה." },
    ],
  }),
  component: QuizPage,
});

function QuizPage() {
  const navigate = useNavigate();
  const { t } = useT();
  const deck = useFlash((s) => s.deck);
  const session = useFlash((s) => s.session);
  const rate = useFlash((s) => s.rate);
  const skip = useFlash((s) => s.skip);
  const endSession = useFlash((s) => s.endSession);

  const [revealed, setRevealed] = useState(false);
  const [written, setWritten] = useState("");

  useEffect(() => {
    if (!session) navigate({ to: "/deck" });
  }, [session, navigate]);

  const card = useMemo(() => {
    if (!session || !deck || !session.currentId) return null;
    return deck.cards.find((c) => c.id === session.currentId) ?? null;
  }, [session, deck]);

  const totalUnique = useMemo(() => {
    if (!session) return 0;
    const remaining = new Set(session.queue);
    session.studiedIds.forEach((id) => remaining.add(id));
    return remaining.size;
  }, [session]);
  const position = session ? session.studiedIds.size + 1 : 0;
  const progress = totalUnique > 0 ? (session!.studiedIds.size / totalUnique) * 100 : 0;

  if (!session || !card) return null;

  function handleRate(r: Rating) {
    const result = rate(r);
    setRevealed(false);
    setWritten("");
    if (result) navigate({ to: "/results" });
  }

  function handleEnd() {
    const result = endSession();
    if (result) navigate({ to: "/results" });
    else navigate({ to: "/deck" });
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-2xl flex-col px-4 py-6">
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <span dir="ltr">
            {Math.min(position, totalUnique)} / {totalUnique}
          </span>
          <button onClick={handleEnd} className="hover:text-foreground">
            {t("endSession")}
          </button>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      <Card className="flex flex-1 flex-col p-6 md:p-10">
        {card.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {card.tags.map((tag) => (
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

        <div dir="auto" className="text-2xl font-medium leading-relaxed md:text-3xl">
          {card.front}
        </div>
        {card.images?.map((src, index) => (
          <CardImage
            key={`${src}-${index}`}
            src={src}
            alt={card.front}
            className="max-w-full rounded-xl mx-auto my-3"
          />
        ))}
        {!card.images?.length && (card.image ?? card.imageUrl) && (
          <div className="mt-5 overflow-hidden rounded-lg border border-border bg-muted/20">
            <CardImage
              src={card.image ?? card.imageUrl}
              alt={card.front}
              className="max-h-80 w-full object-contain"
            />
          </div>
        )}

        {session.mode === "written" && !revealed && (
          <Textarea
            value={written}
            onChange={(e) => setWritten(e.target.value)}
            placeholder={t("typeAnswer")}
            dir="auto"
            className="mt-6 min-h-32 resize-none text-base"
            autoFocus
          />
        )}

        {revealed && (
          <div className="mt-8 border-t border-border pt-6">
            {session.mode === "written" && written.trim() && (
              <div className="mb-4 rounded-lg bg-muted/50 p-3 text-sm">
                <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                  {t("yourAnswer")}
                </div>
                <div dir="auto" className="whitespace-pre-wrap">
                  {written}
                </div>
              </div>
            )}
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              {t("answerLabel")}
            </div>
            <div dir="auto" className="mt-2 text-xl leading-relaxed md:text-2xl">
              {card.back}
            </div>
          </div>
        )}

        <div className="mt-auto pt-8">
          {!revealed ? (
            <div className="flex gap-2">
              <Button size="lg" className="h-12 flex-1 text-base" onClick={() => setRevealed(true)}>
                {t("showAnswer")}
              </Button>
              <Button size="lg" variant="ghost" className="h-12" onClick={skip}>
                <SkipForward className="h-4 w-4" />
                {t("skip")}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <RateBtn
                label={t("again")}
                hint={t("hintAgain")}
                color="rate-again"
                onClick={() => handleRate("again")}
              />
              <RateBtn
                label={t("hard")}
                hint={t("hintHard")}
                color="rate-hard"
                onClick={() => handleRate("hard")}
              />
              <RateBtn
                label={t("good")}
                hint={t("hintGood")}
                color="rate-good"
                onClick={() => handleRate("good")}
              />
              <RateBtn
                label={t("easy")}
                hint={t("hintEasy")}
                color="rate-easy"
                onClick={() => handleRate("easy")}
              />
            </div>
          )}
        </div>
      </Card>
    </main>
  );
}

function CardImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="my-3 rounded-lg border border-dashed border-border bg-muted/30 px-3 py-2 text-center text-xs text-muted-foreground">
        Image unavailable
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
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
      className={`flex h-14 flex-col items-center justify-center rounded-md text-sm font-medium transition ${cls}`}
    >
      <span>{label}</span>
      <span className="text-[10px] opacity-70">{hint}</span>
    </button>
  );
}
