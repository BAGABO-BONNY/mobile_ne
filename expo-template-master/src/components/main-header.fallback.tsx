import { DrawerMenuButton } from "@/components/drawer-menu-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Stack } from "expo-router";

export function MainHeader() {
  return (
    <>
      <Stack.Toolbar placement="left" asChild>
        <DrawerMenuButton />
      </Stack.Toolbar>

      <Stack.Toolbar placement="right" asChild>
        <ThemeToggle className="mr-1" />
      </Stack.Toolbar>
    </>
  );
}
