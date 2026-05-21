import { Link } from "@tanstack/react-router";
import { useFlash } from "@/lib/flashcards/store";
import { BookOpen } from "lucide-react";
import { useT, useLangBootstrap } from "@/lib/i18n";

export function AppHeader() {
  useLangBootstrap();
  const { t } = useT();
  const deck = useFlash((s) => s.deck);

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <BookOpen className="h-5 w-5 text-primary" />
          <span>{t("appName")}</span>
        </Link>
        <div className="text-sm text-muted-foreground">
          {deck ? `${deck.cards.length} שאלות` : "תרגול Kurose"}
        </div>
      </div>
    </header>
  );
}
