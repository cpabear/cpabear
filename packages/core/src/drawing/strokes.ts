/**
 * The marks that the pen puts on a drawing, to show what the voice is on.
 * stroke() says what to draw and leaves its place in the drawing. ink() draws
 * it there, once the page has its size and knows where the words are.
 */
import { timesOf, type Page } from "./page.ts";
import * as pen from "./pen.ts";

/** Each kind of stroke means one thing, the same in every video:
      ((@cue $400))         a green circle: the figure that the voice says
      ((@cue=black $300))   a black circle: a figure to compare it with, such as last year's
      __@cue words__        the green highlighter: the words that matter
      __@cue=yellow words__ the yellow highlighter: a trap, a limit, or a "no", which people get wrong
      __@cue=line words__   a green underline: words quoted exactly
      __@cue=arrow words__  an arrow at the row: the line to look at, such as a total
      __@cue=from {logo}__  an arrow from the circle before it to this: who or what the circled words are about
    A mark goes as the next one comes. One with a star, __@cue* words__, stays for as long as the slide does, and so does every underline. */
export const PENS: Record<string, Shape | undefined> = { circle: "circle", black: "circle", highlight: "highlight", yellow: "highlight", line: "underline", arrow: "pointer", from: "link" };
export type Shape = "circle" | "highlight" | "underline" | "pointer" | "link" | "arrow";

type Box = pen.Box;
/** How a stroke is drawn. What it leaves out, pen.ts decides. */
export interface How {
  seed?: string;
  weight?: number;
  padX?: number;
  padY?: number;
  bend?: number;
  both?: boolean;
  stop?: Box;
}
/** A stroke: its shape, whether it is in an svg, and its place, when the drawing knows it: the box it goes around, or the points it goes between. */
export interface Stroke extends How {
  shape: Shape;
  svg: boolean;
  at?: [Box] | pen.Point[];
}
interface Options extends How {
  /** For a drawing, where the stroke is a <g> before the <text> it marks. Among words, it is an svg in a box around them. */
  svg?: boolean;
  stay?: boolean;
  /** The second line of a mark on two lines. */
  goesOn?: boolean;
  /** In place of the style's color. */
  color?: string;
  shape?: Shape;
  at?: [Box] | pen.Point[];
}

/** The place of a stroke in the drawing, with nothing in it yet, unless it is known here and there is no time to wait for. */
export const stroke = (page: Page, style: string, t: number, { svg = false, stay = false, goesOn = false, color = "", shape = PENS[style], ...how }: Options = {}): string => {
  if (!shape) return page.fail(`${page.id}: the pen has no style "${style}" (it has ${Object.keys(PENS).join(", ")})`), "";
  const { fx, moves } = timesOf(page), tag = svg ? "g" : "svg", drawn: Stroke = { shape, svg, ...how }, known = !moves && how.at !== undefined;
  if (!known) page.strokes.push(drawn);
  return `<${tag} class="ink ${shape}${/black|yellow/.test(style) ? ` ${style}` : ""}"${fx(t, "pen", shape === "circle" ? 0.6 : 0.45)}${moves && stay ? " data-stay" : ""}${moves && goesOn ? " data-goes-on" : ""}${color ? ` style="stroke:${color}"` : ""}${known ? `>${ink(drawn)}` : ` data-stroke="${page.strokes.length - 1}">`}</${tag}>`;
};

/** What a page finds out about a stroke once it is laid out. */
export interface Place {
  /** The box of the words that the stroke marks, from the corner of the svg it is drawn in. */
  box?: Box | null;
  /** The words, so that the same words always get the same stroke. */
  words?: string;
  /** For a "from" arrow, the box of the last circle before it, from the same corner. */
  around?: Box | null;
}
/** The paths of a stroke, or null for a "from" arrow that has no circle to leave from, or no room. */
export const ink = ({ shape, svg, at, ...how }: Stroke, { box, words = "", around }: Place = {}): string | null => {
  const seeded = { seed: words, ...how };
  if (shape === "arrow") return pen.arrow(...(at as [pen.Point, pen.Point]), seeded);
  const on = (at?.[0] ?? box) as Box;
  return shape === "link" ? (around ? pen.link(on, { ...seeded, around }) : null) : pen[shape](on, seeded);
};
