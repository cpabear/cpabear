import { router, Stack, useLocalSearchParams } from "expo-router";
import ChevronLeft from "lucide-react-native/icons/chevron-left";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import Shuffle from "lucide-react-native/icons/shuffle";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, useWindowDimensions, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";
import type { AppCard, AppCards, AppChapter } from "@cpabear/core/app-content";
import { cardKey } from "@cpabear/core/flashcards/address";
import { picksTitle, readPicks, type Pick } from "@cpabear/core/picks";
import { newSeed, readSeed, shuffled } from "@cpabear/core/shuffle";
import Card from "@/components/Card";
import { Button, IconButton, Message } from "@/components/controls";
import { withCodes } from "@/components/SectionCode";
import Text from "@/components/Text";
import { useCatalog, useSections } from "@/content/store";
import { go } from "@/links";
import { GUTTER, useTheme } from "@/theme";
import { Progress } from "../practice/session";

// Studying flashcards, one at a time: a tap turns the card, a drag goes to the
// next one or the one before. The address is the site's own
// (packages/core/src/flashcards/session.ts).

type StudyCard = { key: string; card: AppCard; chapter: AppChapter };

const cardsOf = (picks: Pick<AppChapter>[], sections: ReadonlyMap<string, AppCards>): StudyCard[] =>
  picks.flatMap(({ exam, chapters }) =>
    chapters.flatMap((chapter) =>
      (sections.get(exam)?.[chapter.uid] ?? []).map((card) => ({
        key: cardKey(chapter.uid, card.id),
        card,
        chapter,
      })),
    ),
  );

export default function StudyScreen(): React.JSX.Element {
  const theme = useTheme();
  const { deck, shuffle, card } = useLocalSearchParams<{ deck?: string; shuffle?: string; card?: string }>();
  const { catalog } = useCatalog();
  const picks = catalog ? readPicks(catalog.sections, deck ?? null) : [];
  const { data, failed, retry } = useSections("cards", picks.map((pick) => pick.exam));

  if (catalog && picks.length === 0) return <Message text="There are no cards at this address." />;
  const title = (
    <Stack.Screen options={{ title: catalog ? picksTitle(catalog.sections, picks) : "Flashcards" }} />
  );
  if (failed && !data) {
    return (
      <>
        {title}
        <Message
          text="The cards could not be downloaded. Once they are, they work without a connection."
          retry={retry}
        />
      </>
    );
  }
  if (!data) {
    return (
      <>
        {title}
        <ActivityIndicator style={{ flex: 1 }} color={theme.quiet} />
      </>
    );
  }
  return (
    <>
      {title}
      <Study cards={cardsOf(picks, data)} firstSeed={readSeed(shuffle ?? null)} firstCard={card} />
    </>
  );
}

function Study({
  cards: inOrder,
  firstSeed,
  firstCard,
}: {
  cards: StudyCard[];
  firstSeed: number | null;
  firstCard?: string;
}): React.JSX.Element {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const still = useReducedMotion();
  const [seed, setSeed] = useState(firstSeed);
  const cards = seed === null ? inOrder : shuffled(inOrder, seed, ({ key }) => key);
  const [key, setKey] = useState(firstCard ?? null);
  const [turned, setTurned] = useState(false);
  const x = useSharedValue(0);

  const at = Math.max(0, cards.findIndex((card) => card.key === key));
  const hasPrevious = at > 0;
  const hasNext = at < cards.length - 1;

  /** Shows the card this many places on, which comes in from its side. */
  const show = (step: 1 | -1) => {
    setKey(cards[at + step].key);
    setTurned(false);
    x.set(still ? 0 : step * width);
    x.set(withTiming(0, { duration: 180 }));
  };
  const move = (step: 1 | -1) => {
    if (still) show(step);
    else {
      x.set(
        withTiming(-step * width, { duration: 140 }, (done) => {
          "worklet";
          if (done) scheduleOnRN(show, step);
        }),
      );
    }
  };

  const drag = usePanGesture({
    activeOffsetX: [-14, 14],
    failOffsetY: [-12, 12],
    onUpdate: (event) => {
      "worklet";
      // A card with none on that side gives way a little, and springs back.
      const stuck = event.translationX > 0 ? !hasPrevious : !hasNext;
      x.set(event.translationX * (stuck ? 0.25 : 1));
    },
    onDeactivate: (event) => {
      "worklet";
      const step = event.translationX < 0 ? 1 : -1;
      const far = Math.abs(event.translationX) > width * 0.25;
      const quick = Math.abs(event.velocityX) > 500 && event.velocityX * event.translationX > 0;
      if ((far || quick) && (step === 1 ? hasNext : hasPrevious)) scheduleOnRN(move, step);
      else x.set(withSpring(0, { duration: 350, dampingRatio: 1 }));
    },
  });
  const slide = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));

  if (cards.length === 0) return <Message text="These chapters have no cards." />;
  const { card, chapter } = cards[at];
  return (
    <View style={{ flex: 1, backgroundColor: theme.page, overflow: "hidden" }}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <IconButton
              icon={Shuffle}
              label={seed === null ? "Shuffle" : "Put the cards in order"}
              on={seed !== null}
              onPress={() => {
                // From the start, so that every card comes up.
                setSeed(seed === null ? newSeed() : null);
                setKey(null);
                setTurned(false);
              }}
            />
          ),
        }}
      />
      <GestureDetector gesture={drag}>
        <Animated.View style={[{ flex: 1 }, slide]}>
          <Card key={cards[at].key} card={card} turned={turned} onTurn={() => setTurned(!turned)} />
        </Animated.View>
      </GestureDetector>
      <View style={{ backgroundColor: theme.page, paddingBottom: insets.bottom }}>
        <Pressable
          accessibilityRole="link"
          accessibilityHint="Opens the chapter"
          onPress={() => go(`${chapter.url}#${card.tests[0]}`)}
          style={({ pressed }) => [styles.source, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Text size={14} color="quiet" numberOfLines={1} style={{ flexShrink: 1 }}>
            {withCodes(chapter.title)}
          </Text>
          <Text size={14} color="quiet" style={{ fontVariant: ["tabular-nums"] }}>
            {at + 1} of {cards.length}
          </Text>
        </Pressable>
        <Progress share={(at + 1) / cards.length} />
        <View style={styles.dock}>
          <View style={styles.side}>
            <Button plain label="Previous" icon={ChevronLeft} disabled={!hasPrevious} onPress={() => move(-1)} />
          </View>
          <Button label={turned ? "Hide answer" : "Show answer"} onPress={() => setTurned(!turned)} />
          <View style={[styles.side, { alignItems: "flex-end" }]}>
            {hasNext ? (
              <Button plain after label="Next" icon={ChevronRight} onPress={() => move(1)} />
            ) : (
              <Button
                plain
                label="Finish"
                onPress={() => (router.canGoBack() ? router.back() : router.replace("/flashcards"))}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  source: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: GUTTER,
  },
  dock: { flexDirection: "row", alignItems: "center", paddingHorizontal: GUTTER, paddingVertical: 8 },
  side: { flex: 1, alignItems: "flex-start" },
});
