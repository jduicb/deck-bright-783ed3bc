export type Rating = "again" | "hard" | "good" | "easy";

export type Card = {
  id: string;
  front: string;
  back: string;
  options?: string[];
  image?: string;
  imageUrl?: string;
  images?: string[];
  tags: string[];
  difficulty?: string;
  priority?: string;
  source?: string;
  chapter?: number;
  section?: number;
  timesSeen: number;
  timesAgain: number;
  timesHard: number;
  timesGood: number;
  timesEasy: number;
  lastRating?: Rating;
  isMistake: boolean;
};

export type Deck = {
  id: string;
  name: string;
  createdAt: number;
  cards: Card[];
};

export type ColumnMapping = {
  front: string;
  back: string;
  image?: string;
  options?: string;
  tags?: string;
  difficulty?: string;
  priority?: string;
  source?: string;
};

export type StudyMode = "mcq_or_typed" | "typed";
export type QuestionInteractionKind = "mcq" | "typed";

export type SessionResult = {
  total: number;
  again: number;
  hard: number;
  good: number;
  easy: number;
  missedCardIds: string[];
  weakestTags: { tag: string; misses: number }[];
  finishedAt: number;
};
