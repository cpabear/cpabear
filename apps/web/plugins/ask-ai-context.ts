import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { diagramId } from "./figure-ids";
import type { FoundQuestion } from "./question-ids";
import { DRAWINGS } from "./remark-drawings";
import type {
  AskAiChoice,
  AskAiPage,
  AskAiQuestion,
  AskAiMeta,
} from "@cpabear/core/ask-ai/protocol";
import { questionShard } from "@cpabear/core/ask-ai/protocol";
import { figureText } from "@cpabear/core/figure";
import { FLASHCARD_PRESETS, PRESETS, SIMULATION_PRESETS } from "@cpabear/core/ask-ai/presets";
import { cardChapter } from "@cpabear/core/flashcards/address";
import {
  parseSavedId,
  SAVED_CARDS_DIR,
  SAVED_SOURCE_DIR,
  savedAnswersFile,
  savedId,
  savedKey,
  type SavedAnswer,
  type SavedAnswers,
  type SavedAnswersSource,
  type SavedCardAnswers,
  type SavedCardAnswersSource,
  choiceMarks,
  EXPLAIN_CHOICES_PRESET,
} from "@cpabear/core/ask-ai/saved";

// The book's text for Ask AI. The chat API (worker/) never trusts page text
// from the browser: the browser names the page, section, and question the
// reader is looking at, and the Worker reads their text from the files this
// module writes into the build, through its static assets binding:
//
// - ask-ai-context/paths.json: each chapter's URL path, mapped to its uid,
//   and each practice set's (practice/), mapped to the uid of the chapter it
//   practices, so Ask AI reads the chapter's text on the set's page.
// - ask-ai-context/pages/<uid>.json: the chapter's title, exam section, part,
//   and every section's own text (from its heading to the next heading of any
//   level), with its level, parent, and the hash refs.json gives it.
// - ask-ai-context/meta.json: the book version the files belong to.
// - ask-ai-context/questions/<kind>-<exam>-<hundred>.json: every question by
//   ID, with its text, a hundred IDs to a file. A multiple-choice question is split into its stem,
//   choices (with the answer marked and each choice's explanation), and
//   overall explanation. A practice problem comes with its answer.
// - ask-ai-context/answers/<question-id>.json: a question's saved answers, or
//   a simulation's (practice-pages.ts writes those), to
//   the suggested questions (packages/core/src/ask-ai/saved.ts), from
//   ask-ai-answers/ in the repository, if they were written for the
//   question as it is now (writeSavedAnswers). The panel fetches them.
// - ask-ai-context/cards/<uid>.json and card-answers/<uid>.json: a chapter's
//   flashcards, and the saved answers to their suggested questions
//   (plugins/flashcards.ts writes both, the second with writeCardAnswers).
//
// The text stays in the book's Markdown, which the model reads well, with the
// heading ID comments and imports taken out, each MDX partial written in
// where the page renders it, and each multiple-choice question in a section
// replaced by a one-line marker (the question's own file has its text).
// plugins/book-refs.ts collects all of this while it checks the book's IDs,
// and writes it after a build. The files are the book's own public text, so
// they are served like any other file, marked noindex in static/_headers.

export const ASK_AI_DIR = "ask-ai-context";

export type AskAiContext = {
  version: unknown;
  pages: AskAiPage[];
  questions: Record<string, AskAiQuestion>;
  /** Practice sets' URL paths, each mapped to its chapter's uid. */
  aliases: Record<string, string>;
};

const HEADING_ID = /\s*\{\/\*\s*#\S+\s*\*\/\}\s*$/;
const QUESTION_MARKER = /\s*\{\/\*\s*#[A-Za-z]+-[^\s*]*\s*\*\/\}\s*/;
const MCQ_OPEN = /^\s*<MultipleChoice\b([^>]*)>\s*$/;
const MCQ_CLOSE = /^\s*<\/MultipleChoice>\s*$/;
const ID_ATTRIBUTE = /\bid=["']([^"']*)["']/;
/** An example about a real company (remark-real-examples.ts), of which the
 *  model gets the title and the text. */
const REAL_EXAMPLE = /^<RealExample\b.*\btitle="([^"]*)">\s*$/;
const REAL_EXAMPLE_CLOSE = /^<\/RealExample>\s*$/;
/** A picture beside the text (remark-pictures.ts), which is for decoration. */
const PICTURE = /^<Picture\b[^>]*\/>\s*$/;
const PARTIAL_TAG = /^\s*<([A-Z]\w*)\b[^>]*\/>\s*$/;

function tidy(text: string): string {
  return text.replace(/\n{3,}/g, "\n\n").trim();
}

