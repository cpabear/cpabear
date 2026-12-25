import { useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import type { AppCard } from "@cpabear/core/app-content";
import { useTheme } from "@/theme";
import { cardLook } from "./cardLook";
import Rich from "./rich";

// A flashcard, which a tap turns over in 3D, like a page. Its back shows the
// question again, small, over the answer.

export default function Card({
  card,
  turned,
  onTurn,
}: {
  card: AppCard;
  turned: boolean;
  onTurn: () => void;
}): React.JSX.Element {
  const still = useReducedMotion();
  const angle = useSharedValue(turned ? 180 : 0);
  useEffect(() => {
    const to = turned ? 180 : 0;
    angle.set(still ? to : withTiming(to, { duration: 340 }));
  }, [turned, still, angle]);

  // Each side shows for its half of the turn.
  const front = useAnimatedStyle(() => ({
    opacity: angle.get() < 90 ? 1 : 0,
    transform: [{ perspective: 1400 }, { rotateY: `${-angle.get()}deg` }],
  }));
  const back = useAnimatedStyle(() => ({
    opacity: angle.get() < 90 ? 0 : 1,
    transform: [{ perspective: 1400 }, { rotateY: `${180 - angle.get()}deg` }],
  }));

  const answer = cardLook(card.back);
  return (
    <View style={{ flex: 1 }}>
      <Side style={front} shown={!turned} onPress={onTurn} hint="Shows the answer">
        <Rich text={card.front} look={{ ...cardLook(card.front), serif: true, color: "text" }} />
      </Side>
      <Side style={back} shown={turned} onPress={onTurn} hint="Shows the question">
        <Rich
          text={card.front}
          look={{ size: 16, centered: answer.centered, serif: true, color: "quiet" }}
        />
        <Rich text={card.back} look={{ ...answer, serif: true, color: "text" }} />
      </Side>
    </View>
  );
}

function Side({
  style,
  shown,
  onPress,
  hint,
  children,
}: {
  style: React.ComponentProps<typeof Animated.View>["style"];
  shown: boolean;
  onPress: () => void;
  hint: string;
  children: React.ReactNode;
}): React.JSX.Element {
  const theme = useTheme();
  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, { backgroundColor: theme.page }, style]}
      pointerEvents={shown ? "auto" : "none"}
      accessibilityElementsHidden={!shown}
      importantForAccessibility={shown ? "auto" : "no-hide-descendants"}
      aria-hidden={!shown}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onPress} accessibilityHint={hint} style={styles.side}>
          {children}
        </Pressable>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  side: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 24,
    gap: 20,
  },
});
