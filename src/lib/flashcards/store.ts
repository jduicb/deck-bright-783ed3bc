import { create } from "zustand";
import { nanoid } from "nanoid";
import type { Card, Deck, Rating, SessionResult, StudyMode } from "./types";
import { loadDeck, saveDeck, saveLastSession, clearDeck } from "./storage";

type SessionState = {
  queue: string[]; // remaining card ids in order
  currentId: string | null;
  mode: StudyMode;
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
  setDeck: (cards, name) => {
    const deck: Deck = {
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
    saveDeck(deck);
    set({ deck });
  },
  resetDeck: () => {
    clearDeck();
    set({ deck: null, session: null });
  },
  startSession: ({ cardIds, mode, shuffle, description }) => {
    const ids = shuffle ? shuffleArr(cardIds) : [...cardIds];
    set({
      session: {
        queue: ids,
        currentId: ids[0] ?? null,
        mode,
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

    // update card stats
    card.timesSeen += 1;
    card.lastRating = rating;
    if (rating === "again") {
      card.timesAgain += 1;
      card.isMistake = true;
    } else if (rating === "hard") {
      card.timesHard += 1;
      card.isMistake = true;
    } else if (rating === "good") {
      card.timesGood += 1;
    } else if (rating === "easy") {
      card.timesEasy += 1;
    }
    saveDeck(deck);

    // update session counts
    if (!session.studiedIds.has(id)) {
      session.studiedIds.add(id);
      session.studied += 1;
    }
    session.counts[rating] += 1;
    if (rating === "again" || rating === "hard") session.missedIds.add(id);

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
    const newSession: SessionState = { ...session, queue: q, currentId: nextId };
    set({ session: newSession, deck: { ...deck } });

    if (!nextId) {
      const result = buildResult(deck, newSession);
      saveLastSession(result);
      return result;
    }
    return null;
  },
  skip: () => {
    const { session } = get();
    if (!session || !session.currentId) return;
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
