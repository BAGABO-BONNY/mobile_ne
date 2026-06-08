import { Icon } from "@/components/icon";
import { useDrawer } from "@/components/drawer-content";
import { Menu } from "@/icons";
import { Pressable } from "react-native";

export function DrawerMenuButton({ className }: { className?: string }) {
  const { openDrawer } = useDrawer();

  return (
    <Pressable
      onPress={openDrawer}
      accessibilityRole="button"
      accessibilityLabel="Open search history drawer"
      className={`p-2 -ml-1 active:opacity-60 ${className ?? ""}`}
    >
      <Icon icon={Menu} className="w-6 h-6 text-foreground" />
    </Pressable>
  );
}
