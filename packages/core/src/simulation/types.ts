import type { DrawnFigure } from "../figure";

/**
 * What a task-based simulation is made of. Like the multiple-choice types,
 * everything is structured data: nothing here reaches the page as raw HTML.
 */

/**
 * Text with light emphasis: `**bold**`, `*italic*` and `__underline__`.
 * A backslash keeps the next character literal. See markup.ts.
 */
export type RichText = string;

/**
 * Why a response is right, which the reader sees after answering: a paragraph,
 * or a list of blocks.
 */
export type Why = RichText | WhyBlock[];

/**
 * One block of it: a paragraph, or something a component draws. To add a kind,
 * such as a video, add it here. The type check then asks for the two places
 * that have to know it: how it looks (src/components/Exam/simulation/Why.tsx
 * in apps/web) and how it reads in words, for Ask AI (why.ts).
 */
export type WhyBlock =
  | RichText
  /** A line of code taken apart, as in a `breakdown` fence (../breakdown.ts). */
  | { kind: "breakdown"; code: string }
  /** A drawing, as the lines of a `drawing` fence, and drawn, which the site's
   *  build does for the pages (../figure.ts). */
  | { kind: "drawing"; source: string; drawn?: DrawnFigure };

export type Align = "left" | "center" | "right";

/** A block of prose, in the task itself or in an exhibit. */
export type DocBlock =
  | { kind: "p"; text: RichText; align?: Align }
  | { kind: "ul"; items: RichText[] }
  | { kind: "ol"; items: RichText[] }
  /** Label and value pairs set as a block: the head of an email or a memo. */
  | { kind: "fields"; rows: [label: string, value: RichText][] }
  | {
      kind: "table";
      /** Column widths in px. Columns without one share what is left. */
      widths?: (number | null)[];
      align?: Align[];
      head?: RichText[][];
      rows: RichText[][];
    };

/** A document the candidate can open beside the task. */
export interface Exhibit {
  id: string;
  title: string;
  blocks: DocBlock[];
}

/** How a typed number is rounded and shown once accepted. */
export interface NumberFormat {
  style: "currency" | "number";
  /** Digits after the decimal point. Zero unless stated. */
  decimals?: number;
}

export type GridCell =
  | { kind: "text"; text: RichText; align?: Align }
  /** A shaded column heading. */
  | { kind: "head"; text: RichText }
  | { kind: "options"; options: string[]; answer: number; why: Why }
  | { kind: "number"; format?: NumberFormat; answer: number; why: Why };

/**
 * A response table. Cells are addressed as in a spreadsheet, A1 being the
 * first cell of the first row, and a response is stored under that address.
 */
export interface GridBlock {
  kind: "grid";
  id: string;
  /** Column widths in px. */
  widths: number[];
  rows: GridCell[][];
}

/** A stretch of a document that the candidate may keep, replace or delete. */
export interface ReviewSegment {
  id: string;
  original: string;
  alternatives: string[];
  /** The index of the right alternative, or what to do with the original. */
  answer: number | "original" | "delete";
  why: Why;
}

export type ReviewInline = RichText | ReviewSegment;

export type ReviewBlock =
  | { kind: "p"; parts: ReviewInline[] }
  | { kind: "ul"; items: ReviewInline[][] }
  | { kind: "fields"; rows: [label: string, value: RichText][] };

/** A document to revise, segment by segment. */
export interface ReviewDocument {
  kind: "review";
  id: string;
  blocks: ReviewBlock[];
}

export interface JournalLine {
  account: string;
  debit?: number;
  credit?: number;
}

/** A journal entry to prepare. */
export interface JournalBlock {
  kind: "journal";
  id: string;
  accounts: string[];
  /** How many blank lines the table offers. */
  lines: number;
  /** The entry, in any order, or "none" when no entry is required. */
  answer: JournalLine[] | "none";
  why: WhyBlock[];
}

export type TbsBlock = DocBlock | GridBlock | ReviewDocument | JournalBlock;

export interface TbsQuestion {
  kind: "tbs";
  id: string;
  /**
   * What the task is about, in a few words, such as "Statement of cash
   * flows: operating activities". Not shown on the exam screen, which gives
   * a simulation no title; it names the task in lists and for Ask AI.
   */
  title?: string;
  /** Where the task sits in its section's blueprint, as for a multiple-choice question: "II-B". */
  blueprint?: string;
  /** Simulations test the higher skill levels: Application, Analysis or Evaluation. */
  skill?: "Application" | "Analysis" | "Evaluation";
  /** The page of the companion textbook that teaches the topic: its path, such as /textbooks/far/assets/inventory. */
  reference?: string;
  exhibits: Exhibit[];
  /** Guidance set in bold above the task, such as that it runs past the screen. */
  directions?: string;
  /** The task from top to bottom: prose, then the areas to respond in. */
  body: TbsBlock[];
}

/**
 * A candidate's work on one simulation: response id to value, both strings.
 * An option is stored as its index, a number as its rounded value, a review
 * segment as "original", "delete" or an index, a checked box as "1".
 */
export type Responses = Record<string, string>;

/** A change to some responses. Null clears one. */
export type ResponseChanges = Record<string, string | null>;
