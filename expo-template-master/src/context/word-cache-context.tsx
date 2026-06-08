import type { DictionaryEntry } from "@/types/dictionary";
import {
  createContext,
  use,
  useCallback,
  useMemo,
  useRef,
} from "react";

type WordCacheContextValue = {
  getCachedEntries: (word: string) => DictionaryEntry[] | null;
  setCachedEntries: (word: string, entries: DictionaryEntry[]) => void;
  removeCachedEntries: (word: string) => void;
  clearCache: () => void;
};

const WordCacheContext = createContext<WordCacheContextValue | null>(null);

function normalizeWord(word: string) {
  return word.trim().toLowerCase();
}

/** Activity 1.8 — in-memory cache; stable callbacks avoid lookup effect loops. */
export function WordCacheProvider({ children }: { children: React.ReactNode }) {
  const cacheRef = useRef<Record<string, DictionaryEntry[]>>({});

  const getCachedEntries = useCallback((word: string) => {
    return cacheRef.current[normalizeWord(word)] ?? null;
  }, []);

  const setCachedEntries = useCallback((word: string, entries: DictionaryEntry[]) => {
    cacheRef.current[normalizeWord(word)] = entries;
  }, []);

  const removeCachedEntries = useCallback((word: string) => {
    delete cacheRef.current[normalizeWord(word)];
  }, []);

  const clearCache = useCallback(() => {
    cacheRef.current = {};
  }, []);

  const value = useMemo(
    () => ({ getCachedEntries, setCachedEntries, removeCachedEntries, clearCache }),
    [getCachedEntries, setCachedEntries, removeCachedEntries, clearCache],
  );

  return <WordCacheContext value={value}>{children}</WordCacheContext>;
}

export function useWordCache() {
  const context = use(WordCacheContext);
  if (!context) {
    throw new Error("useWordCache must be used within WordCacheProvider");
  }
  return context;
}
