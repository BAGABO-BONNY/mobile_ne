import { useSearchHistory } from "@/context/search-history-context";
import { useWordCache } from "@/context/word-cache-context";
import { fetchWordDefinition } from "@/services/dictionary-api";
import type { DictionaryEntry, FetchWordResult } from "@/types/dictionary";
import { useCallback, useEffect, useState } from "react";

type LookupState = {
  loading: boolean;
  entries: DictionaryEntry[] | null;
  error: Extract<FetchWordResult, { ok: false }> | null;
};

export function useWordLookup(word: string | undefined) {
  const { addToHistory } = useSearchHistory();
  const { getCachedEntries, setCachedEntries } = useWordCache();
  const [state, setState] = useState<LookupState>({
    loading: false,
    entries: null,
    error: null,
  });

  const runLookup = useCallback(
    async (targetWord: string, skipCache: boolean) => {
      const trimmed = targetWord.trim();
      if (!trimmed) {
        setState({
          loading: false,
          entries: null,
          error: {
            ok: false,
            kind: "invalid",
            message: "Please enter a word to search.",
          },
        });
        return;
      }

      if (!skipCache) {
        const cached = getCachedEntries(trimmed);
        if (cached) {
          setState({ loading: false, entries: cached, error: null });
          return;
        }
      }

      setState({ loading: true, entries: null, error: null });

      const result = await fetchWordDefinition(trimmed);

      if (result.ok) {
        setCachedEntries(trimmed, result.data);
        addToHistory(trimmed);
        setState({ loading: false, entries: result.data, error: null });
        return;
      }

      setState({ loading: false, entries: null, error: result });
    },
    [addToHistory, getCachedEntries, setCachedEntries],
  );

  useEffect(() => {
    if (!word) {
      setState({ loading: false, entries: null, error: null });
      return;
    }

    let cancelled = false;
    const trimmed = word.trim();

    const cached = getCachedEntries(trimmed);
    if (cached) {
      setState({ loading: false, entries: cached, error: null });
      return;
    }

    setState({ loading: true, entries: null, error: null });

    void fetchWordDefinition(trimmed).then((result) => {
      if (cancelled) return;

      if (result.ok) {
        setCachedEntries(trimmed, result.data);
        addToHistory(trimmed);
        setState({ loading: false, entries: result.data, error: null });
        return;
      }

      setState({ loading: false, entries: null, error: result });
    });

    return () => {
      cancelled = true;
    };
  }, [word, getCachedEntries, setCachedEntries]);

  return {
    ...state,
    retry: () => {
      if (word) void runLookup(word, true);
    },
  };
}
