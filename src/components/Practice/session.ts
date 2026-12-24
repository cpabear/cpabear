import {
  picksTitle,
  readPicks,
  writePicks,
  type Catalog,
  type Pick,
} from "../ChapterPicker/picks";
import { readSeed, shuffled } from "../shuffle";

// A practice session: questions drawn from any chapters of the book, as its
// address holds them:
//
//   /practice/session?from=far-inventory,far-cash&type=mcq&count=25&seed=1234
//
// `from` is a list of chapters (src/components/ChapterPicker/picks.ts), and
// everything else is left out at its default: `type` is mcq or tbs, for one
// kind of question; `textbook=off` leaves out the textbook's own questions;
// `count` draws that many at random; `order=random` shuffles them; and `seed`
// decides the draw and the order, so the same address always opens the same
// questions. The build writes the questions' IDs and first words, and the
// catalog of chapters (plugins/practice-pages.ts). The Worker reads addresses
// with this file too, for the reader's history, so keep it free of React and
// browser APIs.

/** How many questions a chapter has. */
export type PracticeCounts = {
  /** Multiple-choice questions in its practice set, outside the book. */
  set: number;
  /** Multiple-choice questions in the textbook: at the end of sections, and
   *  in the review set. */
  textbook: number;
  /** Task-based simulations. */
  tbs: number;
};

export type PracticeChapter = PracticeCounts & {
  uid: string;
  title: string;
  /** The chapter's page in the book. */
  url: string;
};

/** Every chapter with a practice set, by exam section and part. */
export type PracticeCatalog = Catalog<PracticeChapter>;

/** The questions of a chapter: each one's ID and its first words. */
export type ChapterIndex = {
  /** Multiple-choice, in the chapter's order; 1 marks one from the textbook. */
  mcq: [id: string, summary: string, textbook: 0 | 1][];
  tbs: [id: string, summary: string][];
};
/** An exam section's questions, by chapter uid. */
export type SectionIndex = Record<string, ChapterIndex>;

export const PRACTICE_KINDS = ["both", "mcq", "tbs"] as const;
export type PracticeKind = (typeof PRACTICE_KINDS)[number];

/** The lengths a session may have, besides every question there is. */
export const LENGTHS = [10, 25, 50];

export type SessionOptions = {
  kind: PracticeKind;
  /** Includes the textbook's own questions. */
  textbook: boolean;
  /** How many questions to draw, or null for all of them. */
  count: number | null;
  random: boolean;
  /** Decides the draw and the order. */
  seed: number;
};

export type Session = {
  picks: Pick<PracticeChapter>[];
  options: SessionOptions;
  /** "Inventory", "All of FAR", or "Cash and 5 more chapters". */
  name: string;
  /** The name with its exam section: "FAR: Inventory". */
  title: string;
  /** The session's address, with nothing in it that does not count. */
  url: string;
};

export const SESSION_PATH = "/practice/session";

/** The address of a session. It is put together by hand, since
 *  URLSearchParams would write the commas as %2C. */
export function sessionUrl(from: string, options: SessionOptions): string {
  const { kind, textbook, count, random, seed } = options;
  return [
    `${SESSION_PATH}?from=${from}`,
    kind === "both" ? null : `type=${kind}`,
    textbook || kind === "tbs" ? null : "textbook=off",
    count === null ? null : `count=${count}`,
    random ? "order=random" : null,
    random || count !== null ? `seed=${seed}` : null,
  ]
    .filter((part) => part !== null)
    .join("&");
}

/** The session a query asks for, or null when it names no chapter. */
export function readSession(catalog: PracticeCatalog, search: string): Session | null {
  const params = new URLSearchParams(search);
  const picks = readPicks(catalog, params.get("from"));
  if (picks.length === 0) return null;
  const type = params.get("type");
  const count = Number(params.get("count"));
  const options: SessionOptions = {
    kind: type === "mcq" || type === "tbs" ? type : "both",
    textbook: params.get("textbook") !== "off",
    count: LENGTHS.includes(count) ? count : null,
    random: params.get("order") === "random",
    seed: readSeed(params.get("seed")) ?? 1,
  };
  const uids = new Set(picks.flatMap((pick) => pick.chapters.map((chapter) => chapter.uid)));
  const name = picksTitle(catalog, picks);
  const whole = picks.length === 1 && picks[0].whole;
  return {
    picks,
    options,
    name,
    title: picks.length === 1 && !whole ? `${picks[0].exam.toUpperCase()}: ${name}` : name,
    url: sessionUrl(writePicks(catalog, uids), options),
  };
}

/** How many questions of each kind some chapters have, with these options. */
export function countQuestions(
  chapters: PracticeCounts[],
  { kind, textbook }: { kind: PracticeKind; textbook: boolean },
): { mcq: number; tbs: number } {
  const sum = (of: (chapter: PracticeCounts) => number) =>
    chapters.reduce((total, chapter) => total + of(chapter), 0);
  return {
    mcq: kind === "tbs" ? 0 : sum((c) => c.set + (textbook ? c.textbook : 0)),
    tbs: kind === "mcq" ? 0 : sum((c) => c.tbs),
  };
}

/** A question of a session: what the exam's Overview shows of it, and where
 *  its content is. */
export type SessionItem = {
  id: string;
  kind: "mcq" | "tbs";
  summary: string;
  chapter: PracticeChapter;
};

/** The questions of a session. In the book's order, each chapter's
 *  multiple-choice questions come before its simulations. */
export function sessionItems(
  { picks, options }: Session,
  indexes: ReadonlyMap<string, SectionIndex>,
): SessionItem[] {
  const { kind, textbook, count, random, seed } = options;
  const all = picks.flatMap(({ exam, chapters }) =>
    chapters.flatMap((chapter): SessionItem[] => {
      const index = indexes.get(exam)?.[chapter.uid];
      if (!index) return [];
      return [
        ...(kind === "tbs" ? [] : index.mcq)
          .filter(([, , fromTextbook]) => textbook || !fromTextbook)
          .map(([id, summary]) => ({ id, kind: "mcq" as const, summary, chapter })),
        ...(kind === "mcq" ? [] : index.tbs).map(([id, summary]) => ({
          id,
          kind: "tbs" as const,
          summary,
          chapter,
        })),
      ];
    }),
  );
  if (!random && count === null) return all;
  const drawn = shuffled(all, seed).slice(0, count ?? all.length);
  if (random) return drawn;
  const kept = new Set(drawn);
  return all.filter((item) => kept.has(item));
}

/** The exam section a session is from: the one its chapters share, or the
 *  first. */
export const sessionExam = ({ picks }: Session): string => picks[0].exam;

