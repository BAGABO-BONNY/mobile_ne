import { PanelLeft } from "@/icons";
import { Pressable } from "react-native";

export function Sidebar(_props: {
  isOpen: boolean;
  onToggle: () => void;
  isCollapsed: boolean;
  onCollapse: () => void;
}) {
  return null;
}

export function SidebarToggle({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
    >
      <PanelLeft size={18} strokeWidth={1.5} />
    </Pressable>
  );
}
