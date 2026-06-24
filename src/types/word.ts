export type Word = {
  id: string;

  word: string;
  meaning: string;
  example: string;

  phonetic?: string;
  partOfSpeech?: string;

  isSaved: boolean;
  isFavourite: boolean;

  notes?: string;
  source: "daily" | "personal";

  createdAt?: unknown;
  updatedAt?: unknown;
};
