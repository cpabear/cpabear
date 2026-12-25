// Question IDs: every practice question in the book has a fixed ID, such as
// MCQ-REG-00425, so a link, an errata report, or the test bank can point to
// one question and keep working when the question moves to another section,
// chapter, or exam section, or its wording changes. An ID is the question's
// kind, the exam section it was written for, and a five-digit number, the
// next one free for that kind and section. Like a page uid, it never changes
// once published, even if the question moves to another exam section, and it
// is never reused.
//
// Three kinds of question carry one, each written where its kind lives:
//
//   <MultipleChoice id="MCQ-REG-00425">            a multiple-choice question
//
//   1. {/* #PRB-BAR-00004 */} A component has ...  an open-ended practice
//   **1.** {/* #PRB-BAR-00004 */} A component ...  question, in a chapter's
//                                                  "Practice Questions" section
//
//   ## Exercise 1: Logan {/* #exercise-1-logan */}
//
//   {/* #EX-REG-00001 */}                          a review exercise: on its
//                                                  own line under the heading
//
// `npm run write-question-ids` gives every question without one a new ID
// (scripts/write-question-ids.mjs). plugins/book-refs.ts fails the build when
// a question has no ID or repeats one, lists every question in refs.json, and
// adds the /ref/MCQ-... permanent links. plugins/remark-question-ids.ts turns
// the comments into anchors on the page.
//
// This module only reads source text, so the build, the write script, and the
// question lint share one definition of where questions are.

export type QuestionKind = "multiple-choice" | "problem" | "exercise";

/** The first part of an ID, for each kind of question. */
export const KIND_PREFIX: Record<QuestionKind, string> = {
  "multiple-choice": "MCQ",
  problem: "PRB",
  exercise: "EX",
};

/** The exam sections, as they appear in an ID and as docs/ folders. */
export const SECTIONS = ["FAR", "AUD", "REG", "BAR", "ISC", "TCP"];

/** The folders that hold questions: the book's chapters, and the practice
 *  sets, which are kept apart from the book (see "Practice Sets" in
 *  AGENTS.md). Both have a folder per exam section, and their questions
 *  share one set of IDs. */
export const QUESTION_DIRS = ["docs", "practice"];

export const ID_DIGITS = 5;
export const QUESTION_ID = /^(MCQ|PRB|EX)-(FAR|AUD|REG|BAR|ISC|TCP)-\d{5}$/;

/** A reference that names a question rather than a page or section. */
export function isQuestionRef(ref: string): boolean {
  return /^(MCQ|PRB|EX)-/.test(ref);
}

/** The exam section of a chapter or practice set, from its path under
 *  docs/ or practice/ ("far/..."). */
export function sectionOf(docsPath: string): string | null {
  const first = docsPath.split(/[\\/]/)[0].toUpperCase();
  return SECTIONS.includes(first) ? first : null;
}

export type FoundQuestion = {
  kind: QuestionKind;
  /** The ID as written, which may be malformed, or null if there is none. */
  id: string | null;
  /** 0-based line where the question starts (its tag, item, or heading). */
  line: number;
  /** 0-based line after the question's last line. */
  end: number;
};

/** `{/* #PRB-... *\/}` with nothing else, as written for problems and
 *  exercises. Matches malformed IDs too, so the checks can name them. */
