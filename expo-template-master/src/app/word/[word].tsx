import {
  LoadingState,
  NetworkErrorState,
  NotFoundState,
  ErrorState,
} from "@/components/feedback-states";
import { MainHeader } from "@/components/main-header";
import { ScreenBackground } from "@/components/screen-background";
import { SearchBar } from "@/components/search-bar";
import { WordDetailView } from "@/components/word-detail-view";
import { useWordLookup } from "@/hooks/use-word-lookup";
import { buildWordDetailHref } from "@/utils/word-navigation";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useLayoutEffect } from "react";
import { View } from "react-native";

export default function WordDetailScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const params = useLocalSearchParams<{ word: string }>();
  const word = params.word ? decodeURIComponent(params.word) : "";
  const { loading, entries, error, retry } = useWordLookup(word);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: word ? word.charAt(0).toUpperCase() + word.slice(1) : "Definition",
    });
  }, [navigation, word]);

  const handleSearch = (nextWord: string) => {
    router.replace(buildWordDetailHref(nextWord));
  };

  return (
    <ScreenBackground>
      <View className="flex-1">
        <View className="px-5 pt-2 pb-3 border-b border-border bg-card">
          <SearchBar
            key={word}
            initialValue={word}
            loading={loading}
            compact
            onSubmit={handleSearch}
          />
        </View>

        <View className="flex-1">
          {loading ? <LoadingState message={`Looking up “${word}”…`} /> : null}

          {!loading && error ? (
            error.kind === "not_found" ? (
              <NotFoundState word={word} onRetry={retry} />
            ) : error.kind === "network" ? (
              <NetworkErrorState onRetry={retry} />
            ) : (
              <ErrorState
                title={error.kind === "invalid" ? "Invalid search" : "Something went wrong"}
                message={error.message}
                onRetry={retry}
              />
            )
          ) : null}

          {!loading && !error && entries ? (
            <WordDetailView entries={entries} />
          ) : null}
        </View>
      </View>
      <MainHeader />
    </ScreenBackground>
  );
}
