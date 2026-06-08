import { EmptyHistoryState } from "@/components/feedback-states";
import { HistoryListItem } from "@/components/history-list-item";
import { LoadingState } from "@/components/feedback-states";
import { SidebarToggle } from "@/components/sidebar";
import { SearchHistoryProvider, useSearchHistory } from "@/context/search-history-context";
import { WordCacheProvider, useWordCache } from "@/context/word-cache-context";
import { ThemeProvider, useAppTheme } from "@/context/theme-context";
import { ThemeToggle } from "@/components/theme-toggle";
import "@/global.css";
import { isOnboardingComplete } from "@/utils/onboarding-storage";
import { buildWordDetailHref } from "@/utils/word-navigation";
import { Link, Slot, usePathname, useRouter, useSegments, type Href } from "expo-router";
import { BookText, Home, Trash2 } from "@/icons";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as RNTheme,
} from "expo-router/react-navigation";

const AppDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: "#3B82F6",
    background: "#111111",
    card: "#1C1C1E",
  },
};

const AppLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#1D4ED8",
    background: "#F7F7F5",
    card: "#FFFFFF",
  },
};

function NavigationThemeProvider(props: { children: React.ReactNode }) {
  const { resolvedTheme } = useAppTheme();

  return (
    <RNTheme value={resolvedTheme === "dark" ? AppDarkTheme : AppLightTheme}>
      {props.children}
    </RNTheme>
  );
}

function OnboardingGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const segments = useSegments();
  const { isReady: themeReady } = useAppTheme();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!themeReady) return;

    void isOnboardingComplete().then((complete) => {
      setChecking(false);
      const onOnboarding = segments[0] === "onboarding";
      if (!complete && !onOnboarding) {
        router.replace("/onboarding");
      }
    });
  }, [themeReady, router, segments]);

  if (!themeReady || checking) {
    return <LoadingState message="Loading LexiTech Dictionary..." />;
  }

  return children;
}

