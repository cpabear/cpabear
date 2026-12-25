import { describe, expect, it } from "vitest";

import {
  BOOK_PANE,
  EXAM_PANE,
  bottomMargin,
  cascadeRect,
  clampPosition,
  popoverSide,
  resizeBox,
  tileRects,
  workspace,
} from "./layout";

describe("exhibit window layout", () => {
  const hd = { width: 1920, height: 1080 };

  it("finds the workspace beside the task", () => {
    expect(workspace(hd)).toEqual({ left: 1005, top: 115, width: 908, height: 955 });
  });

  it("opens windows in a cascade", () => {
    expect(cascadeRect(0, hd)).toEqual({ left: 1005, top: 115, width: 820, height: null });
    expect(cascadeRect(1, hd)).toEqual({ left: 1040, top: 150, width: 820, height: null });
  });

  it("steps a cascade down but no further right than the window fits", () => {
    expect(cascadeRect(3, hd)).toEqual({ left: 1093, top: 220, width: 820, height: null });
    const small = { width: 1366, height: 768 };
    expect(cascadeRect(2, small)).toEqual({ left: 539, top: 382, width: 820, height: null });
  });

  it("starts a cascade again before it leaves the screen", () => {
    const rects = Array.from({ length: 40 }, (_, i) => cascadeRect(i, hd));
    for (const rect of rects) {
      expect(rect.left).toBeLessThan(hd.width - 100);
      expect(rect.top).toBeLessThan(hd.height - 100);
    }
    expect(rects.some((rect, i) => i > 0 && rect.left === 1005)).toBe(true);
  });

  it("tiles two windows side by side", () => {
    expect(tileRects(2, hd)).toEqual([
      { left: 1005, top: 115, width: 454, height: 955 },
      { left: 1459, top: 115, width: 454, height: 955 },
    ]);
  });

  it("tiles one window over the whole workspace, and none at all", () => {
    expect(tileRects(1, hd)).toEqual([workspace(hd)]);
    expect(tileRects(0, hd)).toEqual([]);
  });

  it("tiles three as the exam does, the second window at full height", () => {
    expect(tileRects(3, hd)).toEqual([
      { left: 1005, top: 115, width: 454, height: 478 },
      { left: 1459, top: 115, width: 454, height: 955 },
      { left: 1005, top: 593, width: 454, height: 478 },
    ]);
  });

  it("tiles four as a square, and stretches down a window with none under it", () => {
    const four = tileRects(4, hd);
    expect(new Set(four.map((r) => `${r.left},${r.top}`)).size).toBe(4);
    expect(four.every((r) => r.width === 454 && r.height === 478)).toBe(true);
    const five = tileRects(5, hd);
    expect(five.map((r) => r.height)).toEqual([478, 478, 955, 478, 478]);
  });

  it("covers the workspace when tiled, to within a pixel row", () => {
    for (const count of [1, 2, 3, 4, 5, 7]) {
      const area = tileRects(count, hd).reduce((sum, r) => sum + r.width * r.height, 0);
      expect(Math.abs(area - 908 * 955)).toBeLessThanOrEqual(908);
    }
  });

  it("narrows a window to a workspace that is narrower than one", () => {
    const laptop = { width: 1600, height: 900 };
    expect(workspace(laptop)).toEqual({ left: 1005, top: 115, width: 588, height: 775 });
    expect(cascadeRect(0, laptop)).toEqual({ left: 1005, top: 115, width: 588, height: null });
  });

  it("lays windows over the task, under the exhibit links, on a screen with no room beside it", () => {
    const small = { width: 1366, height: 768 };
    const area = workspace(small);
    expect(area).toEqual({ left: 539, top: 312, width: 820, height: 446 });
    expect(area.left).toBeLessThan(EXAM_PANE.right);
    expect(area.top).toBeGreaterThan(EXAM_PANE.top);
    expect(cascadeRect(0, small)).toEqual({ left: 539, top: 312, width: 820, height: null });
    expect(tileRects(2, small).map((r) => r.left)).toEqual([539, 949]);
  });

  it("starts the workspace at the card's own margin in the book's look", () => {
    const room = { width: 1920, height: 1024 };
    expect(workspace(room, BOOK_PANE)).toEqual({ left: 1012, top: 12, width: 901, height: 1002 });
    expect(cascadeRect(1, room, BOOK_PANE)).toEqual({ left: 1047, top: 47, width: 820, height: null });
    expect(tileRects(1, room, BOOK_PANE)).toEqual([workspace(room, BOOK_PANE)]);
  });

  it("leaves a gap between tiled windows in the book's look", () => {
    const [first, second, third] = tileRects(3, { width: 1920, height: 1024 }, BOOK_PANE);
    expect(second.left - (first.left + first.width)).toBe(8);
    expect(third.top - (first.top + first.height)).toBe(8);
    expect(second.left + second.width).toBe(1913);
    expect([second, third].map((r) => r.top + r.height)).toEqual([1014, 1014]);
  });

  it("keeps the card's foot clear in the book's look, when windows lie over the task", () => {
    const laptop = { width: 1440, height: 844 };
    const area = workspace(laptop, BOOK_PANE);
    expect(area.left).toBeLessThan(BOOK_PANE.right);
    expect(area.top + area.height).toBe(844 - 66);
    expect(bottomMargin(laptop, BOOK_PANE)).toBe(66);
    expect(bottomMargin(laptop)).toBe(10);
  });

  it("keeps a window on the smallest screen the exam is laid out for", () => {
    const smallest = { width: 1100, height: 600 };
    const rect = cascadeRect(0, smallest);
    expect(rect.left).toBeGreaterThanOrEqual(8);
    expect(rect.left + rect.width).toBeLessThanOrEqual(smallest.width);
  });

  it("keeps a dragged title bar reachable", () => {
    expect(clampPosition(-2000, -50, 820, hd)).toEqual({ left: -740, top: 0 });
    expect(clampPosition(5000, 5000, 820, hd)).toEqual({ left: 1840, top: 1040 });
    expect(clampPosition(1100, 300, 820, hd)).toEqual({ left: 1100, top: 300 });
  });

  it("resizes from the edge that is pulled and holds the opposite one", () => {
    const box = { left: 1005, top: 115, width: 820, height: 700 };
    expect(resizeBox(box, "e", 40, 99, hd)).toEqual({ ...box, width: 860 });
    expect(resizeBox(box, "s", 99, -100, hd)).toEqual({ ...box, height: 600 });
    expect(resizeBox(box, "w", -50, 0, hd)).toEqual({ ...box, left: 955, width: 870 });
    expect(resizeBox(box, "nw", 20, 30, hd)).toEqual({
      left: 1025,
      top: 145,
      width: 800,
      height: 670,
    });
  });

  it("stops a resize at the smallest window and at the edges of the screen", () => {
    const box = { left: 1005, top: 115, width: 820, height: 700 };
    // Pulled far past the opposite edge, the window holds its smallest size where it stands.
    expect(resizeBox(box, "w", 2000, 0, hd)).toEqual({ ...box, left: 1525, width: 300 });
    expect(resizeBox(box, "n", 0, 2000, hd)).toEqual({ ...box, top: 665, height: 150 });
    expect(resizeBox(box, "n", 0, -500, hd)).toEqual({ ...box, top: 0, height: 815 });
    expect(resizeBox(box, "s", 0, 2000, hd).height).toBe(1080 - 115);
  });
});

