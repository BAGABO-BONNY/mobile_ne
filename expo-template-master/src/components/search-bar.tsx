import { Icon } from "@/components/icon";
import { cn } from "@/utils/tailwind";
import { useCSSVariable } from "uniwind";
import { Search } from "@/icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

type SearchBarProps = {
  initialValue?: string;
  loading?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
  compact?: boolean;
  onSubmit: (word: string) => void;
};

export function SearchBar({
  initialValue = "",
  loading = false,
  autoFocus = false,
  placeholder = "Type a word…",
  compact = false,
  onSubmit,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialValue);
  const [validationError, setValidationError] = useState<string | null>(null);
  const mutedForeground = useCSSVariable("--app-muted-foreground") as string;
  const primary = useCSSVariable("--app-primary") as string;

  const handleSubmit = () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError("Enter a word to search.");
      return;
    }

    setValidationError(null);
    onSubmit(trimmed);
  };

  if (compact) {
    return (
      <View>
        <View
          className={cn(
            "flex-row items-center rounded-xl bg-secondary px-3 border",
            validationError ? "border-red-500" : "border-border",
          )}
        >
          <Icon icon={Search} className="w-4 h-4 text-muted-foreground mr-2" />
          <TextInput
            value={query}
            onChangeText={(text) => {
              setQuery(text);
              if (validationError && text.trim()) setValidationError(null);
            }}
            onSubmitEditing={handleSubmit}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!loading}
            placeholder={placeholder}
            placeholderTextColor={mutedForeground}
            returnKeyType="search"
            className="flex-1 text-[15px] text-foreground py-2.5"
          />
          <Pressable onPress={handleSubmit} disabled={loading} className="px-2 py-2">
            {loading ? (
              <ActivityIndicator size="small" color={primary} />
            ) : (
              <Text className="text-[14px] font-semibold text-primary">Go</Text>
            )}
          </Pressable>
        </View>
        {validationError ? (
          <Text className="text-[12px] text-red-500 mt-1.5">{validationError}</Text>
        ) : null}
      </View>
    );
  }

  return (
    <View>
      <View
        className={cn(
          "flex-row items-center rounded-xl bg-card px-4 border",
          validationError ? "border-red-500" : "border-border",
        )}
      >
        <Icon icon={Search} className="w-5 h-5 text-muted-foreground mr-3" />
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (validationError && text.trim()) setValidationError(null);
          }}
          onSubmitEditing={handleSubmit}
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus={autoFocus}
          editable={!loading}
          placeholder={placeholder}
          placeholderTextColor={mutedForeground}
          returnKeyType="search"
          className="flex-1 text-[17px] text-foreground py-3.5"
        />
      </View>

      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        className={cn(
          "mt-3 rounded-xl bg-primary py-3.5 items-center active:opacity-90",
          loading && "opacity-60",
        )}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-[16px] font-semibold text-primary-foreground">
            Search
          </Text>
        )}
      </Pressable>

      {validationError ? (
        <Text className="text-[13px] text-red-500 mt-2">{validationError}</Text>
      ) : null}
    </View>
  );
}
