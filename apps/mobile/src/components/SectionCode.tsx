import { Text as NativeText } from "react-native";
import { splitCodes } from "@cpabear/core/section-codes";
import { fonts } from "@/theme";

/** A text with any exam section's code in it (FAR, AUD, ...) set in the codes'
 *  own typeface, at the size and in the color of the text around it. */
export function withCodes(text: string): React.ReactNode {
  return (
    splitCodes(text)?.map((piece, i) =>
      piece.code ? (
        <NativeText key={i} style={{ fontFamily: fonts.code, letterSpacing: 0 }}>
          {piece.text}
        </NativeText>
      ) : (
        piece.text
      ),
    ) ?? text
  );
}
