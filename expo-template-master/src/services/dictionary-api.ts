import type {
  DictionaryEntry,
  DictionaryError,
  FetchWordResult,
} from "@/types/dictionary";
import {
  getAudioPronunciations,
  getPrimaryPhoneticText,
  hasAudioPronunciation,
  normalizeDictionaryEntry,
} from "@/utils/pronunciation";
import axios, { isAxiosError } from "axios";

export {
  getAudioPronunciations,
  getPrimaryPhoneticText,
  hasAudioPronunciation,
} from "@/utils/pronunciation";

const BASE_URL = "https://api.dictionaryapi.dev/api/v2/entries/en";

function isDictionaryEntry(value: unknown): value is DictionaryEntry {
  if (!value || typeof value !== "object") return false;

  const entry = value as DictionaryEntry;
  if (typeof entry.word !== "string" || !Array.isArray(entry.meanings)) {
    return false;
  }

  return entry.meanings.every(
    (meaning) =>
      typeof meaning.partOfSpeech === "string" &&
      Array.isArray(meaning.definitions) &&
      meaning.definitions.every(
        (definition) => typeof definition.definition === "string",
      ),
  );
}

function parseDictionaryEntries(data: unknown): DictionaryEntry[] {
  if (!Array.isArray(data)) return [];
  return data.filter(isDictionaryEntry).map(normalizeDictionaryEntry);
}

export function buildDictionaryUrl(word: string): string {
  return `${BASE_URL}/${encodeURIComponent(word.trim().toLowerCase())}`;
}

export async function fetchWordDefinition(word: string): Promise<FetchWordResult> {
  const trimmed = word.trim();

  if (!trimmed) {
    return {
      ok: false,
      kind: "invalid",
      message: "Please enter a word to search.",
    };
  }

  try {
    const response = await axios.get<unknown>(buildDictionaryUrl(trimmed), {
      timeout: 15000,
      headers: { Accept: "application/json" },
      validateStatus: (status) => status < 500,
    });

    if (response.status === 404) {
      const payload = response.data as DictionaryError | undefined;
      return {
        ok: false,
        kind: "not_found",
        message: payload?.message ?? `No definitions found for "${trimmed}".`,
      };
    }

    if (response.status >= 400) {
      return {
        ok: false,
        kind: "unknown",
        message: "Something went wrong while fetching the definition. Please try again.",
      };
    }

    const entries = parseDictionaryEntries(response.data);
    if (entries.length === 0) {
      return {
        ok: false,
        kind: "invalid",
        message: "Unexpected response from the dictionary service.",
      };
    }

    return {
      ok: true,
      data: entries,
    };
  } catch (error) {
    if (isAxiosError(error)) {
      if (error.response?.status === 404) {
        const payload = error.response.data as DictionaryError | undefined;
        return {
          ok: false,
          kind: "not_found",
          message: payload?.message ?? `No definitions found for "${trimmed}".`,
        };
      }

      if (error.code === "ERR_NETWORK" || !error.response) {
        return {
          ok: false,
          kind: "network",
          message: "Unable to connect. Check your internet connection and try again.",
        };
      }

      return {
        ok: false,
        kind: "unknown",
        message: "Something went wrong while fetching the definition. Please try again.",
      };
    }

    return {
      ok: false,
      kind: "unknown",
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
