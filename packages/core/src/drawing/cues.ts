/**
 * Reads what stands in front of a text: a cue (@dr, the word in the narration
 * at which it comes), flags such as (total) or (hl@cue), and a color. On a page
 * with no voice, a cue is read and has no time.
 */
import { COLORS, type Color } from "./colors.ts";
import { type Page, timesOf } from "./page.ts";

const CUE = /^@([a-z]\w*)([+-][\d.]+)?(?:=([a-z]+))?(!)?(\*)?\s*/i;
/** Takes a leading @cue off a text. The third part is the pen's style, when the cue has one: @cue=yellow. The last says whether it has a star, for a mark that stays. */
export const takeCue = (page: Page, text: string): [time: number | null, rest: string, style?: string, stay?: boolean] => {
  const m = CUE.exec(text);
  if (!m) return [null, text];
  const { seconds, hold, moves } = timesOf(page), time = seconds(m[1], m[2]);
  if (m[4]) hold(time);
  return [moves ? time : null, text.slice(m[0].length), m[3], Boolean(m[5])];
};

/** The flags of a text: true, or the time of the cue in it, or, under its name and "Style", the pen's style. */
export type Flags = Record<string, number | string | true | undefined>;
export interface Taken {
  time: number | null;
  flags: Flags;
  color?: Color;
  rest: string;
}
/** Takes a cue, flags such as (total) or (hl@cue), and a color off an item. */
export const take = (page: Page, text: string): Taken => {
  let [time, rest] = takeCue(page, text);
  const flags: Flags = {}, { seconds } = timesOf(page);
  for (let m: RegExpExecArray | null; (m = /^\((\w+|[?!])(?:@(\w+)([+-][\d.]+)?(?:=([a-z]+))?)?\)\s*/.exec(rest)); rest = rest.slice(m[0].length)) {
    flags[m[1]] = m[2] ? seconds(m[2], m[3]) : true;
    if (m[4]) flags[`${m[1]}Style`] = m[4];
  }
  if (time === null) [time, rest] = takeCue(page, rest);
  const m = new RegExp(`^(${COLORS})(?: |$)`).exec(rest);
  if (m) rest = rest.slice(m[0].length);
  if (/^(blue|lemon|yellow|red|orange) /.test(rest)) page.fail(`${page.id}: "${rest.slice(0, 40)}": the colors are green, for what the board is about, and gray and dark for the rest`);
  return { time, flags, color: m?.[1] as Color | undefined, rest: rest.trim() };
};

/** A line under a block: what it says, and how deep it stands. */
export interface Item extends Taken {
  depth: number;
}
/** Reads the line of an item, such as "- @a (total) Cash | $300". Each two spaces before its dash put it a level deeper. */
export const itemOf = (page: Page, line: string): Item => {
  const depth = Math.floor(/^\s*/.exec(line)![0].length / 2);
  return { ...take(page, line.trim().slice(2)), depth };
};

/** When each item comes. One with no cue of its own follows the one before it. */
export const step = (items: { time: number | null }[], start: number, gap = 0.12): number[] => {
  let last = start - gap;
  return items.map((item) => (last = item.time ?? last + gap));
};
/** When something lights up that a flag asks for, (hl) or (hl@cue): at its cue, or else a moment after its line. */
export const litAt = (flag: Flags[string], line: number, later: number): number | undefined => (flag === true ? line + later : (flag as number | undefined));
