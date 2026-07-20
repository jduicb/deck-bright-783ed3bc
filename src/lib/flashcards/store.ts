import { create } from "zustand";
import { nanoid } from "nanoid";
import type { Card, ColumnMapping, Deck, Rating, SessionResult, StudyMode } from "./types";
import {
  loadDeck,
  saveDeck,
  saveLastSession,
  clearDeck,
  flushSaveDeck,
  loadProgress,
  mergeProgress,
  clearProgress,
} from "./storage";
import { parseText } from "./parse";
import { buildCardsFromParsed } from "./buildCards";
import { deriveQuestionInteraction, clearInteractionCache } from "./practiceMode";
import type { QuestionInteractionKind } from "./types";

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
  language: "en" | "he";
  loadError: string | null;
  hydrate: () => void;
  loadDefaultDeck: (lang?: "en" | "he", forceRefresh?: boolean) => Promise<void>;

  setDeck: (
    cards: Omit<
      Card,
      "id" | "timesSeen" | "timesAgain" | "timesHard" | "timesGood" | "timesEasy" | "isMistake"
    >[],
    name: string,
  ) => void;
  resetDeck: () => void;
  resetProgress: () => void;
  startSession: (opts: {
    cardIds: string[];
    mode: StudyMode;
    shuffle?: boolean;
    description: string;
  }) => void;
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

const DEFAULT_DECK_NAME_EN = "Kurose Merged Ultimate Deck";
const DEFAULT_DECK_NAME_HE = "Kurose Merged Ultimate Deck (Hebrew)";
const DEFAULT_DECK_URL_EN = "/decks/study_mate_kurose_merged.tsv";
const DEFAULT_DECK_URL_HE = "/decks/study_mate_kurose_merged_he_clean_with_exams.tsv";
const LEGACY_DEFAULT_DECK_NAME = "Kurose Full Generated Deck";

const DEFAULT_DECK_VERSION = "kurose-merged-v7-dijkstra-fixes";

const DEFAULT_MAPPING: Partial<ColumnMapping> = {
  cardId: "CardID",
  front: "Front",
  back: "Back",
  tags: "Tags",
  image: "Images",
  options: "Options",
  source: "Source",
};

function isOldKuroseDeck(deck: Deck): boolean {
  if (deck.version === DEFAULT_DECK_VERSION) return false;
  if (deck.name === LEGACY_DEFAULT_DECK_NAME) return true;

  const nameLooksKurose = /kurose/i.test(deck.name);
  return nameLooksKurose && deck.version !== DEFAULT_DECK_VERSION;
}

function isCurrentDefaultDeck(deck: Deck, lang: "en" | "he"): boolean {
  const expectedName = lang === "he" ? DEFAULT_DECK_NAME_HE : DEFAULT_DECK_NAME_EN;
  return deck.name === expectedName && deck.version === DEFAULT_DECK_VERSION;
}

type ImportedCard = Omit<
  Card,
  "id" | "timesSeen" | "timesAgain" | "timesHard" | "timesGood" | "timesEasy" | "isMistake"
>;

