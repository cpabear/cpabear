import { describe, expect, it } from "vitest";

import { type Placement, placedStyle } from "./placement";

/** What a browser makes of the style in a room of this size. */
function resolve(placement: Placement, room: { width: number; height: number }) {
  const style = placedStyle(placement);
  const px = (value: string, cq: number) =>
    // The style is ours: min(), max(), and lengths in px, cqw, and cqh.
    Function(
      "min",
      "max",
      `return ${value.replace(/100cq[wh]/, String(cq)).replace(/(\d)px/g, "$1")}`,
    )(Math.min, Math.max) as number;
  return { left: px(style.left, room.width), top: px(style.top, room.height) };
}

const hd = { width: 1920, height: 1080 };
/** Beside the Ask AI panel. */
const narrower = { width: 1472, height: 1080 };

describe("a window the reader has moved", () => {
  it("stays where it was put while the exam has the same room", () => {
    for (const left of [0, 300, 1475, 1800, -120]) {
      for (const top of [0, 150, 1040, 1070]) {
        const placement = { left, top, width: 445, room: hd };
        expect(resolve(placement, hd)).toEqual({ left, top });
      }
    }
  });

  it("slides back into a narrower room, and no further than it must", () => {
    expect(resolve({ left: 1400, top: 150, width: 445, room: hd }, narrower).left).toBe(1027);
    expect(resolve({ left: 300, top: 150, width: 445, room: hd }, narrower).left).toBe(300);
  });

  it("keeps hanging over the edge by as much as it did", () => {
    const left = resolve({ left: 1600, top: 150, width: 445, room: hd }, narrower).left;
    expect(left + 445 - narrower.width).toBe(1600 + 445 - hd.width);
  });

  it("never slides past the left edge", () => {
    expect(resolve({ left: 900, top: 150, width: 1020, room: hd }, { width: 800, height: 600 }).left).toBe(0);
  });

  it("keeps the title bar above the bottom edge", () => {
    expect(resolve({ left: 0, top: 900, width: 445, room: hd }, { width: 1920, height: 600 }).top).toBe(560);
  });
});