export const MARKER = /\{\/\*\s*#([A-Za-z]+-[^\s*]*)\s*\*\/\}/;
const MARKER_LINE = /^\s*\{\/\*\s*#([A-Za-z]+-[^\s*]*)\s*\*\/\}\s*$/;
const MCQ_OPEN = /^\s*<MultipleChoice\b([^>]*)>\s*$/;
const MCQ_CLOSE = /^\s*<\/MultipleChoice>\s*$/;
const ID_ATTRIBUTE = /\bid=["']([^"']*)["']/;
const PRACTICE_HEADING = /^##\s+Practice (Questions|Problems)\b/;
const EXERCISE_HEADING = /^##\s+Exercise\b/;
const PROBLEM_ITEM =
  /^(?:\d+\.|\*\*\d+\.\*\*)\s+(?:\{\/\*\s*#([A-Za-z]+-[^\s*]*)\s*\*\/\}\s*)?/;

/**
 * Finds every question in a chapter's lines (front matter included or not).
 * Fenced code blocks are skipped. A problem is a numbered item at the left
 * margin of a "## Practice Questions" section, outside admonitions (so the
 * numbered answers in its :::tip[Answers] block are not problems).
 */
export function findQuestions(lines: string[]): FoundQuestion[] {
  const found: FoundQuestion[] = [];
  let fence: string | null = null;
  let section: "practice" | "exercise" | null = null;
  let admonitionDepth = 0;
  let openMcq: FoundQuestion | null = null;
  let openProblem: FoundQuestion | null = null;
  let openExercise: FoundQuestion | null = null;

  const closeProblem = (line: number) => {
    if (openProblem) openProblem.end = line;
    openProblem = null;
  };

  lines.forEach((text, index) => {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(text);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fence === null) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
      }
      return;
    }
    if (fence !== null) return;

    if (/^#{1,2}\s/.test(text)) {
      closeProblem(index);
      if (openExercise) openExercise.end = index;
      openExercise = null;
      section = null;
      admonitionDepth = 0;
      if (PRACTICE_HEADING.test(text)) section = "practice";
      if (EXERCISE_HEADING.test(text)) {
        section = "exercise";
        // The marker is the first non-blank line under the heading.
        let next = index + 1;
        while (next < lines.length && lines[next].trim() === "") next++;
        const marker = MARKER_LINE.exec(lines[next] ?? "");
        openExercise = {
          kind: "exercise",
          id: marker ? marker[1] : null,
          line: index,
          end: lines.length,
        };
        found.push(openExercise);
      }
      return;
    }

    const mcqOpen = MCQ_OPEN.exec(text);
    if (mcqOpen) {
      closeProblem(index);
      const id = ID_ATTRIBUTE.exec(mcqOpen[1]);
      openMcq = {
        kind: "multiple-choice",
        id: id ? id[1] : null,
        line: index,
        end: lines.length,
      };
      found.push(openMcq);
      return;
    }
    if (MCQ_CLOSE.test(text)) {
      if (openMcq) openMcq.end = index + 1;
      openMcq = null;
      return;
    }
    if (openMcq) return;

    if (section !== "practice") return;
    if (/^:::\s*$/.test(text)) {
      admonitionDepth = Math.max(0, admonitionDepth - 1);
      return;
    }
    if (/^:::\w/.test(text)) {
      closeProblem(index);
      admonitionDepth++;
      return;
    }
    if (admonitionDepth > 0) return;
    if (/^---\s*$/.test(text)) {
      closeProblem(index);
      return;
    }
    const item = PROBLEM_ITEM.exec(text);
    if (item) {
      closeProblem(index);
      openProblem = {
        kind: "problem",
        id: item[1] ?? null,
        line: index,
        end: lines.length,
      };
      found.push(openProblem);
    }
  });
  closeProblem(lines.length);
  return found;
}

/** The next ID for a kind of question in an exam section: one more than the
 *  highest number of that kind and section in `taken` (IDs in use and
 *  retired), so a number is never handed out twice, even after its question
 *  is removed. */
export function newQuestionId(
  kind: QuestionKind,
  section: string,
  taken: Set<string>,
): string {
  const prefix = `${KIND_PREFIX[kind]}-${section}-`;
  let highest = 0;
  for (const id of taken) {
    if (id.startsWith(prefix)) {
      highest = Math.max(highest, Number(id.slice(prefix.length)) || 0);
    }
  }
  const id = prefix + String(highest + 1).padStart(ID_DIGITS, "0");
  taken.add(id);
  return id;
}

/** The source line with `id` written in, for a question that has none. */
export function withId(kind: QuestionKind, text: string, id: string): string {
  if (kind === "multiple-choice") {
    return text.replace(/<MultipleChoice\b/, `<MultipleChoice id="${id}"`);
  }
  if (kind === "problem") {
    return text.replace(
      /^(\d+\.|\*\*\d+\.\*\*)\s+/,
      (lead) => `${lead.trimEnd()} {/* #${id} */} `,
    );
  }
  return text;
}
