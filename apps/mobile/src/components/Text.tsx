import { Text as NativeText, type TextProps } from "react-native";
import { fonts, useTheme, type Theme } from "@/theme";

type Color = "text" | "quiet" | "link" | "right" | "wrong" | "questionId" | "onAccent";

export type Props = TextProps & {
  font?: keyof typeof fonts;
  size?: number;
  color?: Color;
};

export const colorOf = (theme: Theme, color: Color): string => theme[color];

/** Text in the book's typefaces. It follows the size set in the phone's own
 *  settings, up to a limit that keeps the layout whole. */
export default function Text({
  font = "sans",
  size = 15,
  color = "text",
  style,
  ...rest
}: Props): React.JSX.Element {
  const theme = useTheme();
  return (
    <NativeText
      maxFontSizeMultiplier={1.6}
      style={[
        {
          fontFamily: fonts[font],
          fontSize: size,
          lineHeight: Math.round(size * 1.4),
          letterSpacing: font === "code" || font === "wordmark" ? 0 : -0.01 * size,
          color: colorOf(theme, color),
        },
        style,
      ]}
      {...rest}
    />
  );
}
