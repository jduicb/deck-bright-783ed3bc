# Flashcards / Quiz MVP — Plan

A clean, minimal study app. Upload CSV/TSV → map columns → study one card at a time → rate → see results. All data stays in the browser (localStorage). No accounts, no cloud, no AI grading.

## Routes (TanStack Start, file-based)

- `/` — Upload screen (`src/routes/index.tsx`)
- `/deck` — Deck overview with stats, tag filters, mode selection (`src/routes/deck.tsx`)
- `/quiz` — Quiz session (`src/routes/quiz.tsx`)
- `/results` — Results summary (`src/routes/results.tsx`)

Each route gets its own `head()` metadata (title + description).

## User flow

1. Land on `/` → drop or pick a `.csv`/`.tsv` file.
2. Parse → preview first 5 rows → auto-detect or manually map columns (Question / Answer / Tags / Difficulty / Priority).
3. Click "Create Deck" → deck saved to localStorage → navigate to `/deck`.
4. `/deck` shows total card count, per-tag counts, tag filter chips, mode selector (Flashcard vs Written), and buttons: Study All / Study by Tag / Study Mistakes / Shuffle.
5. Start session → `/quiz` shows one card with progress `n / total`, tags, optional answer textbox (Written mode), Show Answer button.
6. After reveal → Again / Hard / Good / Easy + Skip.
7. Session ends when queue is empty → `/results`.
8. Results: counts per rating, success %, weakest tags, missed-cards list, buttons to practice mistakes / new session / back to deck.

## Data format & parsing

- Use **PapaParse** for robust CSV/TSV handling (auto-detects delimiter, handles quoting, long fields, bad rows).
- Header detection: if the first row contains any of `front|question|q|prompt` and `back|answer|a|response` (case-insensitive), auto-map. Otherwise show mapping form.
- Tags column split on `,`, `;`, or whitespace; trimmed; empty tags dropped.
- Edge cases handled: empty file, single column, missing answer column (block "Create Deck" with clear error), extra columns ignored, duplicates kept but flagged, very long text wraps in cards.
- RTL: detect Hebrew characters per card; render with `dir="auto"` so Hebrew and English both display correctly.

## Card model (stored in localStorage)

```ts
type Card = {
  id: string;          // nanoid
  front: string;
  back: string;
  tags: string[];
  difficulty?: string;
  priority?: string;
  timesSeen: number;
  timesAgain: number;
  timesHard: number;
  timesGood: number;
  timesEasy: number;
  lastRating?: 'again'|'hard'|'good'|'easy';
  isMistake: boolean;
};

type Deck = { id: string; name: string; createdAt: number; cards: Card[] };
```

Single active deck for MVP; key: `flashcards.deck.v1`. Last session results key: `flashcards.lastSession.v1`.

## Session queue logic (in-memory during quiz)

- Start: array of card IDs filtered by chosen mode (all / tag / mistakes / priority).
- Optional shuffle.
- On rating:
  - **Again** → re-insert ~3 positions ahead (soon), mark `isMistake = true`.
  - **Hard** → re-insert near the end, mark `isMistake = true`.
  - **Good** → re-insert at the very end (1 more pass), then drop.
  - **Easy** → remove from queue.
  - **Skip** → move to end, no stat change.
- Track per-session counters for the results screen.
- Persist updated card stats back to the deck after each rating.

## Components (`src/components/flashcards/`)

- `UploadCard` — file input + format help + example.
- `FilePreviewTable` — first 5 parsed rows.
- `ColumnMappingForm` — selects for Front / Back / Tags / Difficulty / Priority.
- `DeckOverview` — stats + tag chips + mode buttons.
- `TagFilter` — multi-select chips.
- `QuizCard` — large question text, progress bar `n/total`, tag badges.
- `AnswerReveal` — back text + optional written-answer textarea above it.
- `RatingButtons` — Again / Hard / Good / Easy + Skip.
- `ResultsSummary` — counts, success %, weakest tags.
- `MistakesList` — scrollable list of missed cards.

## State management

- Lightweight Zustand store (`src/lib/flashcards/store.ts`) for deck + session, hydrated from localStorage on mount, persisted on every change.
- Pure helpers in `src/lib/flashcards/`:
  - `parse.ts` — PapaParse wrapper + delimiter/header detection.
  - `mapping.ts` — auto-map columns.
  - `session.ts` — queue construction + rating reducer.
  - `storage.ts` — load/save deck and last session.

## Design system

- Light, calm palette in `src/styles.css` (off-white background, soft card surface, single muted accent for primary actions, semantic colors for the four rating buttons — red/orange/green/blue at low saturation).
- Generous spacing, rounded-2xl cards, soft shadows, large readable question typography (e.g. `text-3xl md:text-4xl` for the question, comfortable line-height).
- Responsive mobile-first; quiz card centered with max-width container; sticky bottom rating bar on mobile.
- Subtle progress bar at top of quiz.
- All colors via semantic tokens — no hardcoded hex in components.

## Dependencies to add

- `papaparse` + `@types/papaparse`
- `nanoid`
- `zustand`

## Out of scope (explicitly not built)

Login, accounts, cloud sync, deck sharing, payments, AI grading, social features, SRS scheduling beyond the simple in-session queue described above.

## Technical notes

- All logic is client-side; no server functions or DB needed.
- File parsing runs in the browser; no upload to a backend.
- Replace the placeholder `src/routes/index.tsx` with the real Upload screen.
- Add shared header with deck name + "New Deck" reset action.
