# דוח ביקורת קוד — אין שינויי קוד

בדיקה מקצה-לקצה של הפרויקט לאחר התיקונים האחרונים. הבעיות מדורגות Critical / High / Medium / Low. כל פריט כולל קובץ:שורה, תרחיש שחזור, שורש הבעיה ותיקון מומלץ.

## Critical

### C1 — לולאת רינדור אינסופית ב-`/` כשה־deck לא כולל פרקים

- **קובץ:** `src/routes/index.tsx:84-118`
- **תרחיש:** משתמש עם `localStorage` שכולל deck מסונכרן־שם־נכון (`isCurrentDefaultDeck === true`) אבל שהקלפים שלו לא מייצרים אף `chapter` (למשל אחרי שינוי רגקס). אז `availableChapters` ריק, ה־useEffect ב־84 מריץ `setSelectedChapters([])`, ה־useEffect ב־111 מריץ `loadDefaultDeck(language, true)` פעם אחת בזכות `repairedDeckWithoutChapters`, אבל ה־deck החדש מקבל `deck.id` חדש → useEffect 84 מריץ שוב `setSelectedChapters([])` → העמוד עדיין ריק → החזרה מהחיפוש: אם fetch נכשל או TSV הפעם עדיין לא מייצר chapters, ה־deck קיים אבל `availableChapters.length===0` והכפתור נשאר `disabled="טוען פרקים..."` לצמיתות בלי כל שגיאה למשתמש (`repairedDeckWithoutChapters` כבר `true`).
- **שורש:** ה־useEffect ב־84 תלוי ב־`deck?.id`, נדרסת בכל טעינה מחדש, מוחקת בחירת פרקים גם אם המשתמש בחר ידנית — ובמסלול "אין פרקים" הוא לא מציג שגיאה, רק תווית טעינה נצחית.
- **תיקון:** להוסיף fallback ברור: אם אחרי `loadDefaultDeck(..., true)` עדיין `availableChapters.length===0` — להציג הודעת שגיאה ("לא זוהו פרקים בקובץ. נסה 'רענן נתונים'"), ולא להשאיר כפתור disabled. בנוסף, ה־useEffect ב־84 צריך לרוץ רק פעם אחת פר `deck.id` שהוא באמת חדש (הוא כן כזה היום), אבל לא לדרוס בחירה של המשתמש: אם ההבדל היחיד הוא רענון של אותו deck, לשמור את `selectedChapters` הקודמים שהם עדיין תקפים.

### C2 — ב־`/quiz` ו־`/quiz-mobile` המסך "תקוע ריק" ל-EN

- **קובץ:** `src/routes/quiz.tsx:38-44` (ואותו קוד ב־`quiz-mobile.tsx:44-50`)
- **תרחיש:** משתמש עם `localStorage` ריק פותח deep-link ישיר ל־`/quiz`. `hydrated===false`, useEffect קורא `loadDefaultDeck()`. אחרי הצלחה `hydrated===true` אבל `session===null` → useEffect שני עושה `navigate({ to: "/" })`. עד כאן טוב, **אבל** אם `loadDefaultDeck` נכשל (fetch timeout, offline, קובץ חסר), הוא כן מגדיר `hydrated=true` (store.ts:201), ה־redirect ל־`/` יתבצע ושם ה־`loadDefaultDeck` יורץ שוב ויכשל שוב ללא הודעה כי `loadError` מוצג רק בהצלחת הידרציה עם אפס פרקים.
- **שורש:** `return null` שורה 75 של `quiz.tsx` בלי מצב טעינה — ואם `hydrated=false` לנצח (fetch תקוע מבלי לפוג — אין AbortController או timeout ב־store), המסך נשאר לבן לגמרי בלי אף אינדיקציה.
- **תיקון:** להוסיף fallback UI (`return <LoadingSpinner />` או שלד) כשה־`hydrated=false || (!session && !error)`; להוסיף `AbortController + timeout` ב־`loadDefaultDeck` (למשל 20s), ולזרוק שגיאה ברורה. ב־`quiz.tsx` להציג את השגיאה במקום מסך ריק.

### C3 — טעינה כפולה של deck גדול (~500KB) בבניית preview / SSR

