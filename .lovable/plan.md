# דוח בדיקת קוד — באגי טעינה בפרויקט (Read-only)

בדיקה מקצה־לקצה של נתיבי הטעינה: store, routes, SSR, נכסים סטטיים, localStorage, race conditions. הממצאים מסומנים לפי חומרה. **לא בוצע שינוי קוד.**

---

## Critical (יגרמו לקריסה / איבוד נתונים)

### C1. `require()` בתוך קוד לקוח — קריסה מיידית בלחיצה על "איפוס זיכרון"
`src/lib/flashcards/store.ts:189`
```ts
resetProgress: () => {
  ...
  require('./storage').saveDeck(updatedDeck);   // ❌ ReferenceError בדפדפן
}
```
`require` לא קיים ב-ESM של Vite. הלחיצה תזרוק `ReferenceError: require is not defined`, ההתקדמות תתאפס ב-state בזיכרון בלבד, אבל localStorage לא ייכתב, וההתקדמות "המאופסת" תחזור בטעינה הבאה. `saveDeck` כבר מיובא ב-import הראשי — פשוט קריאה ישירה.

### C2. Cache של `deriveQuestionInteraction` מזוהם בין שפות
`src/lib/flashcards/practiceMode.ts:181` — `interactionCache` הוא Map ברמת מודול לפי `card.id`. `card.id` נגזר מ-`cardId` שבקובץ ה-TSV → **זהה בין דק HE ל-EN**. כשמחליפים שפה עם `loadDefaultDeck("en"/"he", true)`, `back` והאפשרויות משתנים, אבל האינטראקציה (mcq/options/matching) נשלפת מהמטמון של השפה הקודמת → תשובות נכונות שגויות/עיצוב שגוי. אין ניקוי cache ב-`loadDefaultDeck`, ולא ב-`resetDeck`.

### C3. Race condition בטעינת הדק הראשונית
`src/routes/index.tsx:19-22` יורה `loadDefaultDeck()` ברמת המודול, ובמקביל `useEffect` (שורה 67) יורה שוב אם `!hydrated`. תחת React StrictMode ה-effect רץ פעמיים. `loadDefaultDeck` אינו idempotent:
* אין דגל "fetch in-flight" 
* אין AbortController
* שניים-שלושה `fetch` מקבילים על 500KB, שני `parseText` מקבילים, כל אחד קורא ל-`set({deck})` — הזוכה האחרון קובע, ההתקדמות שהצליחה להיטען מ-localStorage באמצע יכולה להידרס.

יש גם `results.tsx:31` ו-`quiz.tsx:39` ו-`quiz-mobile.tsx:45` שכולם קוראים ל-`loadDefaultDeck()` — deep-link ל-`/quiz` יכניס טעינה כפולה נוספת.

---

## High (טעינה איטית / התנהגות שגויה נראית למשתמש)

### H1. `<link rel="preload">` מצביע על קובץ שלא קיים בפועל
`src/routes/index.tsx:45`
```
href: "/decks/study_mate_kurose_merged_he_clean.tsv"
```
אבל `store.ts:55` טוען `study_mate_kurose_merged_he_clean_with_exams.tsv`. הדפדפן מוריד 437KB לחינם ומתריע ב-console:
> `The resource ... was preloaded using link preload but not used within a few seconds.`

הקובץ שבאמת נטען לא מקבל preload → הטעינה איטית כמו לפני האופטימיזציה.

### H2. `crossOrigin="anonymous"` שובר את שיתוף ה-preload גם אחרי תיקון הנתיב
`fetch(url)` ב-`store.ts:164` לא מציין `mode`/`credentials`. הדפדפן דורש **זהות מלאה** בין תכונות ה-preload לתכונות ה-fetch — preload עם crossOrigin לא ישותף עם fetch רגיל. Same-origin לא צריך crossOrigin.

### H3. Preload לא מותאם לשפה
תמיד preload את הקובץ העברי, גם למשתמשי EN. משתמש EN מוריד ~437KB מיותרים לפני שהוא רואה משהו.

### H4. `BASE_URL` prepend חסר ב-preload
`store.ts` עושה `base + url`, ה-preload לא. פריסה תחת subpath (למשל `deck-bright.lovable.app/app`) → ה-preload נשבר לחלוטין ו-cache mismatch עם ה-fetch.

### H5. `hydrate()` הוגדר, אף אחד לא קורא לו
`store.ts:141` — הפונקציה שמזהה שפה מהדק השמור לא מופעלת. `language` תמיד נשאר "he" בטעינה הראשונה גם אם השמור הוא EN, ואז ה-`useEffect` יריץ `loadDefaultDeck("he", ...)` שיזהה שהדק ה-EN השמור אינו "current" ויעשה fetch מחדש → refetch מיותר של 447KB בכל refresh של משתמש EN.

### H6. `saveDeck` עם debounce 500ms → אובדן התקדמות
`storage.ts:19-25` — כל `rate()` דוחה כתיבה ב-500ms. אם המשתמש מדרג ואז מרענן/סוגר טאב תוך פחות מ-500ms, הדירוג לא נשמר. אין `flush()` על `beforeunload`.

---

## Medium (רגרסיה אפשרית, מתחבא)

### M1. שכבת "auto-repair" אילמת
`index.tsx:106-113` — אם `availableChapters.length === 0` (למשל TSV פגום), הקוד יורה `loadDefaultDeck(..., true)` פעם אחת, ואז שקט מוחלט. המשתמש רואה "טוען פרקים…" לנצח, בלי הודעת שגיאה, בלי retry. `repairedDeckWithoutChapters` מונע לולאה אבל גם מונע התאוששות אם ה-refetch השני נכשל בעצמו.

