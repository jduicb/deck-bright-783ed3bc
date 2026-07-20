import type { Deck, SessionResult } from "./types";

const DECK_KEY = "flashcards.deck.v2";
const SESSION_KEY = "flashcards.lastSession.v2";
const PROGRESS_KEY = "flashcards.progress.v1";

export type CardProgress = {
  timesSeen: number;
  timesAgain: number;
  timesHard: number;
  timesGood: number;
  timesEasy: number;
  isMistake: boolean;
};

export function loadProgress(): Record<string, CardProgress> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PROGRESS_KEY);
}

export function extractProgress(deck: Deck): Record<string, CardProgress> {
  const progress: Record<string, CardProgress> = {};
  for (const c of deck.cards) {
    if (c.timesSeen > 0 || c.isMistake) {
      progress[c.id] = {
        timesSeen: c.timesSeen,
        timesAgain: c.timesAgain,
        timesHard: c.timesHard,
        timesGood: c.timesGood,
        timesEasy: c.timesEasy,
        isMistake: c.isMistake,
      };
    }
  }
  return progress;
}

export function mergeProgress(deck: Deck, progress: Record<string, CardProgress>): Deck {
  for (const c of deck.cards) {
    const p = progress[c.id];
    if (p) {
      c.timesSeen = p.timesSeen ?? 0;
      c.timesAgain = p.timesAgain ?? 0;
      c.timesHard = p.timesHard ?? 0;
      c.timesGood = p.timesGood ?? 0;
      c.timesEasy = p.timesEasy ?? 0;
      c.isMistake = p.isMistake ?? false;
    }
  }
  return deck;
}

export function loadDeck(): Deck | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(DECK_KEY);
    return raw ? (JSON.parse(raw) as Deck) : null;
  } catch {
    return null;
  }
}

let saveTimeout: ReturnType<typeof setTimeout> | undefined;
let pendingDeck: Deck | null = null;

function writePendingDeck() {
  if (!pendingDeck) return;
  try {
    localStorage.setItem(DECK_KEY, JSON.stringify(pendingDeck));

    // Also save global progress
    const currentProgress = loadProgress();
    const newProgress = extractProgress(pendingDeck);
    const mergedProgress: Record<string, CardProgress> = { ...currentProgress, ...newProgress };
    for (const c of pendingDeck.cards) if (!newProgress[c.id]) delete mergedProgress[c.id];
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(mergedProgress));
  } catch (err) {
    console.error("saveDeck failed", err);
    if (err instanceof DOMException && (err.name === "QuotaExceededError" || err.code === 22)) {
      console.warn(
        "LocalStorage quota exceeded! Attempting to free space by clearing session data...",
      );
      localStorage.removeItem(SESSION_KEY);
      try {
        localStorage.setItem(DECK_KEY, JSON.stringify(pendingDeck));
      } catch (err2) {
        console.error("saveDeck completely failed, device storage is full", err2);
        alert(
          "אחסון הדפדפן מלא! לא ניתן לשמור את ההתקדמות. כדאי לנקות נתוני גלישה או למחוק חפיסות ישנות.",
        );
      }
    }
  }
  pendingDeck = null;
  saveTimeout = undefined;
}

export function saveDeck(deck: Deck) {
  if (typeof window === "undefined") return;
  pendingDeck = deck;
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(writePendingDeck, 500);
}

export function flushSaveDeck() {
  if (typeof window === "undefined") return;
  if (saveTimeout) {
    clearTimeout(saveTimeout);
    saveTimeout = undefined;
  }
  writePendingDeck();
}

// Persist any pending write before the page unloads so a rating done
// within the 500ms debounce window is never lost.
if (typeof window !== "undefined") {
  const flush = () => flushSaveDeck();
  window.addEventListener("pagehide", flush);
  window.addEventListener("beforeunload", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
}

export function clearDeck() {
  if (typeof window === "undefined") return;
  if (saveTimeout) {
    clearTimeout(saveTimeout);
    saveTimeout = undefined;
  }
  pendingDeck = null;
  localStorage.removeItem(DECK_KEY);
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(PROGRESS_KEY);
}

export function loadLastSession(): SessionResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SessionResult) : null;
  } catch {
    return null;
  }
}

export function saveLastSession(s: SessionResult) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  } catch (err) {
    console.error("saveLastSession failed", err);
  }
}
