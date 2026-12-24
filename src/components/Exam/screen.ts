import { useSyncExternalStore } from "react";

// Small screens. The screen the exam copies is a wide desktop layout; on a
// phone it is rearranged, in exam.css and spreadsheet.css, whose media queries
// repeat these two.

/** A phone held upright, or a window as narrow. */
const NARROW = "(max-width: 760px)";
/** That, or a phone on its side. */
const SMALL = "(max-width: 760px), (max-height: 500px)";

export const isNarrow = (): boolean => window.matchMedia(NARROW).matches;

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(SMALL);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export const useSmallScreen = (): boolean =>
  useSyncExternalStore(subscribe, () => window.matchMedia(SMALL).matches, () => false);
