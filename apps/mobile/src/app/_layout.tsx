import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_400Regular_Italic } from "@expo-google-fonts/inter/400Regular_Italic";
import { Inter_500Medium } from "@expo-google-fonts/inter/500Medium";
import { Inter_600SemiBold } from "@expo-google-fonts/inter/600SemiBold";
import { SourceSerif4_400Regular } from "@expo-google-fonts/source-serif-4/400Regular";
import { SourceSerif4_400Regular_Italic } from "@expo-google-fonts/source-serif-4/400Regular_Italic";
import { SourceSerif4_600SemiBold } from "@expo-google-fonts/source-serif-4/600SemiBold";
import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { startContent } from "@/content/store";
import { fonts, useTheme } from "@/theme";

void SplashScreen.preventAutoHideAsync();
startContent();

/** So a screen opened from a link has the tabs under it. */
export const unstable_settings = { initialRouteName: "(tabs)" };

export default function Layout(): React.JSX.Element | null {
  const theme = useTheme();
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_400Regular_Italic,
    Inter_500Medium,
    Inter_600SemiBold,
    SourceSerif4_400Regular,
    SourceSerif4_400Regular_Italic,
    SourceSerif4_600SemiBold,
    [fonts.code]: require("@/assets/fonts/ArchivoExpanded-Medium.ttf"),
    [fonts.wordmark]: require("@/assets/fonts/Archivo-Medium.ttf"),
  });
  const ready = loaded || error !== null;
  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;

  const base = theme.dark ? DarkTheme : DefaultTheme;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider
        value={{
          ...base,
          colors: {
            ...base.colors,
            primary: theme.link,
            background: theme.page,
            card: theme.page,
            text: theme.text,
            border: theme.hairline,
          },
        }}
      >
        <StatusBar style="auto" />
        <Stack
          screenOptions={{
            headerShadowVisible: false,
            headerTintColor: theme.text,
            headerTitleStyle: { fontFamily: fonts.sansMedium, fontSize: 16 },
            headerTitleAlign: "center",
            headerBackButtonDisplayMode: "minimal",
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: "CPA Bear" }} />
          <Stack.Screen name="about" options={{ title: "About" }} />
          <Stack.Screen name="practice/session" options={{ title: "Practice" }} />
          <Stack.Screen name="flashcards/study" options={{ title: "Flashcards" }} />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
