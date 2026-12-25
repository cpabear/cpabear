import { getAskScreen } from "./screen";

// The Ask AI panel's width on desktop. custom.css sets the default,
// --ask-ai-width, on :root. The reader can drag the panel's inner edge to
// make it wider or narrower (Panel.tsx); the width they choose goes on
// <html> inline and into localStorage, so it holds across pages and visits.
// Double-clicking the edge goes back to the default.

const KEY = "cpabear-ask-ai-width";

/** The narrowest panel, in rem: the default's own floor. */
const MIN_REM = 22;
/** The widest panel, in rem, past which answers' lines grow too long. */
const MAX_REM = 60;
/** The room, in rem, kept beside the panel: for the chapter and the folded
 *  sidebar's rail, or for the exam's screen, which is laid out for a phone
 *  with less. custom.css has the same as --ask-ai-room. */
const ROOM_REM = { page: 36, exam: 44.75 };

function rem(): number {
  return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
}

/** The narrowest and widest the panel may be in this window, in pixels. */
export function widthLimits(): { min: number; max: number } {
  const r = rem();
  const min = MIN_REM * r;
  const kept = getAskScreen()?.kind === "exam" ? ROOM_REM.exam : ROOM_REM.page;
  const room = document.documentElement.clientWidth - kept * r;
  return { min, max: Math.max(min, Math.min(MAX_REM * r, room)) };
}

/** The width as CSS, held between the limits as the window changes. */
function asCss(px: number): string {
  return `clamp(${MIN_REM}rem, ${Math.round(px)}px, min(${MAX_REM}rem, 100vw - var(--ask-ai-room)))`;
}

/** Sets the panel's width, in pixels, held within the limits. Saves it
 *  when `save` is true, as at the end of a drag. */
export function setAskWidth(px: number, save = false): number {
  const { min, max } = widthLimits();
  const width = Math.min(max, Math.max(min, px));
  document.documentElement.style.setProperty("--ask-ai-width", asCss(width));
  if (save) {
    try {
      window.localStorage.setItem(KEY, String(Math.round(width)));
    } catch {
      // Storage blocked: the width lasts for this page.
    }
  }
  return width;
}

/** Goes back to the default width. */
export function resetAskWidth(): void {
  document.documentElement.style.removeProperty("--ask-ai-width");
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: nothing was saved.
  }
}

/** The width the reader chose, in pixels, or null for the default. */
export function savedAskWidth(): number | null {
  try {
    return Number(window.localStorage.getItem(KEY)) || null;
  } catch {
    // Storage blocked: the default.
    return null;
  }
}

/** Applies the width the reader chose before, if any. Called once, when
 *  Ask AI mounts. */
export function applySavedAskWidth(): void {
  const saved = savedAskWidth();
  if (saved) document.documentElement.style.setProperty("--ask-ai-width", asCss(saved));
}