- **קובץ:** `src/routes/index.tsx:16-22` יחד עם `useEffect` ב־73-79
- **תרחיש:** בטעינה ראשונה מודול־scope מפעיל `loadDefaultDeck()` מיד. ה־`inFlightLoad` guard ב־`store.ts:169` מונע כפילות. אבל ה־useEffect ב־73 בודק `if (hydrated) return` — כשה־promise עדיין ב־flight `hydrated=false`, אז ה־useEffect כן קורא ל־`loadDefaultDeck()` שוב, כן נופל ל־guard וממתין לאותו promise. **תיקון החלקי עובד** — אבל ב־StrictMode ה־useEffect רץ פעמיים במהירות; שני הקריאות מקבלות את אותו promise ⇒ אין fetch כפול, טוב.  
  אולם: אם המשתמש לוחץ "רענן נתונים" (`loadDefaultDeck(language, true)`) בזמן שכבר יש in-flight רגיל (`false`), ה־key שונה (`he:1` vs `he:0`) — שני fetches מקבילים ל-500KB רצים ומדרסים אחד את השני; מי שיסיים אחרון קובע.
- **שורש:** ה־`inFlightLoad` מפתח כולל `forceRefresh` — כפילות רק כשה־force זהה. Race בין load רגיל ל־force מתאפשרת.
- **תיקון:** להתחשב ב־in-flight _לכל_ השפה בלי קשר ל־force: אם יש in-flight עם key שונה, לבטל אותו (עם AbortController) לפני שמתחילים את החדש; לחלופין, לחכות ל־in-flight הקיים ואז להתעלם אם התוצאה שכבר הגיעה מספקת.

## High

### H1 — `endSession` לא שומר תוצאה כשלא נשארו קלפים

- **קובץ:** `src/lib/flashcards/store.ts:323-330`
- **תרחיש:** משתמש דירג את הקלף האחרון בסבב ואז לחץ "סיים תרגול" (במקום להיות מנווט אוטומטית ל־`/results`). `rate()` כבר החזיר null במקרה קצה נדיר; `endSession` בונה `result` לפי `session` שקיים — טוב. אבל אם ה־UI קורא ל־`handleEnd` אחרי ש־`rate` כבר עשה `set({ session: newSession })` עם `queue=[]` ו־`nextId=null` והחזיר `result` — לא ניווט: ראה `quiz.tsx:85-88` — אם `rate` החזיר result, מנווט. תקין. **אבל** ב־`quiz.tsx:90-94` `handleEnd` אחרי `session===null` (ראה שורה 75 `return null`) — לא רלוונטי. הבעיה: קריאה ל־`endSession` כשה־session כבר ריק (`session===null`) מחזירה `null`, `quiz.tsx:92-93` מנווט ל־`/` — טוב. סוגיה קטנה: `endSession` לא קורא ל־`flushSaveDeck()`, כך שקלף שדורג בדיוק לפני הסיום עלול לא להיכתב אם המשתמש סוגר טאב תוך 500ms (יש event listener ב־storage אז מכוסה — טוב).
- **שורש:** לא באג ממשי; **הערה בלבד**. שים לב שאם `saveLastSession` נכשל (localStorage מלא), אין דיווח למשתמש.
- **תיקון:** לעטוף `saveLastSession` ב־try/catch עם התראה למשתמש שההיסטוריה לא נשמרה.

### H2 — פוטנציאל SSR mismatch ב־`<html dir="rtl">`

- **קובץ:** `src/routes/__root.tsx:107-118`
- **תרחיש:** משתמש EN טוען את האתר. `RootShell` מרנדר `dir="rtl" lang="he"` ב־SSR. אין `useLangBootstrap` שיעדכן; `i18n.ts:88-93` הפונקציה קיימת אבל אף אחד לא קורא לה (בדיקה: `rg useLangBootstrap` יראה שאין consumer). למשתמש EN — כל הכיוונים מתהפכים לצמיתות.
- **שורש:** ה־HTML shell hard-coded לעברית; `language` ב־store כן מזוהה, אבל לא מוזרם לאלמנט ה־`<html>`.
- **תיקון:** לקרוא ל־`useLangBootstrap` שקורא את `useFlash(s => s.language)` ומעדכן `document.documentElement.lang/dir` ב־useEffect, וב־`RootShell` להשאיר עברית כברירת מחדל (SSR) — יסונכרן אחרי הידרציה.

