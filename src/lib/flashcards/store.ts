import { create } from "zustand";
import { nanoid } from "nanoid";
import type { Card, ColumnMapping, Deck, Rating, SessionResult, StudyMode } from "./types";
import { loadDeck, saveDeck, saveLastSession, clearDeck } from "./storage";
import { parseText } from "./parse";
import { buildCardsFromParsed } from "./buildCards";
import { deriveQuestionInteraction } from "./practiceMode";
import type { QuestionInteractionKind } from "./types";

type SessionState = {
  queue: string[]; // remaining card ids in order
  currentId: string | null;
  mode: StudyMode;
  cardModes: Record<string, QuestionInteractionKind>;
  filterDescription: string;
  startedAt: number;
  counts: { again: number; hard: number; good: number; easy: number };
  studied: number; // unique cards rated (excluding skips)
  studiedIds: Set<string>;
  missedIds: Set<string>;
};

type FlashState = {
  deck: Deck | null;
  session: SessionState | null;
  hydrated: boolean;
  hydrate: () => void;
  loadDefaultDeck: () => Promise<void>;
  setDeck: (cards: Omit<Card, "id" | "timesSeen" | "timesAgain" | "timesHard" | "timesGood" | "timesEasy" | "isMistake">[], name: string) => void;
  resetDeck: () => void;
  startSession: (opts: { cardIds: string[]; mode: StudyMode; shuffle?: boolean; description: string }) => void;
  rate: (rating: Rating) => SessionResult | null;
  skip: () => void;
  endSession: () => SessionResult | null;
};

function shuffleArr<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function insertAt<T>(arr: T[], idx: number, item: T): T[] {
  const i = Math.min(Math.max(idx, 0), arr.length);
  return [...arr.slice(0, i), item, ...arr.slice(i)];
}

const DEFAULT_DECK_URL = "/decks/kurose_full_with_images.tsv";
const LEGACY_DEFAULT_DECK_NAME = "Kurose Full Deck";
const DEFAULT_DECK_NAME = "Kurose Full Generated Deck";
const DEFAULT_MAPPING: Partial<ColumnMapping> = {
  front: "Front",
  back: "Back",
  tags: "Tags",
  image: "Images",
  priority: "Priority",
  difficulty: "QuestionType",
};

function isOldKuroseDeck(deck: Deck): boolean {
  if (deck.name === LEGACY_DEFAULT_DECK_NAME) return true;

  const nameLooksKurose = /kurose/i.test(deck.name);
  const hasOldGeneratedText = deck.cards.some(
    (card) =>
      card.front.includes("Explain / recall") ||
      card.front.includes("<br>") ||
      card.front.includes("&lt;br") ||
      card.back.includes("<br>") ||
      card.back.includes("&lt;br"),
  );

  return nameLooksKurose && (deck.cards.length !== 397 || hasOldGeneratedText);
}

function isCurrentDefaultDeck(deck: Deck): boolean {
  return deck.name === DEFAULT_DECK_NAME && deck.cards.length === 397 && !isOldKuroseDeck(deck);
}

type ImportedCard = Omit<
  Card,
  | "id"
  | "timesSeen"
  | "timesAgain"
  | "timesHard"
  | "timesGood"
  | "timesEasy"
  | "isMistake"
>;

function createDeck(cards: ImportedCard[], name: string): Deck {
  return {
    id: nanoid(),
    name,
    createdAt: Date.now(),
    cards: cards.map((c) => ({
      ...c,
      id: nanoid(),
      timesSeen: 0,
      timesAgain: 0,
      timesHard: 0,
      timesGood: 0,
      timesEasy: 0,
      isMistake: false,
    })),
  };
}

function buildResult(deck: Deck, session: SessionState): SessionResult {
  const tagMisses: Record<string, number> = {};
  for (const id of session.missedIds) {
    const c = deck.cards.find((x) => x.id === id);
    if (!c) continue;
    for (const t of c.tags) tagMisses[t] = (tagMisses[t] || 0) + 1;
  }
  const weakestTags = Object.entries(tagMisses)
    .map(([tag, misses]) => ({ tag, misses }))
    .sort((a, b) => b.misses - a.misses)
    .slice(0, 5);
  return {
    total: session.studied,
    again: session.counts.again,
    hard: session.counts.hard,
    good: session.counts.good,
    easy: session.counts.easy,
    missedCardIds: Array.from(session.missedIds),
    weakestTags,
    finishedAt: Date.now(),
  };
}

