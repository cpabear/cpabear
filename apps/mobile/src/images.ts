import type { ImageSource } from "expo-image";
import type { ExamSectionId } from "@cpabear/core/sections";

// The sections' 3D bears, copied from the site's pages (static/img/practice,
// flashcards, and home/sections in apps/web). Metro bundles only what is named
// in a require, so each has a line.

export type TabKind = "textbook" | "practice" | "flashcards";

export const bears: Record<TabKind, Record<ExamSectionId, ImageSource>> = {
  textbook: {
    far: require("@/assets/images/textbook-far.webp"),
    aud: require("@/assets/images/textbook-aud.webp"),
    reg: require("@/assets/images/textbook-reg.webp"),
    bar: require("@/assets/images/textbook-bar.webp"),
    isc: require("@/assets/images/textbook-isc.webp"),
    tcp: require("@/assets/images/textbook-tcp.webp"),
  },
  practice: {
    far: require("@/assets/images/practice-far.webp"),
    aud: require("@/assets/images/practice-aud.webp"),
    reg: require("@/assets/images/practice-reg.webp"),
    bar: require("@/assets/images/practice-bar.webp"),
    isc: require("@/assets/images/practice-isc.webp"),
    tcp: require("@/assets/images/practice-tcp.webp"),
  },
  flashcards: {
    far: require("@/assets/images/flashcards-far.webp"),
    aud: require("@/assets/images/flashcards-aud.webp"),
    reg: require("@/assets/images/flashcards-reg.webp"),
    bar: require("@/assets/images/flashcards-bar.webp"),
    isc: require("@/assets/images/flashcards-isc.webp"),
    tcp: require("@/assets/images/flashcards-tcp.webp"),
  },
};

export const logo = {
  light: require("@/assets/images/splash.png") as ImageSource,
  dark: require("@/assets/images/splash-dark.png") as ImageSource,
};
