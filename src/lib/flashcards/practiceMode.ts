export type PracticeInteraction =
  | {
      kind: "mcq";
      options: { id: string; text: string; correct: boolean }[];
    }
  | {
      kind: "matching";
      prompts: string[];
      answerChoices: string[];
    }
  | { kind: "typed" };

type ParsedOption = {
  marker: string;
  text: string;
};

type SplitMatchingOptions = {
  prompts: string[];
  answerChoices: string[];
};

type MatchingPair = {
  prompt: string;
  answer: string;
};

const MATCHING_FRONT_CUES = [
  "התאם בין",
  "התאם את",
  "התאימו",
  "שאלת התאמה",
  "תפריט נפתח",
  "תפריטים הנפתחים",
  "באמצעות התפריט",
  "using the dropdown",
  "drop-down",
  "dropdown",
  "match the",
  "match each",
  "matching question",
];

const ANSWER_LIST_MARKER_PATTERN = /^\s*(?:רשימת תשובות|Answer List)\s*[:：]?\s*/i;
const MAPPING_ARROW_PATTERN = /(?:←|→|->|=>)/;
const MAPPING_PAIR_PATTERN =
  /(?:^|\.\s+|\n)\s*([^←→\n]+?)\s*(?:←|→|->|=>)\s*(.+?)(?=(?:\.\s+|\n|$))/g;

function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const LETTER_INDEX_MAP: Record<string, number> = {
  א: 1,
  ב: 2,
  ג: 3,
  ד: 4,
  ה: 5,
  ו: 6,
  ז: 7,
  ח: 8,
  a: 1,
  b: 2,
  c: 3,
  d: 4,
  e: 5,
  f: 6,
  g: 7,
  h: 8,
};

function optionMatchesAnswer(option: string, answer: string, optionIndex: number): boolean {
  const isNumericAnswer = /^[\d\s,]+$/.test(answer);
  if (isNumericAnswer) {
    const indices = answer.split(",").map((s) => parseInt(s.trim(), 10));
    return indices.includes(optionIndex + 1);
  }

  const normalizedOption = normalizeAnswer(option);
  const normalizedAnswer = normalizeAnswer(answer);
  if (!normalizedOption || !normalizedAnswer) return false;

  if (LETTER_INDEX_MAP[normalizedAnswer] !== undefined) {
    return LETTER_INDEX_MAP[normalizedAnswer] === optionIndex + 1;
  }

  // Always use exact normalized match to prevent substring false-positives
  // like "א" matching any option with the letter Aleph, or partial words.
  return normalizedOption === normalizedAnswer;
}

function parseExplicitOptions(front: string): ParsedOption[] {
  const lines = front
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const options: ParsedOption[] = [];
  const optionPattern = /^(?:\(?([A-Ha-h])\)?[\).:-]|\(?([1-9][0-9]?)\)?[\).:-])\s+(.+)$/;

  for (const line of lines) {
    const match = line.match(optionPattern);
    if (!match) continue;
    const marker = match[1] ?? match[2] ?? String(options.length + 1);
    const text = match[3]?.trim();
    if (!text) continue;
    options.push({ marker, text });
  }

  return options;
}

function isMatchingQuestion(card: { front: string; back: string }, optionTexts: string[]): boolean {
  if (optionTexts.length < 2) return false;

  const normalizedFront = card.front.toLowerCase();
  const hasMatchingCue = MATCHING_FRONT_CUES.some((cue) =>
    normalizedFront.includes(cue.toLowerCase()),
  );
  const hasAnswerList = optionTexts.some((option) => ANSWER_LIST_MARKER_PATTERN.test(option));
  const hasMappingAnswer = MAPPING_ARROW_PATTERN.test(card.back);

  return hasMatchingCue || hasMappingAnswer || hasAnswerList;
}

function parseMatchingPairs(back: string): MatchingPair[] {
  return Array.from(back.matchAll(MAPPING_PAIR_PATTERN))
    .map((match) => ({
      prompt: match[1]?.trim().replace(/\.$/, "") ?? "",
      answer: match[2]?.trim().replace(/\.$/, "") ?? "",
    }))
    .filter((pair) => pair.prompt && pair.answer);
}

function uniqueNormalized(values: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const value of values) {
    const key = normalizeAnswer(value);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(value);
  }

  return result;
}

function countExactNormalizedMatches(optionTexts: string[], values: string[]): number {
  const normalizedValues = new Set(values.map(normalizeAnswer).filter(Boolean));
  return optionTexts.filter((option) => normalizedValues.has(normalizeAnswer(option))).length;
}

function splitMatchingOptions(optionTexts: string[], back: string): SplitMatchingOptions {
  const prompts: string[] = [];
  const answerChoices: string[] = [];
  let inAnswerList = false;

  for (const option of optionTexts) {
    const cleaned = option.trim();
    if (!cleaned) continue;

    if (ANSWER_LIST_MARKER_PATTERN.test(cleaned)) {
      inAnswerList = true;
      const withoutMarker = cleaned.replace(ANSWER_LIST_MARKER_PATTERN, "").trim();
      if (withoutMarker) answerChoices.push(withoutMarker);
      continue;
    }

    if (inAnswerList) answerChoices.push(cleaned);
    else prompts.push(cleaned);
  }

  if (!inAnswerList) {
    const pairs = parseMatchingPairs(back);
    if (pairs.length > 0) {
      const pairPrompts = pairs.map((pair) => pair.prompt);
      const pairAnswers = uniqueNormalized(pairs.map((pair) => pair.answer));
      const promptMatches = countExactNormalizedMatches(optionTexts, pairPrompts);
      const answerMatches = countExactNormalizedMatches(optionTexts, pairAnswers);

      if (promptMatches > answerMatches) {
        return { prompts: optionTexts, answerChoices: pairAnswers };
      }

      return { prompts: pairPrompts, answerChoices: optionTexts };
    }
  }

  return {
    prompts: prompts.length ? prompts : optionTexts,
    answerChoices,
  };
}

const interactionCache = new Map<string, PracticeInteraction>();

export function clearInteractionCache() {
  interactionCache.clear();
}

export function deriveQuestionInteraction(card: {
  id?: string;
  front: string;
  back: string;
  options?: string[];
}): PracticeInteraction {
  if (card.id && interactionCache.has(card.id)) {
    return interactionCache.get(card.id)!;
  }

  const interaction = _deriveQuestionInteraction(card);
  if (card.id) {
    interactionCache.set(card.id, interaction);
  }
  return interaction;
}

function _deriveQuestionInteraction(_card: {
  front: string;
  back: string;
  options?: string[];
}): PracticeInteraction {
  const explicitOptions = _card.options?.map((text) => text.trim()).filter(Boolean) ?? [];
  const options = explicitOptions.length
    ? explicitOptions.map((text, index) => ({ marker: String(index + 1), text }))
    : parseExplicitOptions(_card.front);
  if (options.length < 2) return { kind: "typed" };

  const optionTexts = options.map((option) => option.text);
  if (isMatchingQuestion(_card, optionTexts)) {
    const split = splitMatchingOptions(optionTexts, _card.back);
    return {
      kind: "matching",
      prompts: split.prompts,
      answerChoices: split.answerChoices,
    };
  }

  const mappedOptions = options.map((option, index) => ({
    id: `${option.marker}-${index}`,
    text: option.text,
    correct: optionMatchesAnswer(option.text, _card.back, index),
  }));

  if (!mappedOptions.some((option) => option.correct)) {
    return { kind: "typed" };
  }

  return { kind: "mcq", options: mappedOptions };
}
