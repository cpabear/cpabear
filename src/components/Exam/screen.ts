import { useSyncExternalStore } from "react";

/** Whether the window matches a media query. The exam loads only in a browser. */
function createScreen(media: string) {
  const subscribe = (onChange: () => void) => {
    const query = window.matchMedia(media);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  };
  return (): boolean =>
    useSyncExternalStore(subscribe, () => window.matchMedia(media).matches, () => false);
}

/**
 * A phone, held upright or on its side, or a window as small. The screen the
 * exam copies is a wide desktop layout; here it is rearranged, in exam.css and
 * simulation.css, whose media queries repeat this one, and has no spreadsheet.
 */
export const useSmallScreen = createScreen("(max-width: 700px), (max-height: 500px)");

/** A phone, or a tablet held upright: narrower than a simulation's task column,
 *  whose tables then fit the screen. Repeated in simulation.css. */
export const useNarrowTask = createScreen("(max-width: 1010px), (max-height: 500px)");
