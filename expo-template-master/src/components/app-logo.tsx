import { cn } from "@/utils/tailwind";
import { Text, View } from "react-native";

type AppLogoProps = {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  light?: boolean;
  className?: string;
};

const sizes = {
  sm: { mark: 36, title: 16, subtitle: 11 },
  md: { mark: 44, title: 20, subtitle: 12 },
  lg: { mark: 56, title: 26, subtitle: 13 },
};

export function AppLogo({
  size = "md",
  showWordmark = true,
  light = false,
  className,
}: AppLogoProps) {
  const s = sizes[size];

  return (
    <View className={cn("flex-row items-center gap-3", className)}>
      <View
        className="rounded-xl bg-primary items-center justify-center"
        style={{ width: s.mark, height: s.mark }}
      >
        <Text
          className="font-bold text-primary-foreground"
          style={{ fontSize: s.title }}
        >
          L
        </Text>
      </View>

      {showWordmark ? (
        <View>
          <Text
            className={cn(
              "font-semibold tracking-tight",
              light ? "text-primary-foreground" : "text-foreground",
            )}
            style={{ fontSize: s.title }}
          >
            LexiTech
          </Text>
          <Text
            className={cn(
              "font-medium",
              light ? "text-primary-foreground/75" : "text-muted-foreground",
            )}
            style={{ fontSize: s.subtitle }}
          >
            Dictionary
          </Text>
        </View>
      ) : null}
    </View>
  );
}
