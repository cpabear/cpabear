/** The sizes that the drawings with places of their own (charts, timelines, stairs) are laid out by, in pixels of a slide. */

export const EM = 36, LINE = 44; // the size of the labels on a drawing, and their line height
export const GAP = 26; // between an axis and its labels
export const THIN = 6, APART = 18, TALL = 76; // the fine lines of a bar: how wide, how far from one to the next, and how tall

/** About how wide a text is, for the room that a drawing leaves it. */
export const wideOf = (text: string): number => text.replace(/@[a-z]\w*([+-][\d.]+)?!?|\*\*|==|~~|__|\(\(|\)\)/g, "").length * EM * 0.54;
/** How many lines a text takes in a width. */
export const linesIn = (text: string, width: number): number => text.split(/ ;; | \/\/ /).reduce((lines, part) => {
  let room = 0;
  for (const word of part.split(" ")) { const w = wideOf(`${word} `); if (w > room) { lines++; room = width; } room -= w; }
  return lines;
}, 0);

/** An axis from its text, such as 0..1800:600: where it starts and ends, and how far it is from one line to the next. */
export const scaleOf = (text: string): { low: number; high: number; by: number } => {
  const [range, by] = text.split(":");
  const [low, high] = range.split("..").map(Number);
  return { low, high, by: Number(by) || (high - low) / 4 };
};
