import { Icon } from "@/components/icon";
import { AlertCircle, RefreshCw, SearchX, WifiOff, type LucideIcon } from "@/icons";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

type ErrorStateProps = {
  title: string;
  message: string;
  onRetry?: () => void;
  icon?: LucideIcon;
  compact?: boolean;
};

export function ErrorState({
  title,
  message,
  onRetry,
  icon: IconComponent = AlertCircle,
  compact = false,
}: ErrorStateProps) {
  return (
    <View
      className={
        compact
          ? "py-6 px-2 items-center"
          : "flex-1 items-center justify-center px-8 bg-background"
      }
    >
      <View className="w-16 h-16 rounded-full bg-secondary items-center justify-center mb-5">
        <Icon icon={IconComponent} className="w-8 h-8 text-muted-foreground" />
      </View>
      <Text className="text-[22px] font-bold text-foreground text-center">
        {title}
      </Text>
      <Text className="text-[16px] text-muted-foreground text-center mt-2 leading-relaxed">
        {message}
      </Text>
      {onRetry ? (
        <Pressable
          onPress={onRetry}
          className="mt-6 flex-row items-center gap-2 rounded-full bg-primary px-5 py-3 active:opacity-80"
        >
          <Icon icon={RefreshCw} className="w-4 h-4 text-primary-foreground" />
          <Text className="text-[15px] font-semibold text-primary-foreground">
            Try again
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function NotFoundState({
  word,
  onRetry,
  compact = false,
}: {
  word: string;
  onRetry?: () => void;
  compact?: boolean;
}) {
  return (
    <ErrorState
      compact={compact}
      icon={SearchX}
      title="Word not found"
      message={`We couldn't find a definition for "${word}". Check the spelling or try another word.`}
      onRetry={onRetry}
    />
  );
}

export function NetworkErrorState({
  onRetry,
  compact = false,
}: {
  onRetry?: () => void;
  compact?: boolean;
}) {
  return (
    <ErrorState
      compact={compact}
      icon={WifiOff}
      title="Connection problem"
      message="Unable to reach the dictionary service. Check your internet connection and try again."
      onRetry={onRetry}
    />
  );
}

export function LoadingState({ message = "Searching dictionary..." }: { message?: string }) {
  return (
    <View className="flex-1 items-center justify-center px-8 bg-background">
      <ActivityIndicator size="large" color="#666" style={{ marginBottom: 16 }} />
      <Text className="text-[16px] text-muted-foreground text-center">
        {message}
      </Text>
    </View>
  );
}

export function EmptyHistoryState() {
  return (
    <View className="py-6 px-2">
      <Text className="text-[14px] text-muted-foreground">
        Words you look up will show up here.
      </Text>
    </View>
  );
}
