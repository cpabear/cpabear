import {
  picksTitle,
  readPicks,
  writePicks,
  type Catalog,
  type Pick,
} from "../picks";
import { readSeed, shuffled } from "../shuffle";

// A practice session: questions drawn from any chapters of the book, as its
// address holds them:
//
//   /practice/session?from=far-inventory,far-investments&count=25&order=random
//     &seed=1234&v=far1493.70#MCQ-FAR-01113
//
// `from` is a list of chapters (picks.ts), and
// the rest is left out when it does not count: `type` is mcq or tbs, for one
// kind of question; `textbook=off` leaves out the textbook's own questions;
// `count` draws that many at random; and `order=random` shuffles them. `seed`
// decides the draw and the order. `v` says which questions there were when the
// session was made: the number of the newest multiple-choice question and the
// newest simulation of each exam section. A question's number is never used
// again and a new one takes the next (apps/web/plugins/question-ids.ts), so leaving out
// the higher numbers gives the questions of that day. So the same address
// opens the same questions in the same order, even after the book gains some.
// (One that goes away is gone from the session too, and the others keep their
// order; a corrected one shows its new text.) What follows the # is the
// question the reader is on, which SessionPage.tsx keeps up to date.
//
// A session of one question, to share it or to open it alone, names just the
// question:
//
//   /practice/session?question=MCQ-FAR-01113
//
// It says nothing of the chapter, so it goes on working when the question moves
// to another one. Whoever reads it finds the chapter (questionSession below).
//
// The build writes the questions' IDs and first words, and the catalog of
// chapters (apps/web/plugins/practice-pages.ts). The Worker reads addresses with this
// file too, for the reader's history, so keep it free of React and browser
// APIs.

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

/** The number of the newest question of each kind, in an exam section. */
export type Newest = { mcq: number; tbs: number };

/** Every chapter with a practice set, by exam section and part. */
export type PracticeCatalog = (Catalog<PracticeChapter>[number] & { newest: Newest })[];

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

/** How many questions a session may have at one click, besides all of them. */
export const LENGTHS = ["10", "25", "50"] as const;
/** `custom` is a number the reader types. */
export type PracticeLength = "all" | (typeof LENGTHS)[number] | "custom";

/** A number of questions, as an address or the reader gives it, or null. */
export const readCount = (text: string | null): number | null =>
  text !== null && /^[1-9]\d{0,4}$/.test(text) ? Number(text) : null;

/** The number of questions the reader typed, against how many there are to
 *  draw from: 0 while nothing is ticked, when any number may still be right. */
export function checkCount(
  typed: string,
  available: number,
): { count: number | null; state: "empty" | "ok" | "wrong" } {
  const text = typed.trim();
  if (text === "") return { count: null, state: "empty" };
  const count = readCount(text);
  const fits = count !== null && (available === 0 || count <= available);
  return { count, state: fits ? "ok" : "wrong" };
}

/** Which questions there were, by exam section. */
export type QuestionVersion = Record<string, Newest>;

/** The questions of a section today: every one, up to its newest. */
export const versionOf = (catalog: PracticeCatalog, exams: string[]): QuestionVersion =>
  Object.fromEntries(
    catalog.filter(({ id }) => exams.includes(id)).map(({ id, newest }) => [id, newest]),
  );

const writeVersion = (version: QuestionVersion): string =>
  Object.entries(version)
    .map(([exam, { mcq, tbs }]) => `${exam}${mcq}.${tbs}`)
    .join(",");

function readVersion(text: string | null): QuestionVersion {
  const parts = (text ?? "").split(",").flatMap((part) => {
    const match = /^([a-z]{3})(\d{1,5})\.(\d{1,5})$/.exec(part);
    return match ? [[match[1], { mcq: Number(match[2]), tbs: Number(match[3]) }] as const] : [];
  });
  return Object.fromEntries(parts);
}

const QUESTION_ID = /^(MCQ|TBS)-([A-Z]{3})-(\d{5})$/;

/** The question an address or a reader's history names, or null. */
export const readPlace = (text: unknown): string | null =>
  typeof text === "string" && QUESTION_ID.test(text) ? text : null;

