export type DictionaryDefinition = {
  definition: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
};

export type DictionaryMeaning = {
  partOfSpeech: string;
  definitions: DictionaryDefinition[];
};

export type DictionaryPhonetic = {
  text?: string;
  audio?: string;
};

export type DictionaryEntry = {
  word: string;
  phonetic?: string;
  phonetics: DictionaryPhonetic[];
  origin?: string;
  meanings: DictionaryMeaning[];
};

export type DictionaryError = {
  title: string;
  message: string;
  resolution?: string;
};

export type FetchWordResult =
  | { ok: true; data: DictionaryEntry[] }
  | { ok: false; kind: "not_found" | "network" | "invalid" | "unknown"; message: string };
