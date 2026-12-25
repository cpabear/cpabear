import { useEffect, useRef, useState } from "react";
import { useWindowDimensions } from "react-native";
import { WebView } from "react-native-webview";
import { SITE } from "@/content/store";
import { useTheme } from "@/theme";
import { pageUrl, setMode, setUp, type WebPageProps } from "./webPage";

/** The library's own default for the type's argument leaves it no props. */
type View = WebView<object>;

/** The site's own range for the size of its text. */
const scaleOf = (fontScale: number): number => Math.min(1.4, Math.max(0.8, fontScale));

export default function WebPage({ path, dark, onLink, onLoaded, onFailed }: WebPageProps) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  const view = useRef<View>(null);
  // The address keeps the mode the page opened in, so that a change of mode
  // does not load it again and lose the reader's place.
  const [uri] = useState(() => pageUrl(path, dark));
  useEffect(() => {
    view.current?.injectJavaScript(setMode(dark));
  }, [dark]);

  return (
    <WebView<object>
      ref={view}
      source={{ uri }}
      style={{ flex: 1, backgroundColor: theme.page }}
      originWhitelist={["https://*", "http://*"]}
      injectedJavaScriptBeforeContentLoaded={setUp(scaleOf(fontScale))}
      // The page follows the phone's text size itself (setUp).
      textZoom={100}
      onMessage={({ nativeEvent }) => {
        try {
          const { link } = JSON.parse(nativeEvent.data) as { link?: unknown };
          if (typeof link === "string") onLink(link);
        } catch {
          // Not one of the app's messages.
        }
      }}
      // Whatever still tries to leave the page opens outside the app.
      onShouldStartLoadWithRequest={({ url, isTopFrame }) => {
        if (url.startsWith(`${SITE}/`) || url.startsWith("about:") || isTopFrame === false) return true;
        onLink(url);
        return false;
      }}
      setSupportMultipleWindows={false}
      allowsBackForwardNavigationGestures={false}
      decelerationRate="normal"
      onLoadEnd={onLoaded}
      onError={onFailed}
      onHttpError={({ nativeEvent }) => {
        if (nativeEvent.url === uri) onFailed();
      }}
    />
  );
}