function WebSidebarContent({
  isCollapsed,
  onCollapse,
  onToggle,
  isOpen,
}: {
  isCollapsed: boolean;
  onCollapse: () => void;
  onToggle: () => void;
  isOpen: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { history, clearHistory, removeFromHistory } = useSearchHistory();
  const { removeCachedEntries } = useWordCache();

  const openWord = (word: string) => {
    router.push(buildWordDetailHref(word));
  };

  const handleRemoveWord = (word: string) => {
    removeFromHistory(word);
    removeCachedEntries(word);
  };

  return (
    <>
      <Pressable
        onPress={onToggle}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-black/30 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        // @ts-expect-error Web-only CSS transition
        style={{ transition: "opacity 0.3s cubic-bezier(0.32, 0.72, 0, 1)" }}
      />

      <View
        className={`
          fixed left-0 top-0 z-50 flex h-dvh flex-col bg-sidebar
          md:relative md:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        style={{
          width: isCollapsed ? 48 : 280,
          overflow: "hidden",
          // @ts-expect-error Web-only CSS transition
          transition:
            "width 0.3s cubic-bezier(0.32, 0.72, 0, 1), translate 0.3s cubic-bezier(0.32, 0.72, 0, 1)",
        }}
      >
        {!isCollapsed && (
          <>
            <View className="px-4 pt-5 pb-3">
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-xl bg-foreground items-center justify-center">
                  <BookText size={20} className="text-background" color="white" />
                </View>
                <View className="flex-1">
                  <Text className="text-[13px] font-semibold text-muted-foreground">
                    LexiTech Solutions
                  </Text>
                  <Text className="text-[22px] font-bold text-foreground">
                    Dictionary
                  </Text>
                </View>
                <Pressable
                  onPress={onToggle}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent md:hidden"
                >
                  <Text className="text-sm">✕</Text>
                </Pressable>
              </View>
            </View>

            <ScrollView
              className="flex-1"
              contentContainerStyle={{ paddingBottom: 8 }}
            >
              <Link href={"/(tabs)" as Href} asChild>
                <Pressable
                  className={`px-4 py-3 mx-2 rounded-[10px] ${
                    pathname === "/" || pathname === "/(tabs)"
                      ? "bg-accent"
                      : "hover:bg-accent/50 active:bg-accent"
                  }`}
                >
                  <Text className="text-base text-foreground">Search</Text>
                </Pressable>
              </Link>

              <Link href={"/(tabs)/history" as Href} asChild>
                <Pressable
                  className={`px-4 py-3 mx-2 rounded-[10px] ${
                    pathname === "/history" || pathname === "/(tabs)/history"
                      ? "bg-accent"
                      : "hover:bg-accent/50 active:bg-accent"
                  }`}
                >
                  <Text className="text-base text-foreground">History</Text>
                </Pressable>
              </Link>

              <View className="flex-row items-center justify-between px-6 pt-5 pb-1.5">
                <Text className="text-[13px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Search history
                </Text>
                {history.length > 0 ? (
                  <Pressable
                    onPress={clearHistory}
                    className="flex-row items-center gap-1 hover:opacity-70"
                  >
                    <Trash2 size={14} />
                    <Text className="text-[12px] text-muted-foreground">Clear</Text>
                  </Pressable>
                ) : null}
              </View>

              {history.length === 0 ? (
                <EmptyHistoryState />
              ) : (
                history.map((item, index) => {
                  const href = `/word/${encodeURIComponent(item.word)}`;
                  return (
                    <HistoryListItem
                      key={item.word}
                      word={item.word}
                      onPress={openWord}
                      onRemove={handleRemoveWord}
                      className="mx-2 px-2 rounded-[10px]"
                      bordered={index > 0}
                      active={pathname === href}
                    />
                  );
                })
              )}
            </ScrollView>

            <View className="border-t border-border/40 px-3 py-3">
              <Link href={"/(tabs)" as Href} asChild>
                <Pressable className="flex-row items-center gap-2 rounded-full hover:opacity-70 px-2 py-2">
                  <Home size={16} />
                  <Text className="text-sm text-foreground">Back to search</Text>
                </Pressable>
              </Link>
            </View>
          </>
        )}

        {isCollapsed ? (
          <View className="flex flex-col items-center gap-1 pt-3 px-1.5">
            <Pressable
              onPress={onCollapse}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent"
            >
              <BookText size={18} />
            </Pressable>
          </View>
        ) : null}
      </View>
    </>
  );
}

function WebShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const segments = useSegments();
  const onOnboarding = segments[0] === "onboarding";

  if (onOnboarding) {
    return <Slot />;
  }

  return (
    <View className="flex h-dvh w-full flex-row bg-sidebar">
      <WebSidebarContent
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
        isCollapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed((v) => !v)}
      />

      <View className="flex flex-1 min-w-0 flex-col">
        <View className="flex h-14 shrink-0 flex-row items-center justify-between gap-2 bg-sidebar px-3">
          <View className="flex-row items-center gap-2">
            <View className="md:hidden">
              <SidebarToggle onPress={() => setSidebarOpen(true)} />
            </View>
            <Text className="text-[15px] font-semibold text-foreground md:ml-2">
              LexiTech Dictionary
            </Text>
          </View>
          <ThemeToggle />
        </View>

        <View className="flex flex-1 min-h-0 flex-col overflow-hidden bg-background md:rounded-tl-xl md:border-t md:border-l md:border-border/40">
          <Slot />
        </View>
      </View>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <NavigationThemeProvider>
        <SearchHistoryProvider>
          <WordCacheProvider>
            <OnboardingGate>
              <WebShell />
            </OnboardingGate>
          </WordCacheProvider>
        </SearchHistoryProvider>
      </NavigationThemeProvider>
    </ThemeProvider>
  );
}
