import { AppLogo } from "@/components/app-logo";
import { SearchBar } from "@/components/search-bar";
import { ScreenBackground } from "@/components/screen-background";
import { buildWordDetailHref } from "@/utils/word-navigation";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

const SUGGESTIONS = ["hello", "learn", "beautiful", "technology"];

export default function HomeScreen() {
  const router = useRouter();

  const searchWord = (word: string) => {
    router.push(buildWordDetailHref(word));
  };

  return (
    <ScreenBackground>
      <ScrollView
        className="flex-1"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="android:pb-safe pb-8"
        keyboardShouldPersistTaps="handled"
      >
        <View className="px-5 pt-2 pb-6 border-b border-border">
          <AppLogo size="md" />
          <Text className="text-[15px] text-muted-foreground mt-4 leading-relaxed">
            Look up meanings, hear pronunciations, and read example sentences.
          </Text>
        </View>

        <View className="px-5 pt-6">
          <SearchBar onSubmit={searchWord} autoFocus={false} />

          <Text className="text-[13px] text-muted-foreground mt-5 mb-2">
            Try these
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {SUGGESTIONS.map((word) => (
              <Pressable
                key={word}
                onPress={() => searchWord(word)}
                className="rounded-lg bg-secondary border border-border px-3.5 py-2 active:bg-muted"
              >
                <Text className="text-[14px] text-foreground capitalize">{word}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </ScreenBackground>
  );
}