/** Drops a partial's front matter and imports, which say nothing to a
 *  reader. */
function partialBody(content: string): string {
  const text = content.replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n/, "");
  return text
    .split("\n")
    .filter((line) => !/^(import|export)\s/.test(line))
    .join("\n");
}

/**
 * A stretch of a chapter's lines as the model reads it: heading ID comments,
 * imports, exports, pictures, and diagrams' IDs removed, each partial written in, a real
 * example's title as a line of text, and each multiple-choice question replaced
 * by a marker such as `[Practice question MCQ-FAR-00123]`.
 */
export function cleanLines(
  lines: string[],
  partials: Map<string, string>,
): string {
  const out: string[] = [];
  let fence: string | null = null;
  // The lines of a drawing, of which the model gets the title and what it shows.
  let drawing: string[] | null = null;
  let inQuestion = false;
  for (const line of lines) {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceMatch && !inQuestion) {
      const marker = fenceMatch[1];
      if (fence === null) {
        fence = marker;
        if (/^\s*[`~]+drawing\s*$/.test(line)) drawing = [];
      } else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
        if (drawing) {
          out.push(figureText(drawing.join("\n")));
          drawing = null;
          continue;
        }
      }
      // A runnable query's fence also names its database, for the page alone.
      if (!drawing) out.push(line.replace(/^(\s*[`~]+sql)\s.*$/, "$1"));
      continue;
    }
    if (fence !== null) {
      if (!diagramId(line)) (drawing ?? out).push(line);
      continue;
    }
    const open = MCQ_OPEN.exec(line);
    if (open) {
      const id = ID_ATTRIBUTE.exec(open[1]);
      out.push(`[Practice question${id ? ` ${id[1]}` : ""}]`);
      inQuestion = true;
      continue;
    }
    if (inQuestion) {
      if (MCQ_CLOSE.test(line)) inQuestion = false;
      continue;
    }
    if (/^(import|export)\s/.test(line) || PICTURE.test(line) || REAL_EXAMPLE_CLOSE.test(line)) continue;
    const example = REAL_EXAMPLE.exec(line);
    if (example) {
      out.push(`**Real-world example: ${example[1]}**`);
      continue;
    }
    const partial = PARTIAL_TAG.exec(line);
    if (partial && partials.has(partial[1])) {
      out.push(partialBody(partials.get(partial[1])!));
      continue;
    }
    if (/^#{1,6}\s/.test(line)) {
      out.push(line.replace(HEADING_ID, ""));
      continue;
    }
    out.push(line.replace(QUESTION_MARKER, " "));
  }
  return tidy(out.join("\n"));
}

/** Splits a multiple-choice question's lines (its tag to its closing tag)
 *  into the parts plugins/remark-multiple-choice.ts finds at build time:
 *  the stem, the choices with their explanations, and the overall
 *  explanation. */
export function parseMultipleChoice(lines: string[]): {
  stem: string;
  choices: AskAiChoice[];
  explanation: string;
} {
  const body = lines
    .filter((line) => !MCQ_OPEN.test(line) && !MCQ_CLOSE.test(line))
    .join("\n")
    .replace(DRAWINGS, (_, source: string) => figureText(source))
    .split("\n");
  const stem: string[] = [];
  const explanation: string[] = [];
  const choices: { text: string[]; note: string[]; correct: boolean }[] = [];
  let part: "stem" | "choices" | "explanation" = "stem";
  let fence: string | null = null;

  for (const line of body) {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    const inFence = fence !== null;
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fence === null) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
      }
    }
    if (!inFence && !fenceMatch) {
      const choice = /^- (\[o\]\s*)?(.*)$/.exec(line);
      if (part !== "explanation" && choice) {
        part = "choices";
        choices.push({
          text: [choice[2]],
          note: [],
          correct: Boolean(choice[1]),
        });
        continue;
      }
      if (part === "choices" && line.trim() !== "" && !/^\s/.test(line)) {
        part = "explanation";
      }
    }
    if (part === "stem") stem.push(line);
    else if (part === "explanation") explanation.push(line);
    else {
      const current = choices[choices.length - 1];
      const note = /^\s+>\s?(.*)$/.exec(line);
      if (note && !inFence) current.note.push(note[1]);
      else if (current.note.length) current.note.push(line.trim());
      else current.text.push(line.replace(/^ {2}/, ""));
    }
  }

  return {
    stem: tidy(stem.join("\n")),
    choices: choices.map((choice) => ({
      text: tidy(choice.text.join("\n")),
      note: tidy(choice.note.join("\n")),
      correct: choice.correct,
    })),
    explanation: tidy(explanation.join("\n")),
  };
}

