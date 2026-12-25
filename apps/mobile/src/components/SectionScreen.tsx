import { Image } from "expo-image";
import { useRef } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { AppChapter, AppSection } from "@cpabear/core/app-content";
import { chaptersOf, type Part } from "@cpabear/core/picks";
import { EXAM_SECTIONS, examSection } from "@cpabear/core/sections";
import { refreshCatalog, useCatalog } from "@/content/store";
import { bears, type TabKind } from "@/images";
import { changeSettings, useSettings } from "@/settings";
import { GUTTER, TAP, useTheme } from "@/theme";
import { Message } from "./controls";
import Text from "./Text";
import Wave from "./Wave";

// What the three tabs share: the section's bear and name, the six sections to
// move between, and its chapters by part. Each tab adds its options, its rows,
// and a dock for what is ticked.

export default function SectionScreen({
  kind,
  count,
  action,
  options,
  first,
  partRow,
  row,
  dock,
  marked,
}: {
  kind: TabKind;
  /** What the section has, such as "1,012 cards". */
  count: (section: AppSection) => string;
  /** A button at the right of the name. */
  action?: React.ReactNode;
  options?: React.ReactNode;
  /** A row before the parts. */
  first?: (section: AppSection) => React.ReactNode;
  partRow?: (part: Part<AppChapter>) => React.ReactNode;
  row: (chapter: AppChapter) => React.ReactNode;
  dock?: React.ReactNode;
  /** The sections with something ticked, which carry a dot. */
  marked?: ReadonlySet<string>;
}): React.JSX.Element {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { section: id } = useSettings();
  const { catalog, failed } = useCatalog();
  const scroll = useRef<ScrollViewInstance>(null);
  const exam = examSection(id);
  const section = catalog?.sections.find((s) => s.id === id);

  return (
    <View style={{ flex: 1, backgroundColor: theme.page }}>
      <ScrollView
        ref={scroll}
        contentContainerStyle={[styles.page, { paddingTop: insets.top + 12 }]}
        contentInsetAdjustmentBehavior="never"
      >
        <View style={styles.head}>
          <Image source={bears[kind][exam.id]} style={styles.bear} contentFit="contain" alt="" />
          <View style={{ flex: 1 }}>
            <Text font="sansBold" size={21} accessibilityRole="header" style={{ lineHeight: 26 }}>
              {exam.name}
            </Text>
            <Text size={14} color="quiet" style={{ marginTop: 3 }}>
              {section ? count(section) : " "}
            </Text>
          </View>
          {action}
        </View>

        <View accessibilityRole="tablist" style={styles.tabs}>
          {EXAM_SECTIONS.map(({ id: other, code, name }) => {
            const on = other === id;
            return (
              <Pressable
                key={other}
                accessibilityRole="tab"
                accessibilityLabel={name}
                accessibilityState={{ selected: on }}
                onPress={() => {
                  changeSettings({ section: other });
                  scroll.current?.scrollTo({ y: 0, animated: false });
                }}
                style={styles.tab}
              >
                <Text
                  font="code"
                  size={15}
                  maxFontSizeMultiplier={1.2}
                  color={on ? "text" : "quiet"}
                  style={on && { color: theme.accent }}
                >
                  {code}
                </Text>
                <View style={[styles.under, on && { backgroundColor: theme.accent }]} />
                {marked?.has(other) ? (
                  <View style={[styles.dot, { backgroundColor: theme.accent }]} />
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {section ? (
          <>
            {options ? <View style={styles.options}>{options}</View> : null}
            {first?.(section)}
            {section.parts.map((part) => (
              <View key={part.label} style={styles.part}>
                <Wave />
                {partRow?.(part) ?? (
                  <Text font="sansBold" size={16} accessibilityRole="header" style={styles.label}>
                    {part.label}
                  </Text>
                )}
                {part.chapters.map(row)}
              </View>
            ))}
          </>
        ) : failed ? (
          <Message
            text="The book could not be downloaded. Check your connection."
            retry={() => void refreshCatalog()}
          />
        ) : (
          <ActivityIndicator style={{ marginTop: 64 }} color={theme.quiet} />
        )}
      </ScrollView>
      {dock}
    </View>
  );
}

export const countChapters = (section: AppSection): string => `${chaptersOf(section).length} chapters`;

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: GUTTER,
    paddingBottom: 48,
  },
  head: { flexDirection: "row", alignItems: "center", gap: 14, minHeight: 68 },
  bear: { width: 64, height: 64 },
  tabs: { flexDirection: "row", justifyContent: "space-between", marginTop: 10, marginBottom: 6 },
  tab: { minWidth: TAP, height: TAP, alignItems: "center", justifyContent: "center" },
  under: { position: "absolute", left: 3, right: 3, bottom: 3, height: 2, borderRadius: 1 },
  dot: { position: "absolute", top: 7, right: 0, width: 5, height: 5, borderRadius: 3 },
  options: { marginTop: 8 },
  part: { marginTop: 26 },
  label: { paddingTop: 14, paddingBottom: 4 },
});
