import type { Deck, SessionResult } from "./types";

const DECK_KEY = "flashcards.deck.v2";
const SESSION_KEY = "flashcards.lastSession.v2";
const DEFAULT_DECK_LOADED_KEY = "defaultDeckLoaded.v2";

export function loadDeck(): Deck | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(DECK_KEY);
    return raw ? (JSON.parse(raw) as Deck) : null;
  } catch {
    return null;
  }
}

let saveTimeout: any;
export function saveDeck(deck: Deck) {
  if (typeof window === "undefined") return;
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    localStorage.setItem(DECK_KEY, JSON.stringify(deck));
  }, 500);
}

export function clearDeck() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(DECK_KEY);
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(DEFAULT_DECK_LOADED_KEY);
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
  localStorage.setItem(SESSION_KEY, JSON.stringify(s));
}
