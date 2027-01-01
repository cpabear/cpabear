/**
 * Where exhibit windows go. The simulation fills a fixed column on the left;
 * the rest of the screen, the workspace, is where exhibits open. Also which
 * side of its cell a numeric entry box opens on.
 */

/** A place on the screen, in px from its top left corner. */
export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** A window's place. A null height takes the height of the contents, up to a limit. */
export interface Rect extends Omit<Box, "height"> {
  height: number | null;
}

export interface Viewport {
  width: number;
  height: number;
}

/** The task's place in the exam's room, which depends on the look. */
export interface Pane {
  /** Its column ends here. */
  right: number;
  /** The workspace beside it starts here. */
  top: number;
  /** Kept between tiled windows. */
  gap: number;
  /** Kept clear under a window that lies over the task. */
  foot: number;
}

/** Kept clear under a window beside the task, as under the task itself. */
const BOTTOM_MARGIN = 10;

/** In the CPA exam's look, under the header ribbon and the toolbar. */
export const EXAM_PANE: Pane = { right: 997, top: 115, gap: 0, foot: BOTTOM_MARGIN };
/** In the book's look, whose bar is outside the exam's room, and whose card has
 *  Previous, Next, and Start over at its foot (book.css). */
export const BOOK_PANE: Pane = { right: 1004, top: 12, gap: 8, foot: 66 };
/** In the home page's preview, which has a narrower column for the task so that
 *  an exhibit has room beside it, from this width of the preview on
 *  (simulation.css). */
export const PREVIEW_PANE: Pane = { ...EXAM_PANE, right: 604 };
export const PREVIEW_WIDTH = 1069;
/** From the workspace's top to under the exhibits bar, when its links take two rows. */
const EXHIBITS_BAR = 197;

const GAP = 8;
const EDGE = 7;
const WINDOW_WIDTH = 820;
/** A window with no set height grows with its contents to this and no further. */
export const WINDOW_MAX_HEIGHT = 700;
const CASCADE_STEP = 35;
export const MIN_WINDOW_WIDTH = 300;
export const MIN_WINDOW_HEIGHT = 150;

/** The width a window has beside the task, or null where that is too little. */
function besideWidth(viewport: Viewport, pane: Pane): number | null {
  const width = viewport.width - (pane.right + GAP) - EDGE;
  return width >= MIN_WINDOW_WIDTH * 1.5 ? width : null;
}

/** The room kept clear under the exhibits' windows. */
export const bottomMargin = (viewport: Viewport, pane = EXAM_PANE): number =>
  besideWidth(viewport, pane) === null ? pane.foot : BOTTOM_MARGIN;

/**
 * The part of the screen exhibits open in and tile into: what lies beside the
 * task. On a screen with too little there, it is the lower right of the screen
 * instead, a window wide: over the task, but under the links to the exhibits.
 */
export function workspace(viewport: Viewport, pane = EXAM_PANE): Box {
  const width = besideWidth(viewport, pane);
  const top = width === null ? pane.top + EXHIBITS_BAR : pane.top;
  const height = Math.max(viewport.height - top - bottomMargin(viewport, pane), MIN_WINDOW_HEIGHT);
  if (width !== null) return { left: pane.right + GAP, top, width, height };
  const over = Math.max(Math.min(WINDOW_WIDTH, viewport.width - GAP - EDGE), MIN_WINDOW_WIDTH);
  return { left: Math.max(viewport.width - EDGE - over, GAP), top, width: over, height };
}

/**
 * The place of the nth window of a cascade: each a step down and to the right
 * of the one before, starting again from the corner when the screen runs out.
 * A window is no wider than the workspace, so the first never hides the task.
 */
export function cascadeRect(index: number, viewport: Viewport, pane = EXAM_PANE): Rect {
  const area = workspace(viewport, pane);
  const width = Math.min(WINDOW_WIDTH, area.width);
  const room = Math.max(
    1,
    Math.floor(
      Math.min(viewport.width - area.left - 120, viewport.height - area.top - 120) / CASCADE_STEP,
    ),
  );
  const step = (index % room) * CASCADE_STEP;
  // A step to the right stops short of pushing the close button off the screen.
  const furthest = Math.max(area.left, viewport.width - EDGE - width);
  return {
    left: Math.min(area.left + step, furthest),
    top: area.top + step,
    width,
    height: null,
  };
}

/**
 * Divides the workspace among `count` windows as the exam does: a grid of
 * about as many columns as rows, filled row by row, where a window with no
 * window under it stretches down to the bottom. Three windows are two side by
 * side with the first of them over the third, and the second at full height.
 */
export function tileRects(count: number, viewport: Viewport, pane = EXAM_PANE): Box[] {
  if (count <= 0) return [];
  const area = workspace(viewport, pane);
  const columns = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / columns);
  const { gap } = pane;
  const width = (area.width - gap * (columns - 1)) / columns;
  const height = Math.round((area.height - gap * (rows - 1)) / rows);
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / columns);
    const top = area.top + row * (height + gap);
    const below = i + columns < count;
    return {
      left: area.left + (i % columns) * (width + gap),
      top,
      width,
      height: below || row === rows - 1 ? height : area.top + area.height - top,
    };
  });
}

/** Keeps a moved window's title bar on the screen. */
export function clampPosition(
  left: number,
  top: number,
  width: number,
  viewport: Viewport,
): { left: number; top: number } {
  return {
    left: Math.min(Math.max(left, 80 - width), viewport.width - 80),
    top: Math.min(Math.max(top, 0), viewport.height - 40),
  };
}

/** The edge or corner a window is resized by, as compass points. */
export type Edge = "n" | "e" | "s" | "w" | "ne" | "se" | "sw" | "nw";

/** A window's box once the pointer has pulled one of its edges by (dx, dy). */
export function resizeBox(box: Box, edge: Edge, dx: number, dy: number, viewport: Viewport): Box {
  let { left, top, width, height } = box;
  if (edge.includes("e")) width = Math.max(MIN_WINDOW_WIDTH, box.width + dx);
  if (edge.includes("w")) {
    width = Math.max(MIN_WINDOW_WIDTH, box.width - dx);
    left = box.left + box.width - width;
  }
  if (edge.includes("s")) {
    // The bottom edge stops at the bottom of the screen, where it can be reached again.
    height = Math.max(MIN_WINDOW_HEIGHT, Math.min(box.height + dy, viewport.height - box.top));
  }
  if (edge.includes("n")) {
    // The top edge stops at the top of the screen, so the title bar stays in reach.
    const bottom = box.top + box.height;
    top = Math.max(0, Math.min(box.top + dy, bottom - MIN_WINDOW_HEIGHT));
    height = bottom - top;
  }
  return { left, top, width, height };
}

/** The room around a response cell, in px, to each edge of the area that scrolls it. */
export interface Room {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/** The side of its cell a numeric entry box opens on. */
export type PopoverSide = "right" | "left" | "top" | "bottom";

/**
 * Where a numeric entry box opens, by the exam's rule. It goes on the right of
 * its cell when there is room for it there, so that the row's label stays in
 * sight, and the cell is not at the top or bottom edge of the response area.
 * Failing that it goes on the left, then above, then below; with no room
 * anywhere, on the left.
 */
export function popoverSide(room: Room): PopoverSide {
  const clearOfEdges = room.top > 40 && room.bottom > 40;
  if (clearOfEdges && room.right > 235) return "right";
  if (clearOfEdges && room.left > 235) return "left";
  if (room.top > 115) return "top";
  if (room.bottom > 115) return "bottom";
  return "left";
}
