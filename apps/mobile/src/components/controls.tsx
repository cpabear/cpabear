import type { LucideIcon } from "lucide-react-native";
import Check from "lucide-react-native/icons/check";
import { Pressable, StyleSheet, Switch as NativeSwitch, View } from "react-native";
import { TAP, useTheme } from "@/theme";
import Text from "./Text";

// The small parts the screens share. Whatever a finger taps is at least TAP
// high.

export function Button({
  label,
  icon: Icon,
  after,
  plain = false,
  disabled = false,
  onPress,
}: {
  label: string;
  icon?: LucideIcon;
  /** Puts the icon after the label. */
  after?: boolean;
  /** Text alone, with no fill. */
  plain?: boolean;
  disabled?: boolean;
  onPress: () => void;
}): React.JSX.Element {
  const theme = useTheme();
  const color = plain ? theme.link : theme.onAccent;
  const mark = Icon ? <Icon size={17} color={color} strokeWidth={2} /> : null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        plain ? styles.plain : { backgroundColor: theme.accent },
        { opacity: disabled ? 0.35 : pressed ? 0.7 : 1 },
      ]}
    >
      {after ? null : mark}
      <Text font="sansMedium" size={15} style={{ color }} maxFontSizeMultiplier={1.3}>
        {label}
      </Text>
      {after ? mark : null}
    </Pressable>
  );
}

export function IconButton({
  icon: Icon,
  label,
  on,
  onPress,
}: {
  icon: LucideIcon;
  label: string;
  /** For one that turns something on and off. */
  on?: boolean;
  onPress: () => void;
}): React.JSX.Element {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={on === undefined ? undefined : { selected: on }}
      onPress={onPress}
      style={({ pressed }) => [styles.icon, { opacity: pressed ? 0.5 : 1 }]}
    >
      <Icon size={20} color={on ? theme.link : theme.text} strokeWidth={1.9} />
    </Pressable>
  );
}

/** A line of the options: what it is, and its control. */
export function Option({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.option}>
      <Text style={{ flexShrink: 1 }}>{label}</Text>
      {children}
    </View>
  );
}

export function Switch({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}): React.JSX.Element {
  const theme = useTheme();
  return (
    <Option label={label}>
      <NativeSwitch
        accessibilityLabel={label}
        value={on}
        onValueChange={onChange}
        trackColor={{ true: theme.accent, false: theme.dark ? theme.raised : "#d3d7dc" }}
        thumbColor="#ffffff"
        ios_backgroundColor={theme.track}
        // The knob's color in a browser, while on.
        {...{ activeThumbColor: "#ffffff" }}
      />
    </Option>
  );
}

export function Segments<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}): React.JSX.Element {
  const theme = useTheme();
  return (
    <Option label={label}>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={label}
        style={[styles.track, { backgroundColor: theme.track }]}
      >
        {options.map((option) => {
          const on = option.value === value;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => onChange(option.value)}
              hitSlop={{ top: 6, bottom: 6 }}
              style={[
                styles.segment,
                on && { backgroundColor: theme.raised, boxShadow: "0 1px 3px rgba(0, 0, 0, 0.14)" },
              ]}
            >
              <Text font="sansMedium" size={14} color={on ? "text" : "quiet"} maxFontSizeMultiplier={1.3}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Option>
  );
}

export type Ticked = "all" | "some" | "none";

/** The box alone: what holds it takes the tap. */
export function Checkbox({ ticked }: { ticked: Ticked }): React.JSX.Element {
  const theme = useTheme();
  const on = ticked !== "none";
  return (
    <View
      style={[
        styles.box,
        on
          ? { backgroundColor: theme.accent, borderColor: theme.accent }
          : { borderColor: theme.questionId },
      ]}
    >
      {ticked === "all" ? <Check size={14} color={theme.onAccent} strokeWidth={3} /> : null}
      {ticked === "some" ? <View style={[styles.dash, { backgroundColor: theme.onAccent }]} /> : null}
    </View>
  );
}

/** Something went wrong, or is on its way: a line in the middle of the room. */
export function Message({ text, retry }: { text: string; retry?: () => void }): React.JSX.Element {
  return (
    <View style={styles.message}>
      <Text color="quiet" style={{ textAlign: "center" }}>
        {text}
      </Text>
      {retry ? <Button plain label="Try again" onPress={retry} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: TAP,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingHorizontal: 18,
    borderRadius: 6,
  },
  plain: { paddingHorizontal: 4 },
  icon: { width: TAP, height: TAP, alignItems: "center", justifyContent: "center" },
  option: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  track: { flexDirection: "row", borderRadius: 8, padding: 3 },
  segment: {
    minWidth: 46,
    height: 32,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  dash: { width: 10, height: 2.5, borderRadius: 1 },
  message: { flexGrow: 1, alignItems: "center", justifyContent: "center", gap: 12, padding: 32 },
});
