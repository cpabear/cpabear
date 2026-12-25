import Svg, { Path } from "react-native-svg";
import { useTheme } from "@/theme";

/** The short wave that sets the parts of a page apart, as on the site: three
 *  waves on a phone, in the text color at 26%. */
export default function Wave(): React.JSX.Element {
  const theme = useTheme();
  return (
    <Svg width={48} height={8} viewBox="0 0 48 8" aria-hidden>
      <Path
        d="M1 4c2.6-4 5.2-4 7.7 0s5 4 7.6 0 5.2-4 7.7 0 5 4 7.6 0 5.2-4 7.7 0 5 4 7.7 0"
        fill="none"
        stroke={theme.text}
        strokeOpacity={0.26}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}
