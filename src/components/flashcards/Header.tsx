import { Link, useNavigate } from "@tanstack/react-router";
import { useFlash } from "@/lib/flashcards/store";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export function AppHeader() {
  const deck = useFlash((s) => s.deck);
  const reset = useFlash((s) => s.resetDeck);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <BookOpen className="h-5 w-5 text-primary" />
          <span>Recall</span>
        </Link>
        {deck && (
          <div className="flex items-center gap-2 text-sm">
            <span className="hidden text-muted-foreground sm:inline">
              {deck.cards.length} cards
            </span>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/deck">Deck</Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (confirm("Discard current deck and start over?")) {
                  reset();
                  navigate({ to: "/" });
                }
              }}
            >
              New deck
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
