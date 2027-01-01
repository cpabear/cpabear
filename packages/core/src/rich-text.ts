// The book's Markdown as data. The site turns Markdown into HTML, but the apps
// draw it with native views, so the build reads each card and question once
// (apps/web/scripts/rich-text.ts) and gives them this, with nothing left to
// parse on a phone but journal entries (journal.ts), syntax breakdowns
// (breakdown.ts), and formulas (math.ts).

/** A run of text: plain, or marked bold, italic, as code, or as a formula. */
export type Inline =
  | string
  | { b: Inline[] }
  | { i: Inline[] }
  | { code: string }
  /** LaTeX, for math.ts. */
  | { math: string };

export type Align = "left" | "right" | "center";

export type Block =
  | { kind: "p"; text: Inline[] }
  /** `start` is the first number of a numbered list, and null for bullets. */
  | { kind: "list"; start: number | null; items: Block[][] }
  /** The first row is the header. */
  | { kind: "table"; align: Align[]; rows: Inline[][][] }
  /** A fence, as it is written in the book: an entry (journal.ts), a line of
   *  code taken apart (breakdown.ts), or any other code. */
  | { kind: "journal" | "breakdown" | "code"; code: string }
  /** A formula on a line of its own. */
  | { kind: "math"; tex: string };

export type RichText = Block[];

/** The words of a text alone, for screen readers and for measuring. */
export function inlineText(text: Inline[]): string {
  return text
    .map((run) => {
      if (typeof run === "string") return run;
      if ("b" in run) return inlineText(run.b);
      if ("i" in run) return inlineText(run.i);
      return "code" in run ? run.code : run.math;
    })
    .join("");
}
