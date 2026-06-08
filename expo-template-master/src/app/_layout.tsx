import { LoadingState } from "@/components/feedback-states";
import {
  DrawerContent,
  DrawerProvider,
  useDrawer,
} from "@/components/drawer-content";
import { DrawerLayout } from "@/components/drawer-layout";
import { SearchHistoryProvider } from "@/context/search-history-context";
import { WordCacheProvider } from "@/context/word-cache-context";
import { ThemeProvider, useAppTheme } from "@/context/theme-context";
import "@/global.css";
import { isOnboardingComplete } from "@/utils/onboarding-storage";
import { buildWordDetailHref } from "@/utils/word-navigation";
import { useSystemBackgroundColor } from "@/utils/use-system-background-color";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Stack, useRouter, useSegments, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { useEffect, useState } from "react";

import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as RNTheme,
} from "expo-router/react-navigation";
import { Platform } from "react-native";
import { SafeAreaListener } from "react-native-safe-area-context";
import { Uniwind, useCSSVariable } from "uniwind";

const GLASS = isLiquidGlassAvailable();
const IS_WEB = Platform.OS === "web";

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

  if (IS_WEB) {
    return (
      <RNTheme value={resolvedTheme === "dark" ? AppDarkTheme : AppLightTheme}>
        {props.children}
      </RNTheme>
    );
  }

  return (
    <RNTheme value={resolvedTheme === "dark" ? AppDarkTheme : AppLightTheme}>
      <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
        {props.children}
      </SafeAreaListener>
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

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  useSystemBackgroundColor();

  return (
    <ThemeProvider>
      <NavigationThemeProvider>
        <SearchHistoryProvider>
          <WordCacheProvider>
            <KeyboardProvider>
              <OnboardingGate>
                <DrawerProvider>
                  <RootDrawer />
                </DrawerProvider>
              </OnboardingGate>
              <StatusBar style="auto" />
            </KeyboardProvider>
          </WordCacheProvider>
        </SearchHistoryProvider>
      </NavigationThemeProvider>
    </ThemeProvider>
  );
}

function RootDrawer() {
  const router = useRouter();
  const { isOpen, openDrawer, closeDrawer } = useDrawer();
  const segments = useSegments();
  const onOnboarding = segments[0] === "onboarding";

  if (onOnboarding) {
    return <StackLayout />;
  }

  return (
    <DrawerLayout
      open={isOpen}
      onOpen={openDrawer}
      onClose={closeDrawer}
      drawerContent={
        <DrawerContent
          onNewSearch={() => {
            closeDrawer();
            router.replace("/(tabs)" as Href);
          }}
          onSelectWord={(word) => {
            closeDrawer();
            router.replace(buildWordDetailHref(word));
          }}
        />
      }
    >
      <StackLayout />
    </DrawerLayout>
  );
}

function StackLayout() {
  const appForeground = useCSSVariable("--app-foreground") as string;
  const appBackground = useCSSVariable("--app-background") as string;

  return (
    <Stack
      screenOptions={{
        headerTransparent: GLASS,
        headerBackButtonDisplayMode: GLASS ? "minimal" : "default",
        headerTintColor: appForeground,
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: GLASS ? undefined : appBackground,
        },
        contentStyle: {
          backgroundColor: appBackground,
        },
      }}
    >
      <Stack.Screen
        name="onboarding"
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />

      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="word/[word]"
        options={{
          title: "Definition",
          headerLargeTitleShadowVisible: false,
        }}
      />
    </Stack>
  );
}
