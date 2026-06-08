import "@/global.css";

import { AppLogo } from "@/components/app-logo";
import { EmptyHistoryState } from "@/components/feedback-states";
import { HistoryListItem } from "@/components/history-list-item";
import { ThemeToggle } from "@/components/theme-toggle";
import { SafeAreaView } from "@/components/tw";
import { useSearchHistory } from "@/context/search-history-context";
import { useWordCache } from "@/context/word-cache-context";
import { Icon } from "@/components/icon";
import { Trash2 } from "@/icons";

import React, { createContext, use, useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type DrawerContextValue = {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

export function DrawerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  return (
    <DrawerContext value={{ isOpen, openDrawer, closeDrawer }}>
      {children}
    </DrawerContext>
  );
}

export function useDrawer() {
  const context = use(DrawerContext);
  if (!context) {
    throw new Error("useDrawer must be used within a DrawerProvider");
  }
  return context;
}

/** Activity 4 — drawer menu with search history. */
export function DrawerContent({
  onNewSearch,
  onSelectWord,
}: {
  onNewSearch: () => void;
  onSelectWord: (word: string) => void;
}) {
  const { history, clearHistory, removeFromHistory } = useSearchHistory();
  const { clearCache, removeCachedEntries } = useWordCache();

  const handleClearHistory = () => {
    clearHistory();
    clearCache();
  };

  const handleRemoveWord = (word: string) => {
    removeFromHistory(word);
    removeCachedEntries(word);
  };

  return (
    <SafeAreaView className="flex-1 bg-sidebar" edges={["top", "bottom", "left"]}>
      <View className="px-5 pt-4 pb-5 flex-row items-center justify-between border-b border-border">
        <AppLogo size="sm" />
        <ThemeToggle />
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 16 }}>
        <Pressable
          onPress={onNewSearch}
          className="mx-4 mt-4 px-3 py-3 rounded-lg bg-primary-muted active:opacity-80"
        >
          <Text className="text-[15px] font-medium text-primary">New search</Text>
        </Pressable>

        <View className="flex-row items-center justify-between px-5 pt-6 pb-2">
          <Text className="text-[13px] font-medium text-muted-foreground">
            Search history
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
          <View className="px-5">
            <EmptyHistoryState />
          </View>
        ) : (
          history.map((item, index) => (
            <HistoryListItem
              key={item.word}
              word={item.word}
              onPress={onSelectWord}
              onRemove={handleRemoveWord}
              className="mx-4 px-0"
              bordered={index > 0}
            />
          ))
        )}
      </ScrollView>

      <View
        className="px-5 py-4 border-t border-border"
        style={{ borderTopWidth: StyleSheet.hairlineWidth }}
      >
        <Text className="text-[11px] text-muted-foreground text-center">
          LexiTech Solutions Ltd
        </Text>
      </View>
    </SafeAreaView>
  );
}
