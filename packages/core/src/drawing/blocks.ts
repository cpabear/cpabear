/**
 * Every block that draws something, by the name that opens its lines:
 *
 *   stack max=2000 Standalone prices     <- "stack", and its args
 *   - @a gray 800 $800 ;; Phone          <- its items (see itemOf in cues.ts)
 *   - @b green 1200 $1,200 ;; Service
 *
 * videos/README.md says what each one draws and how to write it.
 */
import { blocks, bridge, columns, stack } from "./bars.ts";
import { chart } from "./chart.ts";
import type { Item } from "./cues.ts";
import { flow, fork, stairs, tree } from "./decisions.ts";
import { image } from "./image.ts";
import type { Page } from "./page.ts";
import { svg } from "./svg.ts";
import { code, doc, journal, statement, table, tacct } from "./tables.ts";
import { timeline } from "./timeline.ts";
import { big, buckets, cap, cards, eq, list, note, recap, sign, small, text } from "./words.ts";

/** Draws a block as HTML. "args" is the rest of its first line, "t" is when it comes (0 on a page with no voice), and
    "width" is the room it has, in pixels. "raw" is for svg: the lines of the drawing itself, which has no items. */
export type Block = (page: Page, args: string, items: Item[], t: number, width: number, raw: string) => string;

export const BLOCKS: Record<string, Block | undefined> = {
  image, big, text, cap, small, eq, note, list, recap, cards, buckets, blocks, table, statement, journal, tacct, doc, code, stack, columns, bridge, chart, timeline, stairs, fork, flow, tree, icon: sign, svg,
};