describe("numeric entry box placement", () => {
  const room = { top: 300, right: 400, bottom: 300, left: 400 };

  it("opens on the right of a cell with room there, as the exam does", () => {
    expect(popoverSide(room)).toBe("right");
    // The amount column of a grid: the row labels are on the left, and stay in sight.
    expect(popoverSide({ top: 456, right: 474, bottom: 400, left: 240 })).toBe("right");
  });

  it("opens on the left of a cell near the right edge of the response area", () => {
    expect(popoverSide({ ...room, right: 235 })).toBe("left");
    expect(popoverSide({ ...room, right: 236 })).toBe("right");
  });

  it("opens above or below a cell near the top or bottom edge", () => {
    expect(popoverSide({ ...room, top: 40 })).toBe("bottom");
    expect(popoverSide({ ...room, top: 41 })).toBe("right");
    expect(popoverSide({ ...room, bottom: 40 })).toBe("top");
    expect(popoverSide({ ...room, right: 100, left: 100 })).toBe("top");
    expect(popoverSide({ top: 115, right: 100, bottom: 116, left: 100 })).toBe("bottom");
  });

  it("falls back to the left with no room anywhere", () => {
    expect(popoverSide({ top: 100, right: 100, bottom: 100, left: 100 })).toBe("left");
  });
});