### H3 — `resetProgress` לא סוגר את הסשן הפעיל

- **קובץ:** `src/lib/flashcards/store.ts:217-224`
- **תרחיש:** משתמש באמצע `/quiz` פותח את דף הבית בטאב אחר ולוחץ "איפוס זיכרון". ה־`deck` מתאפס, אבל ה־`session` בטאב הפעיל עדיין מצביע על `currentId` שקיים בקלפים החדשים (אותם ids — אז זה יעבוד), אבל `timesSeen` וכו' של קלף אחר קפצו לאפס בעוד הסטטיסטיקה של הסשן ממשיכה — הדירוג הבא של אותו קלף יתחיל לצבור מ־0 כאילו זה קלף חדש. אמנם `set({ deck: updatedDeck, session: null })` שם — כן, מאפס סשן. אז זה בסדר בטאב הנוכחי, אבל **טאבים אחרים** לא רואים את השינוי (אין `storage` event listener). זה יגרום ל־deck חלקית לא-סינק בין טאבים.
- **שורש:** אין סנכרון בין טאבים דרך `storage` event.
- **תיקון:** להוסיף `window.addEventListener("storage", ...)` ב־`storage.ts` שקורא ל־`useFlash.getState().hydrate()` כשה־`DECK_KEY` השתנה.

### H4 — פוטנציאל stale-closure ב־useEffect של index.tsx repair

- **קובץ:** `src/routes/index.tsx:111-118`
- **תרחיש:** המשתמש עובר שפה, אחר-כך שוב עובר לפני שהראשון הסתיים. `repairedDeckWithoutChapters` הופך `true` פעם אחת בלבד; אם החזרה מ־language switch מייצרת deck חדש בלי chapters (רגרסיה עתידית) — ה־repair לא ירוץ שוב.
- **שורש:** ה־flag `repairedDeckWithoutChapters` הוא state בקומפוננטה, לא מתאפס ב־language change.
- **תיקון:** להפוך אותו ל־ref לפי `deck.id` (Map), או לאפס אותו ב־useEffect שתלוי ב־`deck.id`.

### H5 — Popover עם `disabled` ב־trigger גורם להצגת "טוען פרקים..." בפעם ראשונה אבל אין fallback אם fetch נכשל

- **קובץ:** `src/routes/index.tsx:279-291`
- **תרחיש:** רשת איטית / offline; `loadDefaultDeck()` נזרק. Popover trigger נשאר `disabled`. `loadError` מוצג כן ב־380, אז OK; אבל ה־button "התחל תרגול" נשאר disabled בגלל `!deck` וזה לא ברור למשתמש שהמצב הוא שגיאה ולא טעינה.
- **שורש:** אין state ברור של "שגיאה" — רק "מטען לצמיתות".
- **תיקון:** כשיש `loadError`, להחליף את ה־trigger בכפתור "נסה שוב" שקורא ל־`loadDefaultDeck(language, true)`.

### H6 — `deriveQuestionInteraction` cache לא נוקה כשמייבאים deck ידני

- **קובץ:** `src/lib/flashcards/store.ts:211-215` — קורא ל־`clearInteractionCache()`. **תוקן**, לא באג. מוסר.

### H7 — `quiz.tsx:38-40` — `loadDefaultDeck` ללא בדיקת `deck` קיים יגרום ל־refetch אחרי איפוס

- **קובץ:** `src/routes/quiz.tsx:38-44`, `quiz-mobile.tsx:44-50`, `results.tsx:30-33`
- **תרחיש:** משתמש איפס deck ב־`/` (`resetDeck` → `deck=null, session=null`). מיד מנווט ידנית ל־`/quiz` — `hydrated=true` אבל `deck=null`. ה־useEffect לא רץ (`if (!hydrated)`), אז לא נטען שום דבר; `session=null` → redirect ל־`/`. OK. אבל בטעינה טרייה של `/results` כדי לצפות בהיסטוריה — `hydrated=false`, `loadDefaultDeck()` יטען את דיפולט־deck; אם המשתמש שמר בעבר deck מותאם אישית שהיה שמור ב־`localStorage` — הוא יימחק על ידי fetch (בסדר עם המערכת הנוכחית של הפרויקט שהיא deck קבוע, אבל מונע העלאה עתידית של deck מותאם).
- **שורש:** אין הפרדה בין "deck קבוע" ל־"deck שהמשתמש העלה".
- **תיקון:** רק אם/כאשר יתווסף upload — לזהות בעלות של ה־deck ולא לדרוס.

