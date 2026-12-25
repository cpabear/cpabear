import Constants from "expo-constants";
import { Image } from "expo-image";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Text from "@/components/Text";
import { SITE, useCatalog } from "@/content/store";
import { logo } from "@/images";
import { openOutside } from "@/links";
import { GUTTER, TAP, useTheme } from "@/theme";

const LINKS = [
  ["About CPA Bear", "/about"],
  ["What changed in the book", "/changelog"],
  ["License", "/license"],
  ["Terms of Service", "/terms"],
  ["Privacy Policy", "/privacy"],
] as const;

export default function About(): React.JSX.Element {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { catalog } = useCatalog();
  return (
    <ScrollView
      style={{ backgroundColor: theme.page }}
      contentContainerStyle={{
        width: "100%",
        maxWidth: 720,
        alignSelf: "center",
        paddingHorizontal: GUTTER,
        paddingTop: 24,
        paddingBottom: insets.bottom + 40,
      }}
    >
      <View style={{ alignItems: "center", gap: 12, marginBottom: 28 }}>
        <Image
          source={theme.dark ? logo.dark : logo.light}
          style={{ width: 104, height: 104 }}
          contentFit="contain"
          alt=""
        />
        <Text font="wordmark" size={20} style={{ letterSpacing: 1.3 }} accessibilityLabel="CPA Bear">
          CPABEAR
        </Text>
      </View>
      <Text style={{ lineHeight: 23 }}>
        A textbook, practice questions, and flashcards for all six sections of the CPA exam, following
        the 2027 CPA Exam Blueprints.
      </Text>
      <Text style={{ lineHeight: 23, marginTop: 14, marginBottom: 14 }}>
        CPA Bear is an independent project. It is not affiliated with or endorsed by the AICPA, NASBA, or
        Prometric.
      </Text>
      {LINKS.map(([label, path]) => (
        <Pressable
          key={path}
          accessibilityRole="link"
          onPress={() => openOutside(SITE + path)}
          style={({ pressed }) => ({ minHeight: TAP, justifyContent: "center", opacity: pressed ? 0.6 : 1 })}
        >
          <Text color="link">{label}</Text>
        </Pressable>
      ))}
      <Text size={13} color="quiet" style={{ marginTop: 18 }}>
        App {Constants.expoConfig?.version}
        {catalog ? `, book of ${catalog.version}` : ""}
      </Text>
    </ScrollView>
  );
}
