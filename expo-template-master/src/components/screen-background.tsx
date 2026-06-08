import { cn } from "@/utils/tailwind";
import { View, type ViewProps } from "react-native";

export function ScreenBackground({
  children,
  className,
  ...props
}: ViewProps & { children: React.ReactNode }) {
  return (
    <View className={cn("flex-1 bg-background", className)} {...props}>
      {children}
    </View>
  );
}
