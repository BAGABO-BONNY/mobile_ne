import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "@lexitech/search-history";

/** Activity 4 — structure for a previously searched word. */
export type SearchHistoryItem = {
  word: string;
  searchedAt: number;
};

type SearchHistoryContextValue = {
  history: SearchHistoryItem[];
  isReady: boolean;
  addToHistory: (word: string) => void;
  removeFromHistory: (word: string) => void;
  clearHistory: () => void;
};

const SearchHistoryContext = createContext<SearchHistoryContextValue | null>(
  null,
);

function normalizeWord(word: string) {
  return word.trim().toLowerCase();
}

function parseStoredHistory(value: string): SearchHistoryItem[] {
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];

    const items: SearchHistoryItem[] = [];

    for (const entry of parsed) {
      if (typeof entry === "string") {
        const word = normalizeWord(entry);
        if (word) items.push({ word, searchedAt: Date.now() });
        continue;
      }

      if (
        entry &&
        typeof entry === "object" &&
        typeof (entry as SearchHistoryItem).word === "string"
      ) {
        const word = normalizeWord((entry as SearchHistoryItem).word);
        if (!word) continue;
        items.push({
          word,
          searchedAt:
            typeof (entry as SearchHistoryItem).searchedAt === "number"
              ? (entry as SearchHistoryItem).searchedAt
              : Date.now(),
        });
      }
    }

    return items;
  } catch {
    return [];
  }
}

export function SearchHistoryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (!mounted || !value) return;
        setHistory(parseStoredHistory(value));
      })
      .catch(() => {
        // Ignore storage read errors — app still works without history.
      })
      .finally(() => {
        if (mounted) setIsReady(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback(async (items: SearchHistoryItem[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  /** Activity 4 — add successful searches only; move duplicates to the top. */
  const addToHistory = useCallback(
    (word: string) => {
      const normalized = normalizeWord(word);
      if (!normalized) return;

      setHistory((current) => {
        const next = [
          { word: normalized, searchedAt: Date.now() },
          ...current.filter((item) => item.word !== normalized),
        ].slice(0, 30);
        void persist(next);
        return next;
      });
    },
    [persist],
  );

  const removeFromHistory = useCallback(
    (word: string) => {
      const normalized = normalizeWord(word);
      if (!normalized) return;

      setHistory((current) => {
        const next = current.filter((item) => item.word !== normalized);
        if (next.length === current.length) return current;
        void persist(next);
        return next;
      });
    },
    [persist],
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    void AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ history, isReady, addToHistory, removeFromHistory, clearHistory }),
    [history, isReady, addToHistory, removeFromHistory, clearHistory],
  );

  return (
    <SearchHistoryContext value={value}>{children}</SearchHistoryContext>
  );
}

export function useSearchHistory() {
  const context = use(SearchHistoryContext);
  if (!context) {
    throw new Error("useSearchHistory must be used within SearchHistoryProvider");
  }
  return context;
}
