import { useSyncExternalStore } from "react";

/**
 * A phone, held upright or on its side, or a window as small. The screen the
 * exam copies is a wide desktop layout; here it is rearranged, in exam.css,
 * whose media queries repeat this one, and has no spreadsheet.
 */
const SMALL = "(max-width: 700px), (max-height: 500px)";

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(SMALL);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export const useSmallScreen = (): boolean =>
  useSyncExternalStore(subscribe, () => window.matchMedia(SMALL).matches, () => false);
