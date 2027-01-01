import { View } from "react-native";
import { breakdownText, readBreakdown } from "@cpabear/core/breakdown";
import { useTheme } from "@/theme";
import Text from "../Text";

// A line of code taken apart (packages/core/src/breakdown.ts), as on the site:
// each named part over a brace, with a few words under it that say what it does.

export default function Breakdown({
  code,
  size,
  mono,
}: {
  code: string;
  size: number;
  mono: string;
}): React.JSX.Element {
  const theme = useTheme();
  const rows = readBreakdown(code);
  const type = { fontFamily: mono, letterSpacing: 0, lineHeight: Math.round(size * 1.35) };
  return (
    <View accessible accessibilityLabel={breakdownText(rows)} style={{ gap: size }}>
      {rows.map((row, i) => (
        <View
          key={i}
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            columnGap: size * 0.5,
            rowGap: size * 0.7,
          }}
        >
          {row.map((part, j) => (
            <View key={j} style={{ alignItems: "center", maxWidth: "100%" }}>
              <Text size={size * 0.9} color={part.name ? "link" : "text"} style={type}>
                {part.code}
              </Text>
              {part.name ? (
                <>
                  <View
                    style={{
                      alignSelf: "stretch",
                      height: 5,
                      borderColor: theme.accent,
                      borderWidth: 1,
                      borderTopWidth: 0,
                      borderBottomLeftRadius: 4,
                      borderBottomRightRadius: 4,
                    }}
                  />
                  <View style={{ width: 1, height: 5, backgroundColor: theme.accent }} />
                  <Text
                    size={size * 0.85}
                    color="quiet"
                    style={{ maxWidth: size * 9, textAlign: "center" }}
                  >
                    {part.name}
                  </Text>
                </>
              ) : null}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}