/** Whether there was such a question yet. */
function isIn(version: QuestionVersion, id: string): boolean {
  const [, kind, exam, digits] = QUESTION_ID.exec(id) ?? [];
  const newest = exam && version[exam.toLowerCase()];
  return !newest || Number(digits) <= (kind === "MCQ" ? newest.mcq : newest.tbs);
}

export type SessionOptions = {
  kind: PracticeKind;
  /** Includes the textbook's own questions. */
  textbook: boolean;
  /** How many questions to draw, or null for all of them. */
  count: number | null;
  random: boolean;
  /** Decides the draw and the order. */
  seed: number;
  /** Decides what they are drawn from. */
  version: QuestionVersion;
};

export type Session = {
  picks: Pick<PracticeChapter>[];
  options: SessionOptions;
  /** The only question, in a session of one. */
  question: string | null;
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
  const { kind, textbook, count, random, seed, version } = options;
  const drawn = random || count !== null;
  return [
    `${SESSION_PATH}?from=${from}`,
    kind === "both" ? null : `type=${kind}`,
    textbook || kind === "tbs" ? null : "textbook=off",
    count === null ? null : `count=${count}`,
    random ? "order=random" : null,
    drawn ? `seed=${seed}` : null,
    drawn ? `v=${writeVersion(version)}` : null,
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
  // An address that says nothing about it, as one typed by hand, means the
  // questions there are now.
  const now = versionOf(catalog, picks.map((pick) => pick.exam));
  const then = readVersion(params.get("v"));
  const options: SessionOptions = {
    kind: type === "mcq" || type === "tbs" ? type : "both",
    textbook: params.get("textbook") !== "off",
    count: readCount(params.get("count")),
    random: params.get("order") === "random",
    seed: readSeed(params.get("seed")) ?? 1,
    version: Object.fromEntries(
      Object.entries(now).map(([exam, newest]) => [exam, then[exam] ?? newest]),
    ),
  };
  const uids = new Set(picks.flatMap((pick) => pick.chapters.map((chapter) => chapter.uid)));
  const name = picksTitle(catalog, picks);
  const whole = picks.length === 1 && picks[0].whole;
  return {
    picks,
    options,
    question: null,
    name,
    title: picks.length === 1 && !whole ? `${picks[0].exam.toUpperCase()}: ${name}` : name,
    url: sessionUrl(writePicks(catalog, uids), options),
  };
}

/** The address of a session of one question, by its ID. */
export const questionUrl = (id: string): string => `${SESSION_PATH}?question=${id}`;

/** The question a query asks for alone, or null when it asks for none. */
export const readQuestion = (search: string): string | null =>
  readPlace(new URLSearchParams(search).get("question"));

/** The session of one question, from the chapter it is in, or null when there is
 *  no such chapter. */
export function questionSession(
  catalog: PracticeCatalog,
  question: string,
  uid: string,
): Session | null {
  const picks = readPicks(catalog, uid);
  const chapter = picks[0]?.chapters[0];
  if (chapter?.uid !== uid) return null;
  const { exam } = picks[0];
  return {
    picks,
    options: {
      kind: question.startsWith("TBS-") ? "tbs" : "mcq",
      textbook: true,
      count: null,
      random: false,
      seed: 1,
      version: versionOf(catalog, [exam]),
    },
    question,
    name: chapter.title,
    title: `${exam.toUpperCase()}: ${chapter.title}`,
    url: questionUrl(question),
  };
}

/** The chapter of a section that a question is in, or null. */
export const chapterWith = (index: SectionIndex, question: string): string | null =>
  Object.keys(index).find((uid) =>
    [...index[uid].mcq, ...index[uid].tbs].some(([id]) => id === question),
  ) ?? null;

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
  { picks, options, question }: Session,
  indexes: ReadonlyMap<string, SectionIndex>,
): SessionItem[] {
  const { kind, textbook, count, random, seed, version } = options;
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
  if (question) return all.filter((item) => item.id === question);
  if (!random && count === null) return all;
  const then = all.filter((item) => isIn(version, item.id));
  const drawn = shuffled(then, seed, (item) => item.id).slice(0, count ?? then.length);
  if (random) return drawn;
  const kept = new Set(drawn);
  return all.filter((item) => kept.has(item));
}

/** The exam section a session is from: the one its chapters share, or the
 *  first. */
export const sessionExam = ({ picks }: Session): string => picks[0].exam;

