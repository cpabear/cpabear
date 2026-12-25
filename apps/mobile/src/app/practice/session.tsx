import { router, Stack, useLocalSearchParams } from "expo-router";
import BookOpen from "lucide-react-native/icons/book-open";
import ChevronLeft from "lucide-react-native/icons/chevron-left";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { AppQuestion, AppQuestions } from "@cpabear/core/app-content";
import { plural } from "@cpabear/core/picks";
import {
  readSession,
  sessionItems,
  type SectionIndex,
  type SessionItem,
} from "@cpabear/core/practice/session";
import { Button, Message } from "@/components/controls";
import Question from "@/components/Question";
import { withCodes } from "@/components/SectionCode";
import Text from "@/components/Text";
import { useCatalog, useSections } from "@/content/store";
import { go } from "@/links";
import { GUTTER, useTheme } from "@/theme";

// A practice session: the questions its address names, one at a time. The
// address is the site's own (packages/core/src/practice/session.ts), so the
// same one opens the same questions in the same order in both.

/** The questions as the shared code expects them. */
const indexOf = (questions: AppQuestions): SectionIndex =>
  Object.fromEntries(
    Object.entries(questions).map(([uid, list]) => [
      uid,
      { mcq: list.map(({ id, textbook }) => [id, "", textbook ? 1 : 0]), tbs: [] },
    ]),
  );

export default function SessionScreen(): React.JSX.Element {
  const theme = useTheme();
  const params = useLocalSearchParams<Record<string, string>>();
  const { catalog } = useCatalog();
  const search = ["from", "textbook", "count", "order", "seed", "v"]
    .filter((key) => params[key])
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  const session = catalog && readSession(catalog.sections, `${search}&type=mcq`);
  const exams = session ? session.picks.map((pick) => pick.exam) : [];
  const { data, failed, retry } = useSections("questions", exams);

  const title = <Stack.Screen options={{ title: session?.title ?? "Practice" }} />;
  if (catalog && !session) return <Message text="There are no questions at this address." />;
  if (failed && !data) {
    return (
      <>
        {title}
        <Message
          text="The questions could not be downloaded. Once they are, they work without a connection."
          retry={retry}
        />
      </>
    );
  }
  if (!session || !data) {
    return (
      <>
        {title}
        <ActivityIndicator style={{ flex: 1 }} color={theme.quiet} />
      </>
    );
  }
  const items = sessionItems(session, new Map([...data].map(([id, qs]) => [id, indexOf(qs)])));
  const questions = new Map(
    [...data.values()].flatMap((section) =>
      Object.values(section).flatMap((list) => list.map((question) => [question.id, question] as const)),
    ),
  );
  return (
    <>
      {title}
      <Session key={session.url} items={items} questions={questions} />
    </>
  );
}

