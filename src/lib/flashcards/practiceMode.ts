export type PracticeInteraction =
  | {
      kind: "mcq";
      options: { id: string; text: string; correct: boolean }[];
    }
  | { kind: "typed" };

type ParsedOption = {
  marker: string;
  text: string;
};

function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function optionMatchesAnswer(option: string, answer: string, optionIndex: number): boolean {
  const isNumericAnswer = /^[\d\s,]+$/.test(answer);
  if (isNumericAnswer) {
    const indices = answer.split(',').map(s => parseInt(s.trim(), 10));
    if (indices.includes(optionIndex + 1)) {
      return true;
    }
    return false;
  }

  const normalizedOption = normalizeAnswer(option);
  const normalizedAnswer = normalizeAnswer(answer);
  if (!normalizedOption || !normalizedAnswer) return false;
  return (
    normalizedOption === normalizedAnswer ||
    normalizedAnswer.includes(normalizedOption) ||
    normalizedOption.includes(normalizedAnswer)
  );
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

export function deriveQuestionInteraction(_card: {
  front: string;
  back: string;
  options?: string[];
}): PracticeInteraction {
  const explicitOptions = _card.options?.map((text) => text.trim()).filter(Boolean) ?? [];
  const options = explicitOptions.length
    ? explicitOptions.map((text, index) => ({ marker: String(index + 1), text }))
    : parseExplicitOptions(_card.front);
  if (options.length < 2) return { kind: "typed" };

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
