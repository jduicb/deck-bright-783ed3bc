import { create } from "zustand";
import { useEffect } from "react";

export type Lang = "en" | "he";

type I18nState = {
  lang: Lang;
  setLang: (l: Lang) => void;
};

const STORAGE_KEY = "flashcards.lang.v2";

function initial(): Lang {
  if (typeof window === "undefined") return "he";
  const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
  if (saved === "en" || saved === "he") return saved;
  return "he";
}

export const useI18n = create<I18nState>((set) => ({
  lang: "he",
  setLang: (l) => {
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, l);
    set({ lang: l });
  },
}));

export function useLangBootstrap() {
  const lang = useI18n((s) => s.lang);
  const setLang = useI18n((s) => s.setLang);
  useEffect(() => {
    setLang(initial());
  }, [setLang]);
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  }, [lang]);
}

type Dict = Record<string, string | ((...args: string[]) => string)>;

const en: Dict = {
  appName: "Recall",
  cards: "cards",
  card: "card",
  deck: "Deck",
  newDeck: "New deck",
  confirmReset: "Discard current deck and start over?",

  // upload
  uploadTitle: "Turn a spreadsheet into flashcards",
  uploadSubtitle:
    "Upload a CSV or TSV. Each row becomes one card. Everything stays in your browser.",
  savedDeck: "You have a saved deck",
  continue: "Continue",
  chooseFile: "Choose a CSV or TSV file",
  fileHint: "Comma- or tab-separated. Up to ~10MB.",
  exampleFormat: "Example format",
  preview: "Preview",
  rowsDetected: "rows detected · delimiter:",
  tab: "tab",
  columnMapping: "Column mapping",
  question: "Question / Front *",
  answer: "Answer / Back *",
  image: "Image",
  tags: "Tags",
  difficulty: "Difficulty",
  priority: "Priority",
  none: "— None —",
  selectColumn: "Select column",
  cancel: "Cancel",
  createDeck: "Create deck",
  errOneCol: "This file has only one column. A flashcard needs both a question and an answer.",
  errReadFile: "Could not read file.",
  errChooseCols: "Please choose which columns hold the question and the answer.",
  errSameCol: "Question and answer must be different columns.",
  errNoRows: "No valid rows found. Each card needs both a question and an answer.",

  // deck
  noDeck: "No deck yet",
  noDeckSub: "Upload a CSV or TSV to get started.",
  uploadFile: "Upload a file",
  deckMeta: (cards: string, tags: string, mistakes: string) =>
    `${cards} cards · ${tags} tags · ${mistakes} marked as mistake`,
  clear: "Clear",
  any: "Any",
  studyMode: "Study mode",
  modeFlashcard: "Flashcard",
  modeFlashcardSub: "Think it, reveal, rate.",
  modeWritten: "Written",
  modeWrittenSub: "Type, reveal, self-grade.",
  shuffle: "Shuffle",
  studyN: "Study",
  studyMistakes: "Study mistakes",
  uploadDifferent: "Upload a different file",
  allCards: "All cards",
  mistakes: "Mistakes",

  // quiz
  endSession: "End session",
  showAnswer: "Show answer",
  skip: "Skip",
  typeAnswer: "Type your answer…",
  yourAnswer: "Your answer",
  answerLabel: "Answer",
  again: "Again",
  hard: "Hard",
  good: "Good",
  easy: "Easy",
  hintAgain: "< 1m",
  hintHard: "later",
  hintGood: "end",
  hintEasy: "done",

  // results
  sessionComplete: "Session complete",
  studied: "studied",
  successRate: "success rate",
  weakestTags: "Weakest tags",
  miss: "miss",
  misses: "misses",
  missedCards: "Missed cards",
  practiceMistakes: "Practice mistakes",
  newSession: "New session",
  backToDeck: "Back to deck",
  noRecent: "No recent session.",
};

