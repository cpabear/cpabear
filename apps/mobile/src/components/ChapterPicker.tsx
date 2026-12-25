import X from "lucide-react-native/icons/x";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import type { AppCatalog, AppChapter } from "@cpabear/core/app-content";
import {
  chaptersOf,
  number,
  picksTitle,
  readPicks,
  togglePicks,
  writePicks,
  type Part,
} from "@cpabear/core/picks";
import { GUTTER, TAP, useTheme } from "@/theme";
import { Checkbox, IconButton, type Ticked } from "./controls";
import { withCodes } from "./SectionCode";
import Text from "./Text";

// Ticking chapters, for the Practice and Flashcards tabs. A choice may span
// sections.

export function usePicks(catalog: AppCatalog | null) {
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());
  const picks = catalog ? readPicks(catalog.sections, writePicks(catalog.sections, picked)) : [];
  return {
    picked,
    picks,
    chapters: picks.flatMap((pick) => pick.chapters),
    marked: new Set(picks.map((pick) => pick.exam)),
    toggle: (chapters: AppChapter[]) => setPicked(togglePicks(picked, chapters)),
    clear: () => setPicked(new Set()),
  };
}
export type Picks = ReturnType<typeof usePicks>;

const tickedOf = (chapters: AppChapter[], picked: ReadonlySet<string>): Ticked => {
  const count = chapters.filter((chapter) => picked.has(chapter.uid)).length;
  return count === 0 ? "none" : count === chapters.length ? "all" : "some";
};

/** A chapter, a part, or a whole section, with its box and its count. */
export function PickRow({
  label,
  heading = false,
  chapters,
  count,
  picks,
}: {
  label: string;
  heading?: boolean;
  chapters: AppChapter[];
  count: number;
  picks: Picks;
}): React.JSX.Element {
  const ticked = tickedOf(chapters, picks.picked);
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={`${label}, ${number(count)}`}
      accessibilityState={{ checked: ticked === "some" ? "mixed" : ticked === "all" }}
      onPress={() => picks.toggle(chapters)}
      style={({ pressed }) => [styles.row, heading && styles.heading, { opacity: pressed ? 0.6 : 1 }]}
    >
      <Checkbox ticked={ticked} />
      <Text font={heading ? "sansBold" : "sans"} size={heading ? 16 : 15} style={{ flex: 1 }}>
        {withCodes(label)}
      </Text>
      <Text size={13} color="quiet" style={{ fontVariant: ["tabular-nums"] }}>
        {number(count)}
      </Text>
    </Pressable>
  );
}

export const partChapters = (part: Part<AppChapter>, countOf: (c: AppChapter) => number) => ({
  chapters: part.chapters,
  count: part.chapters.reduce((sum, chapter) => sum + countOf(chapter), 0),
});

export const sectionChapters = chaptersOf<AppChapter>;

/** What is ticked, at the foot of the tab, and the button that starts it. */
export function Dock({
  catalog,
  picks,
  count,
  children,
}: {
  catalog: AppCatalog;
  picks: Picks;
  /** "120 questions". */
  count: string;
  children: React.ReactNode;
}): React.JSX.Element | null {
  const theme = useTheme();
  if (picks.chapters.length === 0) return null;
  return (
    <View
      style={[styles.dock, { backgroundColor: theme.page, borderTopColor: theme.hairline }]}
    >
      <View style={styles.dockRow}>
        <IconButton icon={X} label="Clear" onPress={picks.clear} />
        <View style={{ flex: 1 }}>
          <Text font="sansMedium" numberOfLines={1} maxFontSizeMultiplier={1.3}>
            {withCodes(picksTitle(catalog.sections, picks.picks))}
          </Text>
          <Text size={13} color="quiet" maxFontSizeMultiplier={1.3}>
            {count}
          </Text>
        </View>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: TAP, flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 6 },
  heading: { marginTop: 8 },
  dock: { borderTopWidth: 1 },
  dockRow: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
    paddingRight: GUTTER,
    paddingLeft: 4,
  },
});
