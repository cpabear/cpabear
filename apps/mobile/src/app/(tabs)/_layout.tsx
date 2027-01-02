import { Tabs } from "expo-router/js-tabs";
import type { LucideIcon } from "lucide-react-native";
import BookOpen from "lucide-react-native/icons/book-open";
import Layers from "lucide-react-native/icons/layers";
import PencilLine from "lucide-react-native/icons/pencil-line";
import type { ColorValue } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { fonts, useTheme } from "@/theme";

// The site's three parts, as in its navbar.

const icon =
  (Icon: LucideIcon) =>
  ({ color }: { color: ColorValue }) => <Icon size={23} color={color as string} strokeWidth={1.8} />;
const icons = { textbook: icon(BookOpen), practice: icon(PencilLine), flashcards: icon(Layers) };

export default function TabsLayout(): React.JSX.Element {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.link,
        tabBarInactiveTintColor: theme.quiet,
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingBottom: 5 + insets.bottom,
          backgroundColor: theme.page,
          borderTopColor: theme.hairline,
          elevation: 0,
        },
        tabBarItemStyle: { paddingTop: 4 },
        tabBarLabelStyle: { fontFamily: fonts.sansMedium, fontSize: 11, lineHeight: 16 },
      }}
    >
      <Tabs.Screen name="index" options={{ href: null }} />
      <Tabs.Screen name="textbooks" options={{ title: "Textbooks", tabBarIcon: icons.textbook }} />
      <Tabs.Screen name="practice" options={{ title: "Practice", tabBarIcon: icons.practice }} />
      <Tabs.Screen name="flashcards" options={{ title: "Flashcards", tabBarIcon: icons.flashcards }} />
    </Tabs>
  );
}