const he: Dict = {
  appName: "ריקול",
  cards: "כרטיסים",
  card: "כרטיס",
  deck: "חפיסה",
  newDeck: "חפיסה חדשה",
  confirmReset: "למחוק את החפיסה הנוכחית ולהתחיל מחדש?",

  uploadTitle: "הפכו גיליון לכרטיסיות לימוד",
  uploadSubtitle: "העלו קובץ CSV או TSV. כל שורה הופכת לכרטיס. הכול נשמר אצלכם בדפדפן.",
  savedDeck: "יש לכם חפיסה שמורה",
  continue: "המשך",
  chooseFile: "בחרו קובץ CSV או TSV",
  fileHint: "מופרד בפסיקים או טאבים. עד כ-10MB.",
  exampleFormat: "פורמט לדוגמה",
  preview: "תצוגה מקדימה",
  rowsDetected: "שורות זוהו · מפריד:",
  tab: "טאב",
  columnMapping: "מיפוי עמודות",
  question: "שאלה / חזית *",
  answer: "תשובה / גב *",
  image: "תמונה",
  tags: "תגיות",
  difficulty: "קושי",
  priority: "עדיפות",
  none: "— ללא —",
  selectColumn: "בחרו עמודה",
  cancel: "ביטול",
  createDeck: "צרו חפיסה",
  errOneCol: "בקובץ יש רק עמודה אחת. כרטיס חייב גם שאלה וגם תשובה.",
  errReadFile: "לא ניתן לקרוא את הקובץ.",
  errChooseCols: "בחרו אילו עמודות מכילות את השאלה ואת התשובה.",
  errSameCol: "השאלה והתשובה חייבות להיות בעמודות שונות.",
  errNoRows: "לא נמצאו שורות תקינות. כל כרטיס חייב שאלה ותשובה.",

  noDeck: "אין חפיסה עדיין",
  noDeckSub: "העלו קובץ CSV או TSV כדי להתחיל.",
  uploadFile: "העלאת קובץ",
  deckMeta: (cards: string, tags: string, mistakes: string) =>
    `${cards} כרטיסים · ${tags} תגיות · ${mistakes} סומנו כטעות`,
  clear: "נקה",
  any: "הכול",
  studyMode: "מצב לימוד",
  modeFlashcard: "כרטיסייה",
  modeFlashcardSub: "חשבו, חשפו, דרגו.",
  modeWritten: "כתיבה",
  modeWrittenSub: "כתבו, חשפו, דרגו עצמכם.",
  shuffle: "ערבב",
  studyN: "ללמוד",
  studyMistakes: "ללמוד טעויות",
  uploadDifferent: "העלאת קובץ אחר",
  allCards: "כל הכרטיסים",
  mistakes: "טעויות",

  endSession: "סיים מפגש",
  showAnswer: "הצג תשובה",
  skip: "דלג",
  typeAnswer: "כתבו את התשובה…",
  yourAnswer: "התשובה שלכם",
  answerLabel: "תשובה",
  again: "שוב",
  hard: "קשה",
  good: "טוב",
  easy: "קל",
  hintAgain: "< דקה",
  hintHard: "מאוחר יותר",
  hintGood: "סוף",
  hintEasy: "סיום",

  sessionComplete: "המפגש הסתיים",
  studied: "נלמדו",
  successRate: "אחוז הצלחה",
  weakestTags: "תגיות חלשות",
  miss: "טעות",
  misses: "טעויות",
  missedCards: "כרטיסים שפוספסו",
  practiceMistakes: "תרגול טעויות",
  newSession: "מפגש חדש",
  backToDeck: "חזרה לחפיסה",
  noRecent: "אין מפגש אחרון.",
};

const dicts = { en, he };

export function useT() {
  const lang = useI18n((s) => s.lang);
  const dict = dicts[lang];
  function t(key: keyof typeof en, ...args: string[]): string {
    const v = (dict as Dict)[key] ?? (en as Dict)[key] ?? String(key);
    if (typeof v === "function") return (v as (...a: string[]) => string)(...args);
    return v as string;
  }
  return { t, lang };
}
