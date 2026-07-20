import { useEffect } from "react";
import { useFlash } from "@/lib/flashcards/store";

type Dict = Record<string, string | ((...args: string[]) => string)>;

const he = {
  appName: "ריקול",
  cards: "כרטיסים",
  card: "כרטיס",
  deck: "חפיסה",
  newDeck: "חפיסה חדשה",
  confirmReset: "למחוק את החפיסה הנוכחית ולהתחיל מחדש?",

  uploadTitle: "הפכו גיליון לכרטיסיות לימוד",
  uploadSubtitle:
    "העלו קובץ CSV או TSV. כל שורה תהפוך לכרטיס. הכל נשמר אצלכם בדפדפן.",
  savedDeck: "יש לכם חפיסה שמורה",
  continue: "המשך",
  chooseFile: "בחרו קובץ CSV או TSV",
  fileHint: "מופרד בפסיקים או בטאבים. עד כ-10MB.",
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
  errOneCol: "בקובץ יש רק עמודה אחת. כרטיס צריך גם שאלה וגם תשובה.",
  errReadFile: "לא ניתן לקרוא את הקובץ.",
  errChooseCols: "בחרו אילו עמודות מכילות את השאלה ואת התשובה.",
  errSameCol: "השאלה והתשובה חייבות להיות בעמודות שונות.",
  errNoRows: "לא נמצאו שורות תקינות. כל כרטיס צריך שאלה ותשובה.",

  noDeck: "אין חפיסה עדיין",
  noDeckSub: "העלו קובץ CSV או TSV כדי להתחיל.",
  uploadFile: "העלאת קובץ",
  deckMeta: (cards: string, tags: string, mistakes: string) =>
    `${cards} כרטיסים · ${tags} תגיות · ${mistakes} סומנו כטעויות`,
  clear: "נקה",
  any: "הכל",
  studyMode: "מצב לימוד",
  modeFlashcard: "כרטיסיות",
  modeFlashcardSub: "חושבים, חושפים, מדרגים.",
  modeWritten: "כתיבה",
  modeWrittenSub: "כותבים, חושפים, ומדרגים בעצמכם.",
  shuffle: "ערבוב",
  studyN: "למדו",
  studyMistakes: "למדו טעויות",
  uploadDifferent: "העלאת קובץ אחר",
  allCards: "כל הכרטיסים",
  mistakes: "טעויות",

  endSession: "סיים מפגש",
  showAnswer: "הצג תשובה",
  skip: "דלג",
  typeAnswer: "כתבו את התשובה...",
  yourAnswer: "התשובה שלכם",
  answerLabel: "תשובה",
  again: "שוב",
  hard: "קשה",
  good: "טוב",
  easy: "קל",
  hintAgain: "< דקה",
  hintHard: "אחר כך",
  hintGood: "בסוף",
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
} satisfies Dict;

export function useLangBootstrap() {
  const language = useFlash((s) => s.language);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const dir = language === "he" ? "rtl" : "ltr";
    const root = document.documentElement;
    if (root.lang !== language) root.lang = language;
    if (root.dir !== dir) root.dir = dir;
  }, [language]);
}


export function useT() {
  function t(key: keyof typeof he, ...args: string[]): string {
    const v = he[key];
    if (typeof v === "function") return (v as (...a: string[]) => string)(...args);
    return v;
  }
  return { t, lang: "he" as const };
}