/** The answers in each "Practice Questions" section's :::tip[Answers]
 *  block, paired in order with the section's problems, as
 *  plugins/remark-practice-answers.ts pairs them on the page. A section
 *  whose questions and answers do not pair up gets no answers here (the
 *  build fails on it anyway). */
export function practiceAnswers(
  lines: string[],
  problems: FoundQuestion[],
): Map<string, string> {
  const answers = new Map<string, string>();
  const bySection = new Map<number, FoundQuestion[]>();
  for (const problem of problems) {
    let heading = problem.line;
    while (heading > 0 && !/^##\s/.test(lines[heading])) heading--;
    if (!bySection.has(heading)) bySection.set(heading, []);
    bySection.get(heading)!.push(problem);
  }
  for (const [heading, group] of bySection) {
    let end = heading + 1;
    while (end < lines.length && !/^#{1,2}\s/.test(lines[end])) end++;
    const start = lines
      .slice(heading, end)
      .findIndex((line) => /^:::tip\[Answers\]/.test(line));
    if (start === -1) continue;
    const items: string[][] = [];
    let depth = 0;
    for (const line of lines.slice(heading + start + 1, end)) {
      if (/^:::\s*$/.test(line)) {
        if (depth === 0) break;
        depth--;
      } else if (/^:::\w/.test(line)) depth++;
      if (depth === 0 && /^(?:\d+\.|\*\*\d+\.\*\*)\s/.test(line)) {
        items.push([line]);
      } else if (items.length) {
        items[items.length - 1].push(line);
      }
    }
    if (items.length !== group.length) continue;
    group.forEach((problem, index) => {
      if (problem.id) answers.set(problem.id, tidy(items[index].join("\n")));
    });
  }
  return answers;
}

/** The text of one question, for its file under questions/. */
export function questionText(
  question: FoundQuestion,
  lines: string[],
  partials: Map<string, string>,
  answers: Map<string, string>,
): Pick<AskAiQuestion, "kind"> & Record<string, unknown> {
  const own = lines.slice(question.line, question.end);
  if (question.kind === "multiple-choice") {
    return { kind: question.kind, ...parseMultipleChoice(own) };
  }
  if (question.kind === "problem") {
    return {
      kind: question.kind,
      text: tidy(own.join("\n").replace(QUESTION_MARKER, " ")),
      answer: (question.id && answers.get(question.id)) ?? null,
    };
  }
  return { kind: question.kind, text: cleanLines(own, partials) };
}

export function writeAskAiContext(outDir: string, context: AskAiContext): void {
  const dir = path.join(outDir, ASK_AI_DIR);
  mkdirSync(path.join(dir, "pages"), { recursive: true });
  mkdirSync(path.join(dir, "questions"), { recursive: true });

  const paths: Record<string, string> = { ...context.aliases };
  for (const page of context.pages) {
    paths[page.url] = page.uid;
    writeFileSync(
      path.join(dir, "pages", `${page.uid}.json`),
      JSON.stringify(page),
    );
  }
  writeFileSync(path.join(dir, "paths.json"), JSON.stringify(paths));
  const meta: AskAiMeta = { version: context.version };
  writeFileSync(path.join(dir, "meta.json"), JSON.stringify(meta));

  // One file per kind, exam section, and hundred, so the Worker reads a
  // small file for each question: MCQ-FAR-00123 is in mcq-far-001.json.
  const shards = new Map<string, Record<string, AskAiQuestion>>();
  for (const [id, question] of Object.entries(context.questions)) {
    const key = questionShard(id);
    if (!shards.has(key)) shards.set(key, {});
    shards.get(key)![id] = question;
  }
  for (const [key, shard] of shards) {
    writeFileSync(
      path.join(dir, "questions", `${key}.json`),
      JSON.stringify(shard),
    );
  }
}

/* Saved answers */

/** What writeSavedAnswers or writeCardAnswers found, for the build's log. */
export type SavedAnswersReport = {
  questions: number;
  answers: number;
  /** Questions whose text changed since their answers were written. */
  stale: string[];
  /** Answers for questions no longer in the book. */
  gone: string[];
  /** Files that break the format, which fail a production build. */
  errors: string[];
};

const emptyReport = (): SavedAnswersReport => ({
  questions: 0,
  answers: 0,
  stale: [],
  gone: [],
  errors: [],
});

/** Says how many saved answers the build serves, and which wait to be
 *  written again; a malformed file fails a production build. */
export function logSavedAnswers(
  report: SavedAnswersReport,
  plugin: string,
  what: "question" | "simulation" | "flashcard",
): void {
  const some = (ids: string[]) =>
    `${ids.slice(0, 5).join(", ")}${ids.length > 5 ? `, and ${ids.length - 5} more` : ""}`;
  if (report.errors.length) {
    const message = [
      `Saved answer check found ${report.errors.length} problem(s). See "Ask AI" in AGENTS.md.`,
      ...report.errors.map((error) => `- ${error}`),
    ].join("\n");
    if (process.env.NODE_ENV === "production") throw new Error(message);
    console.warn(`[${plugin}] ${message}`);
  }
  if (report.questions || report.stale.length || report.gone.length) {
    console.log(
      `[${plugin}] Ask AI serves ${report.answers} saved answer(s) for ${report.questions} ${what}(s).`,
    );
  }
  if (report.stale.length) {
    console.warn(
      `[${plugin}] ${report.stale.length} ${what}(s) changed since their saved answers were written, so they get live answers until \`npm run write-ask-ai-answers\` writes new ones: ${some(report.stale)}.`,
    );
  }
  if (report.gone.length) {
    console.warn(
      `[${plugin}] ask-ai-answers/ has answers for ${report.gone.length} ${what}(s) no longer in the book: ${some(report.gone)}.`,
    );
  }
}

/** Checks one saved answer to a question; returns a problem, or null. */
function savedAnswerProblem(
  answer: SavedAnswer,
  questionId: string,
  presets: { id: string }[],
): string | null {
  const parsed = parseSavedId(answer.id);
  if (!parsed) return `${answer.id}: not a saved answer ID`;
  const preset = presets.find((each) => each.id === answer.preset);
  if (!preset) return `${answer.id}: no preset "${answer.preset}" in presets.ts`;
  const expected = savedId(savedKey(questionId, preset.id), parsed.version);
  if (answer.id !== expected) return `${answer.id}: should be ${expected}`;
  if (typeof answer.text !== "string" || !answer.text.trim()) {
    return `${answer.id}: no text`;
  }
  if (
    !Array.isArray(answer.followups) ||
    answer.followups.some((followup) => typeof followup !== "string")
  ) {
    return `${answer.id}: followups should be a list of questions`;
  }
  return null;
}

/** Checks a question's or a flashcard's saved answers. */
function savedAnswersProblems(
  { question, answers }: SavedAnswersSource,
  presets: { id: string }[],
): string[] {
  if (!Array.isArray(answers)) return [`${question}: no answers`];
  const problems = answers
    .map((answer) => savedAnswerProblem(answer, question, presets))
    .filter((problem): problem is string => problem !== null);
  if (new Set(answers.map((answer) => answer.id)).size !== answers.length) {
    problems.push(`${question}: an answer ID is used twice`);
  }
  return problems;
}

/** The start of a simulation's ID. */
const SIMULATION_ID = "TBS-";

/**
 * Serves the saved answers in the repository's ask-ai-answers/ folder
 * (packages/core/src/ask-ai/saved.ts) that were written for their question as
 * it is now: one file a question, under ask-ai-context/answers/. A question
 * edited since its answers were written gets none until
 * `npm run write-ask-ai-answers` writes them again; until then the panel
 * asks the API, as it does for any question without saved answers.
 *
 * book-refs.ts serves those of the multiple-choice questions, and
 * practice-pages.ts those of the simulations. Every simulation gets a file,
 * with no answers when it has none, so that the panel can tell that it has
 * none.
 */
export function writeSavedAnswers(
  siteDir: string,
  outDir: string,
  kind: "multiple-choice" | "simulation",
  questions: Readonly<Record<string, AskAiQuestion>>,
): SavedAnswersReport {
  const report = emptyReport();
  const source = path.join(siteDir, SAVED_SOURCE_DIR);
  const dir = path.join(outDir, ASK_AI_DIR, "answers");
  mkdirSync(dir, { recursive: true });
  const serve = (served: SavedAnswers) =>
    writeFileSync(
      path.join(outDir, ASK_AI_DIR, savedAnswersFile(served.question)),
      JSON.stringify(served),
    );
  if (kind === "simulation") {
    for (const id of Object.keys(questions)) serve({ question: id, answers: [] });
  }
  if (!existsSync(source)) return report;

  for (const exam of readdirSync(source, { withFileTypes: true })) {
    if (!exam.isDirectory() || exam.name === SAVED_CARDS_DIR) continue;
    for (const name of readdirSync(path.join(source, exam.name))) {
      if (!name.endsWith(".json")) continue;
      if (name.startsWith(SIMULATION_ID) !== (kind === "simulation")) continue;
      const relative = `${SAVED_SOURCE_DIR}/${exam.name}/${name}`;
      const id = name.slice(0, -".json".length);
      let file: SavedAnswersSource;
      try {
        file = JSON.parse(readFileSync(path.join(source, exam.name, name), "utf8"));
      } catch (error) {
        report.errors.push(`${relative}: ${(error as Error).message}`);
        continue;
      }
      if (file.question !== id || id.split("-")[1]?.toLowerCase() !== exam.name) {
        report.errors.push(
          `${relative}: should hold the answers for ${file.question}, in ${SAVED_SOURCE_DIR}/${file.question?.split("-")[1]?.toLowerCase()}/`,
        );
        continue;
      }
      const question = questions[id];
      if (question?.kind !== kind) {
        report.gone.push(id);
        continue;
      }
      const problems = savedAnswersProblems(
        file,
        kind === "simulation" ? SIMULATION_PRESETS : PRESETS,
      );
      if (problems.length) {
        report.errors.push(...problems.map((problem) => `${relative}: ${problem}`));
        continue;
      }
      if (file.hash !== question.hash) {
        report.stale.push(id);
        continue;
      }
      const served: SavedAnswers = {
        question: id,
        answers: file.answers.map(({ id: answerId, preset, text, followups, model }) => {
          // An answer that explains each choice says which are right and
          // wrong, which the panel draws as a green check or a red x beside
          // each choice, with the choice in the same color.
          const marks =
            preset === EXPLAIN_CHOICES_PRESET && question.kind === "multiple-choice"
              ? choiceMarks(text, question.choices)
              : null;
          return {
            id: answerId,
            preset,
            text,
            followups,
            model,
            ...(marks ? { marks } : {}),
          };
        }),
      };
      serve(served);
      report.questions++;
      report.answers += served.answers.length;
    }
  }
  return report;
}

/**
 * Serves the flashcards' saved answers (ask-ai-answers/flashcards/, a file
 * per chapter) that were written for their card as it is now, under
 * ask-ai-context/card-answers/. Every chapter with cards gets a file, empty
 * when none of its cards has answers, so that the panel can tell that they
 * have none. `chapters` holds each chapter's cards by their keys.
 */
export function writeCardAnswers(
  siteDir: string,
  outDir: string,
  chapters: ReadonlyMap<string, Record<string, AskAiQuestion>>,
): SavedAnswersReport {
  const report = emptyReport();
  const source = path.join(siteDir, SAVED_SOURCE_DIR, SAVED_CARDS_DIR);
  const dir = path.join(outDir, ASK_AI_DIR, "card-answers");
  mkdirSync(dir, { recursive: true });
  const served = new Map<string, SavedCardAnswers>([...chapters.keys()].map((uid) => [uid, {}]));

  for (const name of existsSync(source) ? readdirSync(source) : []) {
    if (!name.endsWith(".json")) continue;
    const relative = `${SAVED_SOURCE_DIR}/${SAVED_CARDS_DIR}/${name}`;
    const uid = name.slice(0, -".json".length);
    let file: SavedCardAnswersSource;
    try {
      file = JSON.parse(readFileSync(path.join(source, name), "utf8"));
    } catch (error) {
      report.errors.push(`${relative}: ${(error as Error).message}`);
      continue;
    }
    if (file.chapter !== uid || !Array.isArray(file.cards)) {
      report.errors.push(`${relative}: should hold the answers for the cards of ${uid}`);
      continue;
    }
    if (new Set(file.cards.map((card) => card.question)).size !== file.cards.length) {
      report.errors.push(`${relative}: a card is listed twice`);
    }
    for (const card of file.cards) {
      const current = chapters.get(uid)?.[card.question];
      const problems =
        cardChapter(card.question) === uid
          ? savedAnswersProblems(card, FLASHCARD_PRESETS)
          : [`${card.question}: not a card of ${uid}`];
      report.errors.push(...problems.map((problem) => `${relative}: ${problem}`));
      if (problems.length) continue;
      if (!current) report.gone.push(card.question);
      else if (card.hash !== current.hash) report.stale.push(card.question);
      else {
        served.get(uid)![card.question] = {
          question: card.question,
          answers: card.answers.map(({ id, preset, text, followups, model }) => ({
            id,
            preset,
            text,
            followups,
            model,
          })),
        };
        report.questions++;
        report.answers += card.answers.length;
      }
    }
  }
  for (const [uid, cards] of served) {
    writeFileSync(path.join(dir, `${uid}.json`), JSON.stringify(cards));
  }
  return report;
}
