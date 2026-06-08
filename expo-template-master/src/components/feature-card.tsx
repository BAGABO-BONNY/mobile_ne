import { cn } from "@/utils/tailwind";
import type { LucideIcon } from "@/icons";
import { Text, View } from "react-native";
import { Icon } from "./icon";

export function FeatureCard({
  icon,
  title,
  description,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <View
      className={cn(
        "flex-row items-start gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-card",
        className,
      )}
    >
      <View className="w-11 h-11 rounded-xl bg-primary-muted items-center justify-center">
        <Icon icon={icon} className="w-5 h-5 text-primary" />
      </View>
      <View className="flex-1">
        <Text className="text-[16px] font-semibold text-foreground">{title}</Text>
        <Text className="text-[14px] text-muted-foreground mt-1 leading-relaxed">
          {description}
        </Text>
      </View>
    </View>
  );
}

export function InfoBanner({ children }: { children: string }) {
  return (
    <View className="rounded-2xl border border-primary/15 bg-primary-muted px-4 py-3">
      <Text className="text-[14px] text-foreground leading-relaxed">{children}</Text>
    </View>
  );
}
