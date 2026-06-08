import { DrawerMenuButton } from "@/components/drawer-menu-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Tabs } from "expo-router";
import { Clock, Search } from "@/icons";
import { Platform, View } from "react-native";
import { useCSSVariable } from "uniwind";

export default function TabLayout() {
  const primary = useCSSVariable("--app-primary") as string;
  const muted = useCSSVariable("--app-muted-foreground") as string;
  const card = useCSSVariable("--app-card") as string;
  const border = useCSSVariable("--app-border") as string;
  const foreground = useCSSVariable("--app-foreground") as string;
  const background = useCSSVariable("--app-background") as string;
  const isWeb = Platform.OS === "web";

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitleStyle: {
          fontWeight: "600",
          fontSize: 17,
        },
        headerStyle: {
          backgroundColor: background,
        },
        headerTintColor: foreground,
        headerShadowVisible: false,
        headerLeft: isWeb
          ? undefined
          : () => (
              <View className="ml-1">
                <DrawerMenuButton />
              </View>
            ),
        headerRight: isWeb ? undefined : () => <ThemeToggle className="mr-3" />,
        tabBarActiveTintColor: primary,
        tabBarInactiveTintColor: muted,
        tabBarStyle: {
          backgroundColor: card,
          borderTopColor: border,
          height: Platform.OS === "ios" ? 88 : 64,
          paddingBottom: Platform.OS === "ios" ? 28 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
        },
        sceneStyle: {
          backgroundColor: background,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dictionary",
          tabBarLabel: "Search",
          tabBarIcon: ({ color, size }) => <Search size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarLabel: "History",
          tabBarIcon: ({ color, size }) => <Clock size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
