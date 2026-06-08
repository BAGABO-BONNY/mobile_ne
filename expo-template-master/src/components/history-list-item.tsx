import { Icon } from "@/components/icon";
import { cn } from "@/utils/tailwind";
import { X } from "@/icons";
import { Pressable, Text, View } from "react-native";

type HistoryListItemProps = {
  word: string;
  onPress: (word: string) => void;
  onRemove: (word: string) => void;
  className?: string;
  bordered?: boolean;
  active?: boolean;
};

export function HistoryListItem({
  word,
  onPress,
  onRemove,
  className,
  bordered = false,
  active = false,
}: HistoryListItemProps) {
  return (
    <View
      className={cn(
        "flex-row items-center",
        bordered && "border-t border-border",
        className,
      )}
    >
      <Pressable
        onPress={() => onPress(word)}
        className={cn(
          "flex-1 py-3.5 active:opacity-80",
          active && "bg-accent",
        )}
      >
        <Text className="text-[16px] text-foreground capitalize">{word}</Text>
      </Pressable>

      <Pressable
        onPress={() => onRemove(word)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`Remove ${word} from history`}
        className="px-3 py-3.5 active:opacity-60"
      >
        <Icon icon={X} className="w-4 h-4 text-muted-foreground" />
      </Pressable>
    </View>
  );
}
