import { useEffect } from "react";
import { useScrollController } from "@docusaurus/theme-common/internal";
import { readingLine } from "./page";

// Opening the panel on desktop narrows the chapter's column (and can fold
// the docs sidebar into a rail), and closing it widens the column again. The
// text wraps to a new width, so every line moves, and the browser keeps the
// scroll position in pixels: the reader would land somewhere else in the
// chapter. (Browsers' own scroll anchoring stands down when a width changes.)
// So the panel holds the reader's place: the line at the reading line stays
// at the same height in the window while the page settles.

/** How long the hold lasts, in milliseconds. The column changes in the frame
 *  after the click, and the sidebar folds a frame or two after that. */
const HOLD_MS = 500;
/** What the reader does to scroll, which ends the hold. */
const OWN = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

type ScrollEvents = { disable: () => void; enable: () => void };

/** Docusaurus's scroll controller, from the page's layout: while it is
 *  paused, its scroll handlers skip the hold's own scrolling, so the navbar
 *  neither hides nor comes back. */
let scrollEvents: ScrollEvents | null = null;

/** Hands the page's scroll controller to the hold. It lives in Docusaurus's
 *  layout, below the Root where the panel is mounted, so a component inside
 *  the layout (the navbar's Ask AI toggle) passes it on. */
export function useScrollEventsForHold(): void {
  const { disableScrollEvents, enableScrollEvents } = useScrollController();
  useEffect(() => {
    const handle = { disable: disableScrollEvents, enable: enableScrollEvents };
    scrollEvents = handle;
    return () => {
      if (scrollEvents === handle) scrollEvents = null;
    };
  }, [disableScrollEvents, enableScrollEvents]);
}

/** Where a spot in the chapter sits in the window, or null once it has left
 *  the page. */
type Measure = () => number | null;

type CaretDocument = Document & {
  caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
  caretRangeFromPoint?: (x: number, y: number) => Range | null;
};

/** The text at a point in the chapter, as the top of the line that holds
 *  it: one character, so the line is found again however the text wraps. */
function textAt(chapter: Element, x: number, y: number): Measure | null {
  const doc = document as CaretDocument;
  let node: Node | null = null;
  let offset = 0;
  if (doc.caretPositionFromPoint) {
    const position = doc.caretPositionFromPoint(x, y);
    if (position) ({ offsetNode: node, offset } = position);
  } else if (doc.caretRangeFromPoint) {
    const range = doc.caretRangeFromPoint(x, y);
    if (range) {
      node = range.startContainer;
      offset = range.startOffset;
    }
  }
  if (!node || node.nodeType !== Node.TEXT_NODE || !chapter.contains(node)) return null;
  const text = node as Text;
  // The first character that is drawn, from the caret on: spaces can
  // collapse to nothing.
  let start = Math.min(offset, text.length - 1);
  while (start < text.length && /\s/.test(text.data[start])) start++;
  if (start < 0 || start >= text.length) return null;
  const range = document.createRange();
  range.setStart(text, start);
  range.setEnd(text, start + 1);
  const measure = () => {
    if (!text.isConnected) return null;
    const rect = range.getClientRects()[0];
    return rect ? rect.top : null;
  };
  return measure() === null ? null : measure;
}

/** The chapter's block at the reading line, or the first one below it, by
 *  its top; past the chapter's end, the chapter's bottom edge. */
function blockAt(chapter: Element, y: number): Measure {
  for (const block of Array.from(chapter.children)) {
    if (block.getBoundingClientRect().bottom > y) {
      return () => (block.isConnected ? block.getBoundingClientRect().top : null);
    }
  }
  return () => (chapter.isConnected ? chapter.getBoundingClientRect().bottom : null);
}

/** Ends the hold under way, if any, and gives Docusaurus its scroll
 *  handlers back. */
let release: (() => void) | null = null;

/**
 * Keeps the line at the reading line where it is in the window while the
 * page makes room for the panel or takes the room back. Call it just before
 * the panel opens or closes. Each frame for HOLD_MS it measures where that
 * line has gone and scrolls by the difference, before the frame is drawn, so
 * the text never seems to move. The reader scrolling ends it. Desktop only:
 * on phones the panel is a sheet over the page, which keeps its layout.
 *
 * With `untilDone`, as while the reader drags the panel's edge, the hold
 * lasts until the function it returns is called, and HOLD_MS after.
 */
export function holdReadingPlace(options: { untilDone?: boolean } = {}): () => void {
  const none = () => {};
  release?.();
  if (!window.matchMedia("(min-width: 997px)").matches) return none;
  // At the top of the chapter, the top is the place.
  if (window.scrollY < 1) return none;
  const chapter = document.querySelector("article .markdown");
  if (!chapter) return none;
  const y = readingLine();
  // Text near the line's start, or further along where the start is a
  // control, such as a practice question's choices.
  const column = chapter.getBoundingClientRect();
  const measure =
    [8, column.width / 4, column.width / 2].reduce<Measure | null>(
      (found, x) => found ?? textAt(chapter, column.left + x, y),
      null,
    ) ?? blockAt(chapter, y);
  const top = measure();
  if (top === null) return none;

  let deadline = options.untilDone ? Infinity : performance.now() + HOLD_MS;
  const events = scrollEvents;
  events?.disable();
  let frame = 0;
  // The reader's own scrolling ends the hold and goes to Docusaurus's
  // handlers again.
  const end = () => {
    cancelAnimationFrame(frame);
    for (const name of OWN) window.removeEventListener(name, end, true);
    events?.enable();
    if (release === end) release = null;
  };
  release = end;
  for (const name of OWN) window.addEventListener(name, end, { capture: true, passive: true });

  const step = () => {
    const now = measure();
    if (now === null) {
      end();
      return;
    }
    const by = now - top;
    if (Math.abs(by) >= 0.5) window.scrollTo({ top: window.scrollY + by, behavior: "instant" });
    if (performance.now() < deadline) {
      frame = requestAnimationFrame(step);
      return;
    }
    // The last scroll's event fires in the next frame, before its animation
    // callbacks: let it pass while the handlers are paused.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(end);
    });
  };
  frame = requestAnimationFrame(step);
  return () => {
    if (release === end) deadline = performance.now() + HOLD_MS;
  };
}