## Medium

### M1 — `parseText` מקבל TSV גדול sync על main thread

- **קובץ:** `src/lib/flashcards/parse.ts:54-62` נקרא ב־`store.ts:190`
- **תרחיש:** deck 560KB עם ~2000 שורות. `Papa.parse` sync על main thread מקפיא UI ~100-300ms במובייל בסיסי.
- **שורש:** אין Web Worker.
- **תיקון:** להשתמש ב־`Papa.parse(text, { worker: true, ... })` עם callback, או להעביר את כל השלב `parse+buildCards` ל־Web Worker.

### M2 — אין timeout ב־fetch של ה־deck

- **קובץ:** `src/lib/flashcards/store.ts:187`
- **תרחיש:** רשת נופלת אחרי חיבור TCP — fetch נתקע לנצח, `hydrated=false`, מסך `/quiz` לבן.
- **שורש:** אין `AbortController` עם `setTimeout`.
- **תיקון:** `const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 20_000); fetch(url, { signal: ctrl.signal })`.

### M3 — `saveDeck` בכל `rate` — 500ms debounce אך כתיבה סינכרונית של deck 560KB

- **קובץ:** `src/lib/flashcards/storage.ts:19-27`
- **תרחיש:** `JSON.stringify(deck)` ל־deck של 220+ שאלות × מטה־דאטה = ~600KB. כתיבה ל־localStorage sync חוסמת main thread ~30-80ms כל 500ms של תרגול פעיל.
- **שורש:** שומרים את כל ה־deck בכל דירוג, כולל שדות שלא השתנו.
- **תיקון:** לפצל את ההתקדמות (`timesSeen/timesAgain/...`) ל־key נפרד קטן פר־card, לעדכן רק את הרשומות שהשתנו. או להשתמש ב־IndexedDB.

### M4 — `notFoundComponent` וכל דפי טעינה סטטיים חסרי `<html>` shell עדכני

- **קובץ:** `src/routes/__root.tsx:16-36`
- **תרחיש:** משתמש מגיע ל־URL שאינו קיים. Component מרנדר טקסט עברית, ה־`<html lang="he" dir="rtl">` תקין. אין בעיה חמורה, רק שאין metadata דינמי (title לא משתנה).
- **תיקון:** להוסיף `notFoundComponent` head מיוחד; היום זה נופל על ה־root head שזה בסדר לעניין SEO.

### M5 — `useLangBootstrap` הוגדר אבל לא נצרך — קוד מת

- **קובץ:** `src/lib/i18n.ts:88-94`
- **שורש:** יבוא ללא consumer.
- **תיקון:** לקרוא לו ב־`RootComponent` בכדי שתסונכרן שפה dynamically (ראה H2), או למחוק.

### M6 — סינכרון ה־`deck.id` effect וה־Popover trigger disabled יוצר race על ההתחלה

- **קובץ:** `src/routes/index.tsx:84-93`
- **תרחיש:** בין `deck` להיות זמין ל־`selectedChapters` להתעדכן יש רינדור אחד שבו `selectedChapters=[]`. אם המשתמש מהיר במיוחד ולוחץ מיד "התחל תרגול" ⇒ `alert("בחר לפחות פרק אחד")`. פחות מסוכן היום כי הכפתור disabled עד `deck` קיים, אבל disabled רק על `!deck`, לא על `selectedChapters.length===0`.
- **תיקון:** לחשב את הפרקים ה־default ב־initializer של `useState` (בשימוש בגישה של `useFlash.getState().deck` בפעם הראשונה) במקום ב־useEffect, וב־`disabled` להוסיף `|| selectedChapters.length === 0`.