function Session({
  items,
  questions,
}: {
  items: SessionItem[];
  questions: ReadonlyMap<string, AppQuestion>;
}): React.JSX.Element {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  /** The place, or items.length for the results. */
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<Record<string, number | null>>({});
  /** Whether each question was right the first time. */
  const [first, setFirst] = useState<Record<string, boolean>>({});

  if (items.length === 0) return <Message text="These chapters have no such questions." />;
  if (at === items.length) return <Results items={items} first={first} onOpen={setAt} />;

  const { id, chapter } = items[at];
  const question = questions.get(id)!;
  const { tests } = question;
  const pick = (choice: number) => {
    setPicked({ ...picked, [id]: choice });
    if (!(id in first)) setFirst({ ...first, [id]: question.choices[choice].correct });
  };
  const last = at === items.length - 1;

  return (
    <View style={{ flex: 1, backgroundColor: theme.page }}>
      <ScrollView key={id} contentContainerStyle={styles.page}>
        <Question
          question={question}
          number={at + 1}
          picked={picked[id] ?? null}
          onPick={pick}
          onReset={() => setPicked({ ...picked, [id]: null })}
        />
        {tests && (picked[id] ?? null) !== null ? (
          <Pressable
            accessibilityRole="link"
            onPress={() => go(`${chapter.url}#${tests[0]}`)}
            style={({ pressed }) => [styles.source, { opacity: pressed ? 0.6 : 1 }]}
          >
            <BookOpen size={17} color={theme.link} />
            <Text color="link" style={{ flex: 1 }}>
              {withCodes(tests[1] === "Review Questions" ? chapter.title : `${chapter.title}: ${tests[1]}`)}
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>
      <View style={{ backgroundColor: theme.page, paddingBottom: insets.bottom }}>
        <Progress share={(at + 1) / items.length} />
        <View style={styles.dock}>
          <View style={styles.side}>
            <Button plain label="Previous" icon={ChevronLeft} disabled={at === 0} onPress={() => setAt(at - 1)} />
          </View>
          <Text size={14} color="quiet" maxFontSizeMultiplier={1.2} style={{ fontVariant: ["tabular-nums"] }}>
            {at + 1} of {items.length}
          </Text>
          <View style={[styles.side, { alignItems: "flex-end" }]}>
            <Button plain after label={last ? "Finish" : "Next"} icon={ChevronRight} onPress={() => setAt(at + 1)} />
          </View>
        </View>
      </View>
    </View>
  );
}

export function Progress({ share }: { share: number }): React.JSX.Element {
  const theme = useTheme();
  return (
    <View style={{ height: 2, backgroundColor: theme.hairline }}>
      <View style={{ height: 2, width: `${share * 100}%`, backgroundColor: theme.accent }} />
    </View>
  );
}

function Results({
  items,
  first,
  onOpen,
}: {
  items: SessionItem[];
  first: Record<string, boolean>;
  onOpen: (at: number) => void;
}): React.JSX.Element {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const answered = Object.keys(first).length;
  const right = Object.values(first).filter(Boolean).length;
  const missed = items.flatMap((item, at) => (first[item.id] === false ? [{ ...item, at }] : []));
  return (
    <ScrollView
      style={{ backgroundColor: theme.page }}
      contentContainerStyle={[styles.page, { paddingBottom: insets.bottom + 40 }]}
    >
      <Text font="sansBold" size={24} accessibilityRole="header">
        {answered === 0 ? "No questions answered" : `${right} of ${answered} right the first time`}
      </Text>
      {answered < items.length ? (
        <Text color="quiet" style={{ marginTop: 6 }}>
          You left {plural(items.length - answered, "question")} unanswered.
        </Text>
      ) : null}
      {missed.length > 0 ? (
        <View style={{ marginTop: 28 }}>
          <Text font="sansBold" size={16} style={{ marginBottom: 6 }}>
            Questions to go back to
          </Text>
          {missed.map(({ id, at, chapter }) => (
            <Pressable
              key={id}
              accessibilityRole="button"
              onPress={() => onOpen(at)}
              style={({ pressed }) => [styles.missed, { opacity: pressed ? 0.6 : 1 }]}
            >
              <Text color="link">Question {at + 1}</Text>
              <Text color="quiet" size={14} numberOfLines={1} style={{ flex: 1, textAlign: "right" }}>
                {withCodes(chapter.title)}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <View style={{ marginTop: 32, alignSelf: "flex-start", gap: 8 }}>
        <Button label="Done" onPress={() => (router.canGoBack() ? router.back() : router.replace("/practice"))} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: GUTTER,
    paddingTop: 16,
    paddingBottom: 40,
  },
  source: { minHeight: 44, flexDirection: "row", alignItems: "center", gap: 9, marginTop: 20 },
  dock: { flexDirection: "row", alignItems: "center", paddingHorizontal: GUTTER, paddingVertical: 4 },
  side: { flex: 1, alignItems: "flex-start" },
  missed: { minHeight: 44, flexDirection: "row", alignItems: "center", gap: 16 },
});
