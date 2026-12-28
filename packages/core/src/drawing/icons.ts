/** Lucide's icons and those it lacks, and the small signs in circles: a check, an x, a number. */
import { type Page, timesOf } from "./page.ts";

/** Phosphor's bicycle (MIT License, Copyright (c) 2020 Phosphor Icons), as lines on lucide's grid: lucide's own bike has a rider. */
const EXTRA: Record<string, string | undefined> = { bicycle: '<circle cx="4.5" cy="15" r="3.75" /><circle cx="19.5" cy="15" r="3.75" /><path d="M4.5 15L9 9.1875H16.1M12.375 15L7.125 6H4.5M19.5 15L14.25 6H18a1.5 1.5 0 0 1 1.5 1.5" />' };
/** An icon by its name in lucide, as an svg in the color and the size of the text around it. */
export const icon = (page: Page, name: string): string => {
  const inside = EXTRA[name] ?? page.icon(name);
  return inside === null ? (page.fail(`there is no lucide icon "${name}"`), "") : `<svg class="icon" viewBox="0 0 24 24">${inside}</svg>`;
};

const TICK = '<path d="M20 6 9 17l-5-5" />';
const CROSS = '<path d="M18 6 6 18M6 6l12 12" />';
const WARN = '<path d="M12 5v8M12 18.5h.01" />';
/** The mark in front of an item: a check, an x, or an exclamation mark, in a circle. */
export const symbol = (kind: "v" | "x" | "!", attributes = ""): string => `<svg class="mk${kind === "x" ? " x" : kind === "!" ? " w" : ""}" viewBox="0 0 24 24"${attributes}>${kind === "x" ? CROSS : kind === "!" ? WARN : TICK}</svg>`;
/** A line's number in a pale circle, which turns black at its time, or stays pale where that is false. */
export const numbered = (page: Page, i: number, time: number | false): string => {
  const { fx, hide, moves } = timesOf(page);
  if (!moves) return `<span class="num"><em${time === false ? "" : ' class="on"'}>${i + 1}</em></span>`;
  return `<span class="num"><em>${i + 1}</em>${time === false ? "" : `<em class="on" aria-hidden="true"${hide}${fx(time, "fade")}>${i + 1}</em>`}</span>`;
};