### M7 — סטרסלים RTL/LTR ב־`Header` וב־`__root` — לא נבדק אינטראקציה מלאה

- **קובץ:** `src/routes/__root.tsx:109` (`dir="rtl"` hard-coded)
- **תרחיש:** אם יומרה שפת ממשק תבחר en, ה־`DirectionProvider dir="rtl"` שורה 126 עדיין קבוע — Radix components יתרנדרו RTL תמיד.
- **תיקון:** להזרים את `dir` מ־`useFlash(s => s.language)`.

## Low

### L1 — `catch (error) { set({ hydrated: true }); throw error; }` שומר `hydrated=true` בזמן ש־deck עדיין null

- **קובץ:** `src/lib/flashcards/store.ts:200-202`
- **הערה:** מותאם — הכרחי כדי לחשוף שגיאה למשתמש. הצריכה ב־`index.tsx:73-79` תופסת יפה; ב־`quiz.tsx` לא — ראה C2.

### L2 — `interactionCache` הוא מפה גלובלית לא־מוגבלת

- **קובץ:** `src/lib/flashcards/practiceMode.ts:181`
- **הערה:** נקייה בשינוי deck/שפה (`clearInteractionCache`), אבל לא ב־HMR של Vite. לא בעייתי בפרודקשן.

### L3 — `NotFoundComponent` — לינק `<Link to="/">` פנימי לתפריט → OK. Error boundary משתמש ב־`<a href="/">` שמאלץ full reload

- **קובץ:** `src/routes/__root.tsx:59-64`
- **הערה:** מכוון אחרי error; כן, אבל אולי יעדיף `router.navigate({ to: "/" })` אחרי `reset()`.

### L4 — Preload של TSV מוצהר רק ב־`head` של `/` — משתמש שנוחת ישירות על `/quiz` לא מקבל preload

- **קובץ:** `src/routes/index.tsx:48-52`
- **תיקון:** להעביר את ה־preload ל־`__root.tsx` כי ה־deck נטען בכל דף בפועל.

### L5 — קבצי `.tsv.bak` ב־`public/decks/` נשלחים ל־bundle

- **קובץ:** `public/decks/*.bak`
- **תיקון:** להוסיף ל־`.gitignore` / למחוק — אין מי שקורא אותם ב־build.

### L6 — כפתור "רענן נתונים" קורא `loadDefaultDeck(language, true)` בלי feedback ויזואלי

- **קובץ:** `src/routes/index.tsx:225-232`
- **תיקון:** להוסיף state `refreshing` והנפשה על האייקון בזמן ה־fetch.

### L7 — `MobileMatchingInput` — useEffect עם dependency על ה־object `interaction` (לא `interaction.prompts.join()`) גורם לאיפוס מיותר

- **קובץ:** `src/routes/quiz-mobile.tsx:374-377`
- **תיקון:** לתלות ב־ID של הקלף במקום ב־object.

## סיכום

**5 קריטיים** — C1 (לולאה/מסך תקוע ללא פרקים), C2 (מסך שחור ב־`/quiz` כשה־fetch תקוע/נכשל), C3 (race של רענון כפול).

**כל חמישה מסכי הטעינה** (בבית, ב־`/quiz`, ב־`/quiz-mobile`, ב־`/results`) חסרים fallback UI אמיתי (spinner / skeleton / error card) — כל אחד עלול להראות `null` (מסך לבן) בזמן טעינה או שגיאה.

**המלצות פעולה מיידיות (לפי סדר):**

1. C2 — להוסיף fallback UI לכל route וטיפול שגיאה גלוי; להוסיף AbortController+timeout ב־`loadDefaultDeck`.
2. C1 — לתקן את מסלול "אין פרקים" עם שגיאה במקום disabled נצחי.
3. H2/M7 — לחבר את שפת ה־store ל־`<html>` וה־`DirectionProvider`, אחרת EN לא באמת עובד.
4. M1/M3 — לשפר את הביצוע של parse+persist (Worker, כתיבה חלקית).
5. שאר ה־Medium/Low — בגל שני.

ללא שינויי קוד. מוכן לקבל אישור לפני יישום — או להתמקד קודם בקריטיים בלבד?
