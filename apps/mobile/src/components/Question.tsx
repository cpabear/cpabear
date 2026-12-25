import Check from "lucide-react-native/icons/check";
import RotateCcw from "lucide-react-native/icons/rotate-ccw";
import X from "lucide-react-native/icons/x";
import { Pressable, StyleSheet, View } from "react-native";
import type { AppQuestion } from "@cpabear/core/app-content";
import { GUTTER, TAP, useTheme } from "@/theme";
import Rich from "./rich";
import Text from "./Text";

// A multiple-choice question, after the study view's (see "Practice questions"
// under Design Rules in AGENTS.md): a pick shows the result at once, with every
// choice's explanation under it, then the whole solution.

const SIZE = 16;
const look = { size: SIZE, serif: false, centered: false, color: "text" } as const;

export default function Question({
  question,
  number,
  picked,
  onPick,
  onReset,
}: {
  question: AppQuestion;
  number: number;
  /** The choice the reader picked, or null. */
  picked: number | null;
  onPick: (choice: number) => void;
  onReset: () => void;
}): React.JSX.Element {
  const theme = useTheme();
  const answered = picked !== null;
  const wasRight = answered && question.choices[picked].correct;

  return (
    <View>
      <Text font="sansBold" color="link" accessibilityRole="header">
        Question {number}
      </Text>
      <Text size={12} color="questionId" selectable>
        {question.id}
      </Text>
      <View style={{ marginTop: 14, marginBottom: 12 }}>
        <Rich text={question.stem} look={look} />
      </View>

      <View accessibilityRole="radiogroup">
        {question.choices.map((choice, i) => {
          const mine = picked === i;
          const wrong = mine && !choice.correct;
          const right = answered && choice.correct;
          const bar = right ? theme.rightAccent : wrong ? theme.wrongAccent : theme.track;
          return (
            <View
              key={i}
              style={[
                styles.choice,
                right && { backgroundColor: theme.rightFill },
                wrong && { backgroundColor: theme.wrongFill },
              ]}
            >
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ checked: mine, disabled: answered }}
                disabled={answered}
                onPress={() => onPick(i)}
                style={({ pressed }) => [styles.pick, { opacity: pressed ? 0.55 : 1 }]}
              >
                <View style={styles.slot}>
                  {right ? (
                    <Mark
                      icon={Check}
                      color={mine ? theme.onAccent : theme.right}
                      fill={mine ? theme.rightAccent : theme.dark ? "#1f4a30" : "#c4f3cd"}
                    />
                  ) : wrong ? (
                    <Mark icon={X} color={theme.onAccent} fill={theme.wrongAccent} />
                  ) : (
                    <View style={[styles.ring, { borderColor: theme.questionId }]} />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Rich text={choice.text} look={look} />
                </View>
              </Pressable>
              {answered ? (
                <View style={styles.note}>
                  <View style={[styles.bar, { backgroundColor: bar }]} />
                  <View style={{ flex: 1, gap: 4 }}>
                    {mine ? (
                      <Text font="sansBold" size={SIZE} color={wasRight ? "right" : "wrong"}>
                        {wasRight ? "Correct!" : "Not quite"}
                      </Text>
                    ) : null}
                    <Rich text={choice.note} look={look} />
                    {mine ? (
                      <Pressable
                        accessibilityRole="button"
                        onPress={onReset}
                        style={({ pressed }) => [styles.again, { opacity: pressed ? 0.5 : 1 }]}
                      >
                        <RotateCcw size={14} color={theme.text} />
                        <Text font="sansMedium" size={14}>
                          {wasRight ? "Reset question" : "Try again"}
                        </Text>
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              ) : null}
            </View>
          );
        })}
      </View>

      {answered ? (
        <View style={{ marginTop: 28, gap: 10 }}>
          <Text font="sansBold" color="quiet" size={14}>
            Explanation for Question {number}
          </Text>
          <Rich text={question.explanation} look={look} />
        </View>
      ) : null}
    </View>
  );
}

function Mark({ icon: Icon, color, fill }: { icon: typeof Check; color: string; fill: string }) {
  return (
    <View style={[styles.mark, { backgroundColor: fill }]}>
      <Icon size={12} color={color} strokeWidth={3.4} />
    </View>
  );
}

const styles = StyleSheet.create({
  // Each row reaches the edges of the screen, past the page's padding.
  choice: { marginHorizontal: -GUTTER, paddingHorizontal: GUTTER },
  pick: { minHeight: TAP, flexDirection: "row", gap: 12, paddingVertical: 11 },
  slot: { width: 18, height: 24, alignItems: "center", justifyContent: "center" },
  ring: { width: 16, height: 16, borderRadius: 8, borderWidth: 1.5 },
  mark: { width: 18, height: 18, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  note: { flexDirection: "row", gap: 20, paddingLeft: 8, paddingBottom: 14 },
  bar: { width: 2, borderRadius: 1 },
  again: { minHeight: TAP, flexDirection: "row", alignItems: "center", gap: 7, alignSelf: "flex-start" },
});