### M2. `fetch` בלי timeout, בלי retry, בלי `AbortController`
`store.ts:164` — רשת איטית/כשל → הבטחת ההבטחה תלויה עד ש-TCP נכנע. שום מסך שגיאה. Component unmount → set() עדיין מופעל (harmless בגלל zustand גלובלי, אבל rethrow אחרי unmount → unhandled rejection).

### M3. `useEffect` deps באחזקת state שגויות ב-quiz.tsx / quiz-mobile.tsx
`quiz.tsx:38-40` ו-`quiz-mobile.tsx:44-46`:
```ts
useEffect(() => { if (!hydrated) loadDefaultDeck().catch(console.error); }, [hydrated, loadDefaultDeck]);
```
`loadDefaultDeck` בזוסטנד יציב (reference cache), אבל ה-effect נכנס גם ב-StrictMode → race נוסף בכניסה ישירה ל-URL של `/quiz`. אין `if (session)` guard שיוצא מוקדם.

### M4. Deep link ל-`/quiz` בלי session — flash של null
`quiz.tsx:75` (`if (!session || !card) return null;`) → אחרי הידרציה הראשונית `session` תמיד null → מסך לבן לפחות פריים אחד לפני `navigate({to:"/"})`. הפתרון הנכון: `beforeLoad` ברמת ה-route שעושה `redirect`.

### M5. `/deck` route משתמש ב-`useEffect` לניווט
`src/routes/deck.tsx` — עדיף `beforeLoad: () => { throw redirect({to:'/'}) }` שנמנע מרנדור בכלל. כרגע יש mount+effect+navigate, גורם ל-flash של דף ריק אם מגיעים מ-deep link.

### M6. `useEffect(() => setSelectedChapters(...))` בשורה 76 לא מגיב לשינוי שפה
אחרי `loadDefaultDeck("en"/"he", true)` הדק מתחלף אבל `selectedChapters` נשאר עם המספרים מהדק הקודם. אם הפרקים בדק החדש שונים — הבחירה שגויה בשקט. הבדיקה `if (prev.length > 0) return prev;` מונעת reset.

### M7. `clearDeck()` מוחק מפתח `defaultDeckLoaded.v2` שלא בשימוש
`storage.ts:29` — dead code, לא באג פעיל אבל מבלבל.

### M8. `renderErrorPage` נקרא במקום אחד בלבד ב-SSR wrapper
`server.ts:22` — Fine, אבל `error-page.ts` לא מוצג ברשימת הקבצים המצוטטת; אם הוא באמת קיים ומכיל imports של קוד אפליקציה — מפר את החוקים של `tanstack-ssr-error-handling`. יש לוודא שהוא dependency-free.

---

## Low (ניקיון / SEO / קוסמטי)

* **L1.** `__root.tsx:94` — og:image מצביע ל-URL תצוגה מקדימה של Lovable (`id-preview-...`). דומיין תצוגה־מקדימה אינו יציב, יש להחליף לתמונה יציבה או להסיר.
* **L2.** `__root.tsx:91-93` — כפילות של `description` / `og:description` / `twitter:description` (עברית ואז אנגלית). האנגלית תגבר → ה-SEO בעברית שנכתב למעלה נמחק בפועל.
* **L3.** `i18n.ts` — יש רק מילון עברית, אבל UI מציג כפתור החלפת שפה (בעבר) והחנות עדיין תומכת ב-`language: "en"`. תוצאות/כותרות באנגלית לא מתורגמות.
* **L4.** `Header.tsx:19` — הטקסט "220 שאלות" הוסר, אבל כשאין deck מוצג "תרגול Kurose" (hardcoded HE) — לא בעיה, ראוי לציון.
* **L5.** `store.ts:47-50` `insertAt` מייצר מערך חדש בכל דירוג — O(n) פר rate. לא באג, אבל 220 כרטיסים * מספר סבבים = OK.

---

## מה **אין** באג (בדקתי)

* SSR שלד `__root.tsx` תקין, `<Outlet/>` קיים, `HeadContent`+`Scripts` מסודרים.
* `useLangBootstrap` בתוך `useEffect` — לא מפעיל side effect בזמן רנדר.
* אין imports למודולים לא קיימים.
* `parseText` מטפל ב-BOM ומזהה header כמצופה.
* `queue` insertion ב-`rate` תקין לוגית.

---

## סדר עדיפויות מומלץ לתיקון (אם תאשר)

1. **C1** — החלפת `require` בקריאה ישירה (5 שניות; מונע קריסה).
2. **C2** — ניקוי `interactionCache` ב-`loadDefaultDeck` (מונע תשובות שגויות אחרי החלפת שפה).
3. **C3 + M3** — הוספת guard "in-flight promise" ב-`loadDefaultDeck` (מבטל race + חצי מהטעינות הכפולות).
4. **H1 + H4** — יישור נתיב ה-preload לקובץ שבאמת נטען, כולל BASE_URL, בלי crossOrigin.
5. **H5** — קריאה ל-`hydrate()` פעם אחת ברמת ה-store לפני `loadDefaultDeck`, לזיהוי שפה.
6. **H6** — flush של `saveDeck` על `visibilitychange`/`pagehide`.
7. **M1** — הצגת שגיאה + כפתור ניסיון-חוזר אם ה-repair נכשל.
8. **M4 + M5** — העברת redirects ל-`beforeLoad`.
9. **L1 / L2** — ניקוי metadata.

אשר איזה חלקים לתקן ואטפל בהם. אם רוצה שאתקן את הכל בבת אחת — כתוב "תקן הכל לפי הסדר".
