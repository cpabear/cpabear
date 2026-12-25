import { useColorScheme } from "react-native";

// The book's palette, Glacier, and its typefaces. DESIGN.md holds the values
// and what each is for; keep the two in step.

const light = {
  page: "#ffffff",
  text: "#1c1e21",
  /** Labels, counts, and anything that should not lead. */
  quiet: "#606770",
  hairline: "#ebedf0",
  /** Behind segments and the tracks of switches. */
  track: "#ebedf0",
  raised: "#ffffff",
  link: "#008940",
  accent: "#00ab4f",
  onAccent: "#ffffff",
  right: "#007f38",
  rightFill: "#ecfdef",
  rightAccent: "#00ab4f",
  wrong: "#db0017",
  wrongFill: "#fff5f4",
  wrongAccent: "#ff5e55",
  highlight: "#fef925",
  onHighlight: "#1c1e21",
  questionId: "#b4b9c1",
};

const dark: typeof light = {
  page: "#1b1b1d",
  text: "#f0f0f0",
  quiet: "#8d949e",
  hairline: "#2c2d30",
  track: "#2c2d30",
  raised: "#47484c",
  link: "#30c162",
  accent: "#30c162",
  onAccent: "#ffffff",
  right: "#30c162",
  rightFill: "#1d2a23",
  rightAccent: "#30c162",
  wrong: "#ff7f73",
  wrongFill: "#302425",
  wrongAccent: "#ff7f73",
  highlight: "#f1eb00",
  onHighlight: "#1c1e21",
  questionId: "#575757",
};

export type Theme = typeof light & { dark: boolean };

const themes: Record<"light" | "dark", Theme> = {
  light: { ...light, dark: false },
  dark: { ...dark, dark: true },
};

/** The colors of the phone's light or dark mode. */
export const useTheme = (): Theme => themes[useColorScheme() === "dark" ? "dark" : "light"];

/** Inter for the interface and the questions, Source Serif 4 for the cards, as
 *  on the site. Each weight is a font of its own on a phone, so set a family
 *  and never a fontWeight. */
export const fonts = {
  sans: "Inter_400Regular",
  sansItalic: "Inter_400Regular_Italic",
  sansMedium: "Inter_500Medium",
  sansBold: "Inter_600SemiBold",
  serif: "SourceSerif4_400Regular",
  serifItalic: "SourceSerif4_400Regular_Italic",
  serifBold: "SourceSerif4_600SemiBold",
  /** The six sections' codes. It has their letters and no others. */
  code: "ArchivoExpanded-Medium",
  /** "CPABEAR" alone. */
  wordmark: "Archivo-Medium",
} as const;

/** The least a finger needs. */
export const TAP = 44;
/** The space at the sides of a page. */
export const GUTTER = 16;
