import { Stack } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { chaptersOf } from "@cpabear/core/picks";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import { SITE, useCatalog } from "@/content/store";
import { go, openOutside } from "@/links";
import { placeOf } from "@/places";
import { changeSettings } from "@/settings";
import { useTheme } from "@/theme";
import { Message } from "./controls";
import ToTextbook from "./ToTextbook";
import WebPage from "./WebPage";

// A chapter, or a section's first page. It is the site's own page in a web view
// for now, which needs a connection. Links between chapters open as screens of
// the app, and links to anywhere else in the phone's browser.

export default function ChapterPage({ path, heading }: { path: string; heading?: string }) {
  const theme = useTheme();
  const { catalog } = useCatalog();
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const [attempt, setAttempt] = useState(0);
  const exam = EXAM_SECTIONS.find(({ textbook }) => path === textbook || path.startsWith(`${textbook}/`));
  if (!exam || !/^(\/[a-z0-9-]+)+$/.test(path)) return <ToTextbook />;
  const chapter = catalog?.sections.flatMap(chaptersOf).find(({ url }) => url === path);

  const open = (address: string) => {
    const place = placeOf(catalog, address, SITE);
    if (!place) return openOutside(address);
    if (place.section) changeSettings({ section: place.section });
    go(place.href);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.page }}>
      <Stack.Screen options={{ title: chapter?.title ?? (path === exam.textbook ? exam.name : "") }} />
      {state === "failed" ? (
        <Message
          text="This chapter could not be opened. Chapters need a connection for now."
          retry={() => {
            setState("loading");
            setAttempt(attempt + 1);
          }}
        />
      ) : (
        <WebPage
          key={attempt}
          path={heading ? `${path}#${heading}` : path}
          dark={theme.dark}
          onLink={open}
          onLoaded={() => setState((now) => (now === "failed" ? now : "loaded"))}
          onFailed={() => setState("failed")}
        />
      )}
      {state === "loading" ? (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.page, justifyContent: "center" }]}>
          <ActivityIndicator color={theme.quiet} />
        </View>
      ) : null}
    </View>
  );
}
