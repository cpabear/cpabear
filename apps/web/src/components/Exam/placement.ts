/**
 * Where a floating window goes once the reader has moved it. The place is kept
 * as it was left, and the stylesheet's own arithmetic brings the window back
 * into reach while the exam has less room than it had then: the browser window
 * was made smaller, or the Ask AI panel opened beside the exam. With the room
 * back, so is the window. `100cqw` and `100cqh` are the exam's room (screen.ts).
 */

export interface Placement {
  left: number;
  top: number;
  width: number;
  /** The exam's room when the window was put there. */
  room: { width: number; height: number };
}

/** How much of a window's top stays above the bottom edge: its title bar. */
const TITLE_BAR = 40;

/**
 * The style of a window in its place. A window that lay wholly in the exam
 * stays wholly in it; one that hung over the right or bottom edge, as some may
 * be dragged, hangs over it by as much as before.
 */
export function placedStyle(placement: Placement): { left: string; top: string } {
  const { left, top, width, room } = placement;
  const overRight = Math.max(0, left + width - room.width);
  const overBottom = Math.max(0, top + TITLE_BAR - room.height);
  return {
    left: `min(${left}px, max(0px, 100cqw - ${width - overRight}px))`,
    top: `min(${top}px, max(0px, 100cqh - ${TITLE_BAR - overBottom}px))`,
  };
}
