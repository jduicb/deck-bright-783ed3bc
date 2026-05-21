import { Link, useNavigate } from "@tanstack/react-router";
import { useFlash } from "@/lib/flashcards/store";
import { Button } from "@/components/ui/button";
import { BookOpen, Languages } from "lucide-react";
import { useI18n, useT, useLangBootstrap } from "@/lib/i18n";

export function AppHeader() {
  useLangBootstrap();
  const { t, lang } = useT();
  const setLang = useI18n((s) => s.setLang);
  const deck = useFlash((s) => s.deck);
  const reset = useFlash((s) => s.resetDeck);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <BookOpen className="h-5 w-5 text-primary" />
          <span>{t("appName")}</span>
        </Link>
        <div className="flex items-center gap-2 text-sm">
          {deck && (
            <>
              <span className="hidden text-muted-foreground sm:inline">
                {deck.cards.length} {t("cards")}
              </span>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/deck">{t("deck")}</Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (confirm(t("confirmReset"))) {
                    reset();
                    navigate({ to: "/" });
                  }
                }}
              >
                {t("newDeck")}
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLang(lang === "en" ? "he" : "en")}
            aria-label="Toggle language"
          >
            <Languages className="h-4 w-4" />
            {lang === "en" ? "עב" : "EN"}
          </Button>
        </div>
      </div>
    </header>
  );
}
