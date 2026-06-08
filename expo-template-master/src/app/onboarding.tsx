import { AppLogo } from "@/components/app-logo";
import {
  DictionaryIllustration,
  HistoryIllustration,
  PronunciationIllustration,
} from "@/components/onboarding-illustrations";
import { ScreenBackground } from "@/components/screen-background";
import { ThemeToggle } from "@/components/theme-toggle";
import { completeOnboarding } from "@/utils/onboarding-storage";
import { useRouter, type Href } from "expo-router";
import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  Text,
  View,
  type ListRenderItem,
} from "react-native";
import { SafeAreaView } from "@/components/tw";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    key: "1",
    title: "Your pocket dictionary",
    body: "Search any English word and get clear definitions, examples, and parts of speech in seconds.",
    Illustration: DictionaryIllustration,
  },
  {
    key: "2",
    title: "Hear how it sounds",
    body: "When the dictionary provides audio, tap the speaker icon next to the word to play, pause, or stop the pronunciation.",
    Illustration: PronunciationIllustration,
  },
  {
    key: "3",
    title: "Pick up where you left off",
    body: "Recent searches are saved in the drawer menu and History tab so you can jump back to words quickly.",
    Illustration: HistoryIllustration,
  },
] as const;

export default function OnboardingScreen() {
  const router = useRouter();
  const listRef = useRef<FlatList<(typeof SLIDES)[number]>>(null);
  const [page, setPage] = useState(0);

  const finish = async () => {
    await completeOnboarding();
    router.replace("/(tabs)" as Href);
  };

  const goToPage = (nextPage: number) => {
    listRef.current?.scrollToIndex({ index: nextPage, animated: true });
    setPage(nextPage);
  };

  const renderSlide: ListRenderItem<(typeof SLIDES)[number]> = ({ item }) => {
    const Illustration = item.Illustration;

    return (
      <View
        style={{ width, ...(Platform.OS !== "web" ? { paddingBottom: 32 } : {}) }}
        className="px-8 flex-1 justify-start pt-1"
      >
        <Illustration />
        <Text className="text-[28px] font-bold text-foreground leading-tight">
          {item.title}
        </Text>
        <Text className="text-[16px] text-muted-foreground mt-4 mb-8 leading-relaxed">
          {item.body}
        </Text>
      </View>
    );
  };

  const isLast = page === SLIDES.length - 1;

  return (
    <ScreenBackground>
      <SafeAreaView className="flex-1" edges={["top", "bottom"]}>
        <View className="flex-row items-center justify-between px-5 pt-2 pb-4">
          <AppLogo size="sm" />
          <ThemeToggle />
        </View>

        <View className="px-8 pb-4">
          <Text className="text-[13px] text-muted-foreground">
            LexiTech Solutions Ltd · Kigali
          </Text>
        </View>

        <FlatList
          ref={listRef}
          data={[...SLIDES]}
          renderItem={renderSlide}
          keyExtractor={(item) => item.key}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            setPage(Math.round(e.nativeEvent.contentOffset.x / width));
          }}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
          style={{ flex: 1 }}
        />

        <View className="px-8 pb-2 pt-4 border-t border-border/40">
          <View className="flex-row justify-center gap-2 mb-6 mt-2">
            {SLIDES.map((slide, index) => (
              <View
                key={slide.key}
                className={`h-1.5 rounded-full ${
                  index === page ? "w-6 bg-primary" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </View>

          <Pressable
            onPress={() => (isLast ? void finish() : goToPage(page + 1))}
            className="rounded-xl bg-primary py-3.5 items-center active:opacity-90"
          >
            <Text className="text-[16px] font-semibold text-primary-foreground">
              {isLast ? "Start searching" : "Continue"}
            </Text>
          </Pressable>

          {!isLast ? (
            <Pressable onPress={() => void finish()} className="py-3 items-center">
              <Text className="text-[14px] text-muted-foreground">Skip</Text>
            </Pressable>
          ) : (
            <View className="h-3" />
          )}
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
}
