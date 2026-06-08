import { useAppTheme } from "@/context/theme-context";
import { Icon } from "@/components/icon";
import { cn } from "@/utils/tailwind";
import { Moon, Sun } from "@/icons";
import { Pressable } from "react-native";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, toggleTheme } = useAppTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityRole="button"
      accessibilityLabel={
        resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      className={cn(
        "w-9 h-9 rounded-lg bg-secondary items-center justify-center active:opacity-70",
        className,
      )}
    >
      <Icon
        icon={resolvedTheme === "dark" ? Sun : Moon}
        className="w-[17px] h-[17px] text-foreground"
      />
    </Pressable>
  );
}