export const useFlash = create<FlashState>((set, get) => ({
  deck: null,
  session: null,
  hydrated: false,
  hydrate: () => {
    const d = loadDeck();
    set({ deck: d, hydrated: true });
  },
  loadDefaultDeck: async () => {
    const existing = loadDeck();
    if (existing && isCurrentDefaultDeck(existing)) {
      set({ deck: existing, hydrated: true });
      return;
    }

    try {
      const res = await fetch(DEFAULT_DECK_URL);
      if (!res.ok) throw new Error("Could not load default deck.");

      const parsed = parseText(await res.text(), { delimiter: "\t" });
      const cards = buildCardsFromParsed(parsed, DEFAULT_MAPPING);
      if (cards.length === 0) throw new Error("No cards found in default deck.");

      const deck = createDeck(cards, DEFAULT_DECK_NAME);
      saveDeck(deck);
      set({ deck, hydrated: true });
    } catch (error) {
      set({ deck: null, hydrated: true });
      throw error;
    }
  },
  setDeck: (cards, name) => {
    const deck = createDeck(cards, name);
    saveDeck(deck);
    set({ deck });
  },
  resetDeck: () => {
    clearDeck();
    set({ deck: null, session: null });
  },
  startSession: ({ cardIds, mode, shuffle, description }) => {
    const deck = get().deck;
    const ids = shuffle ? shuffleArr(cardIds) : [...cardIds];
    const cardModes = Object.fromEntries(
      ids.map((id) => {
        const card = deck?.cards.find((c) => c.id === id);
        const interaction =
          mode === "mcq_or_typed" && card ? deriveQuestionInteraction(card) : { kind: "typed" };
        return [id, interaction.kind === "mcq" ? "mcq" : "typed"];
      }),
    ) as Record<string, QuestionInteractionKind>;
    set({
      session: {
        queue: ids,
        currentId: ids[0] ?? null,
        mode,
        cardModes,
        filterDescription: description,
        startedAt: Date.now(),
        counts: { again: 0, hard: 0, good: 0, easy: 0 },
        studied: 0,
        studiedIds: new Set(),
        missedIds: new Set(),
      },
    });
  },
  rate: (rating) => {
    const { session, deck } = get();
    if (!session || !deck || !session.currentId) return null;
    const id = session.currentId;
    const card = deck.cards.find((c) => c.id === id);
    if (!card) return null;

    const updatedDeck: Deck = {
      ...deck,
      cards: deck.cards.map((c) => {
        if (c.id !== id) return c;
        return {
          ...c,
          timesSeen: c.timesSeen + 1,
          timesAgain: c.timesAgain + (rating === "again" ? 1 : 0),
          timesHard: c.timesHard + (rating === "hard" ? 1 : 0),
          timesGood: c.timesGood + (rating === "good" ? 1 : 0),
          timesEasy: c.timesEasy + (rating === "easy" ? 1 : 0),
          lastRating: rating,
          isMistake:
            rating === "again" || rating === "hard"
              ? true
              : rating === "good" || rating === "easy"
                ? false
                : c.isMistake,
        };
      }),
    };
    saveDeck(updatedDeck);

    const studiedIds = new Set(session.studiedIds);
    const missedIds = new Set(session.missedIds);
    const isNewlyStudied = !studiedIds.has(id);
    studiedIds.add(id);
    if (rating === "again" || rating === "hard") missedIds.add(id);
    const counts = { ...session.counts, [rating]: session.counts[rating] + 1 };

    // build next queue
    let q = session.queue.slice(1);
    if (rating === "again") {
      q = insertAt(q, 3, id);
    } else if (rating === "hard") {
      q = insertAt(q, Math.max(q.length - 1, 0), id);
    } else if (rating === "good") {
      // only re-insert if it was an "again/hard" miss earlier; otherwise drop
      q = q;
    }
    // easy → drop
    const nextId = q[0] ?? null;
    const newSession: SessionState = {
      ...session,
      queue: q,
      currentId: nextId,
      counts,
      studied: session.studied + (isNewlyStudied ? 1 : 0),
      studiedIds,
      missedIds,
    };
    set({ session: newSession, deck: updatedDeck });

    if (!nextId) {
      const result = buildResult(updatedDeck, newSession);
      saveLastSession(result);
      return result;
    }
    return null;
  },
  skip: () => {
    const { session } = get();
    if (!session || !session.currentId) return;
    if (session.queue.length <= 1) return;
    const id = session.currentId;
    const q = [...session.queue.slice(1), id];
    set({ session: { ...session, queue: q, currentId: q[0] ?? null } });
  },
  endSession: () => {
    const { session, deck } = get();
    if (!session || !deck) return null;
    const result = buildResult(deck, session);
    saveLastSession(result);
    set({ session: null });
    return result;
  },
}));
