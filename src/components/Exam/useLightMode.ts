import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Keeps the whole window light while the exam view shows in the book's look.
 * The exam is light in both color modes, and the Ask AI panel beside it, whose
 * styles go by data-theme on <html>, is a part of the same screen. The reader's
 * own mode waits in data-reader-theme (SiteData/collect.ts reads it too), and is
 * back as soon as they leave the exam.
 */
export function useLightMode(on: boolean): void {
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!on) return undefined;
    // Not at once: on a page that has just opened, Docusaurus has yet to read
    // the reader's mode from the attribute.
    const frame = requestAnimationFrame(() => {
      stop.current = lighten();
    });
    return () => cancelAnimationFrame(frame);
  }, [on]);
  // Before the site is drawn again.
  useLayoutEffect(() => {
    if (!on) return undefined;
    return () => {
      stop.current?.();
      stop.current = null;
    };
  }, [on]);
}

/** Sets the light mode, and returns what puts the reader's back. */
function lighten(): () => void {
  const root = document.documentElement;
  const apply = () => {
    root.setAttribute("data-reader-theme", root.getAttribute("data-theme") ?? "light");
    root.setAttribute("data-theme", "light");
    observer.takeRecords();
  };
  // Docusaurus sets the mode again when the system's changes.
  const observer = new MutationObserver(apply);
  apply();
  observer.observe(root, { attributeFilter: ["data-theme"] });
  return () => {
    observer.disconnect();
    root.setAttribute("data-theme", root.getAttribute("data-reader-theme") ?? "light");
    root.removeAttribute("data-reader-theme");
  };
}