function createDeck(cards: ImportedCard[], name: string, version?: string): Deck {
  return {
    id: nanoid(),
    name,
    version,
    createdAt: Date.now(),
    cards: cards.map((c) => ({
      ...c,
      id: c.cardId || nanoid(),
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

let inFlightLoad: {
  lang: "en" | "he";
  controller: AbortController;
  promise: Promise<void>;
} | null = null;
const LOAD_TIMEOUT_MS = 20_000;

export const useFlash = create<FlashState>((set, get) => ({
  deck: null,
  session: null,
  hydrated: false,
  language: "he",
  loadError: null,
  hydrate: () => {
    const d = loadDeck();
    let language: "en" | "he" = "he";
    if (d && d.name === DEFAULT_DECK_NAME_HE) {
      language = "he";
    } else if (d) {
      language = "en";
    }
    set({ deck: d, hydrated: true, language });
  },
  loadDefaultDeck: async (lang, forceRefresh = false) => {
    if (lang === undefined) {
      const existing = loadDeck();
      if (existing && existing.name === DEFAULT_DECK_NAME_EN) lang = "en";
      else lang = "he";
    }
    const effectiveLang = lang as "en" | "he";

    // Coalesce concurrent loads for the same lang regardless of forceRefresh.
    // A pending non-force load is fine to reuse when a force arrives:
    // its result is fresh enough for the caller that just asked for a refresh.
    if (inFlightLoad && inFlightLoad.lang === effectiveLang && !forceRefresh) {
      return inFlightLoad.promise;
    }
    // If a force refresh arrives while a non-force load is in flight, abort it.
    if (inFlightLoad && inFlightLoad.lang !== effectiveLang) {
      inFlightLoad.controller.abort();
      inFlightLoad = null;
    }
    if (inFlightLoad && forceRefresh) {
      inFlightLoad.controller.abort();
      inFlightLoad = null;
    }

    const existing = loadDeck();
    if (!forceRefresh && existing && isCurrentDefaultDeck(existing, effectiveLang)) {
      clearInteractionCache();
      set({ deck: existing, hydrated: true, language: effectiveLang, loadError: null });
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), LOAD_TIMEOUT_MS);

    const promise = (async () => {
      try {
        let url = effectiveLang === "he" ? DEFAULT_DECK_URL_HE : DEFAULT_DECK_URL_EN;
        const base = import.meta.env.BASE_URL || "/";
        if (url.startsWith("/")) {
          url = base.replace(/\/$/, "") + url;
        }
        const res = await fetch(url, { signal: controller.signal, cache: "no-cache" });
        if (!res.ok) throw new Error(`Could not load default deck: ${url}`);

        const contentType = res.headers.get("content-type");
        if (contentType && contentType.toLowerCase().includes("text/html")) {
          throw new Error(
            "Received HTML instead of TSV. The deck file might be missing or the path is incorrect.",
          );
        }

        const parsed = parseText(await res.text(), { delimiter: "\t" });
        const cards = buildCardsFromParsed(parsed, DEFAULT_MAPPING);
        if (cards.length === 0) throw new Error("No cards found in default deck.");

        const expectedName = effectiveLang === "he" ? DEFAULT_DECK_NAME_HE : DEFAULT_DECK_NAME_EN;
        const freshDeck = createDeck(cards, expectedName, DEFAULT_DECK_VERSION);
        const deck = mergeProgress(freshDeck, loadProgress());
        saveDeck(deck);
        flushSaveDeck();
        clearInteractionCache();
        set({ deck, session: null, hydrated: true, language: effectiveLang, loadError: null });
      } catch (error) {
        const aborted = (error as { name?: string } | null)?.name === "AbortError";
        const msg = aborted
          ? "טעינת החפיסה נקטעה או תמה בזמן. בדוק חיבור אינטרנט ונסה שוב."
          : "לא הצלחתי לטעון את החפיסה. נסה שוב.";
        set({ hydrated: true, loadError: msg });
        if (!aborted) throw error;
      } finally {
        clearTimeout(timeoutId);
        if (inFlightLoad && inFlightLoad.controller === controller) inFlightLoad = null;
      }
    })();

    inFlightLoad = { lang: effectiveLang, controller, promise };
    return promise;
  },

  setDeck: (cards, name) => {
    const deck = createDeck(cards, name);
    saveDeck(deck);
    clearInteractionCache();
    set({ deck });
  },
  resetProgress: () => {
    const { deck } = get();
    if (!deck) return;
    clearProgress();
    const updatedDeck = {
      ...deck,
      cards: deck.cards.map((c) => ({
        ...c,
        timesSeen: 0,
        timesAgain: 0,
        timesHard: 0,
        timesGood: 0,
        timesEasy: 0,
        isMistake: false,
        lastRating: undefined,
      })),
    };
    saveDeck(updatedDeck);
    flushSaveDeck();
    set({ deck: updatedDeck, session: null });
  },
  resetDeck: () => {
    clearDeck();
    clearInteractionCache();
    set({ deck: null, session: null });
  },

  startSession: ({ cardIds, mode, shuffle, description }) => {
    const deck = get().deck;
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
