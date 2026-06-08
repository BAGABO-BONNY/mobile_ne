import { EmptyHistoryState } from "@/components/feedback-states";
import { HistoryListItem } from "@/components/history-list-item";
import { Icon } from "@/components/icon";
import { ScreenBackground } from "@/components/screen-background";
import { useSearchHistory } from "@/context/search-history-context";
import { useWordCache } from "@/context/word-cache-context";
import { buildWordDetailHref } from "@/utils/word-navigation";
import { useRouter } from "expo-router";
import { Trash2 } from "@/icons";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function HistoryScreen() {
  const router = useRouter();
  const { history, clearHistory, removeFromHistory } = useSearchHistory();
  const { clearCache, removeCachedEntries } = useWordCache();

  const openWord = (word: string) => {
    router.push(buildWordDetailHref(word));
  };

  const handleRemoveWord = (word: string) => {
    removeFromHistory(word);
    removeCachedEntries(word);
  };

  const handleClearHistory = () => {
    clearHistory();
    clearCache();
  };

  return (
    <ScreenBackground>
      <ScrollView
        className="flex-1"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="android:pb-safe pb-8 px-5 pt-2"
      >
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-[15px] text-muted-foreground">
            Words you looked up recently
          </Text>
          {history.length > 0 ? (
            <Pressable
              onPress={handleClearHistory}
              className="flex-row items-center gap-1 active:opacity-60"
            >
              <Icon icon={Trash2} className="w-3.5 h-3.5 text-muted-foreground" />
              <Text className="text-[12px] text-muted-foreground">Clear</Text>
            </Pressable>
          ) : null}
        </View>

        {history.length === 0 ? (
          <EmptyHistoryState />
        ) : (
          <View className="rounded-xl border border-border bg-card overflow-hidden px-4">
            {history.map((item, index) => (
              <HistoryListItem
                key={item.word}
                word={item.word}
                onPress={openWord}
                onRemove={handleRemoveWord}
                bordered={index > 0}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </ScreenBackground>
  );
}
