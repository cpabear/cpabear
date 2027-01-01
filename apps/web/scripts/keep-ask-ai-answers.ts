// Keeps Ask AI's saved answers (ask-ai-answers/) through an edit of their
// multiple-choice question that leaves them true, such as a shorter stem.
//
// The build serves a question's saved answers only while the question reads
// exactly as it did when they were written, so any edit, even a comma, takes
// them away. After an edit, this script compares each changed question with
// the way it was and checks that its answers still fit:
//
//   - the right choice, the number of choices, and the suggested questions it
//     gets are the same;
//   - the answer that explains the choices still names each one, so the panel
//     can mark them right and wrong;
//   - no answer, and no explanation in the question itself, mentions a figure,
//     a date, or a name that the question no longer gives.
//
// The answers of a question that passes stay, with their IDs and ratings, and
// are served again. The script names what does not fit in the others: put the
// fact back in the question, or change the sentence that rests on it, in the
// question or in its answers' file, and run the script again. When little of
// an answer is still true, write it again with `npm run write-ask-ai-answers`.
//
//   npm run keep-ask-ai-answers -- [which] [how]
//
//   --section aud             one exam section
//   --question MCQ-AUD-00811  one question (repeat for more)
//   --since origin/main       where to find the questions as they were
//                             (default: HEAD, for an edit not yet committed)
//   --dry-run                 check them and change nothing
//   --words                   also list the sentences that use an uncommon
//                             word the question no longer has. Many are fine,
//                             but read them after a stem is cut
//   --sure                    keep the answers of the questions named with
//                             --question whatever the check says, once you
//                             have read them
//
// It reads the chapters and the practice sets themselves, so it needs no
// build.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { isCalculationChoices, presetsFor } from "@cpabear/core/ask-ai/presets";
import {
  choiceMarks,
  EXPLAIN_CHOICES_PRESET,
  SAVED_SOURCE_DIR,
  type SavedAnswersSource,
} from "@cpabear/core/ask-ai/saved";
import { parseMultipleChoice } from "../plugins/ask-ai-context";
import { questionHash } from "../plugins/book-refs";
import { findQuestions, QUESTION_DIRS } from "../plugins/question-ids";

const ROOT = path.resolve(__dirname, "..");

const { values: options } = parseArgs({
  options: {
    section: { type: "string" },
    question: { type: "string", multiple: true, default: [] },
    since: { type: "string", default: "HEAD" },
    "dry-run": { type: "boolean", default: false },
    words: { type: "boolean", default: false },
    sure: { type: "boolean", default: false },
  },
});
if (options.sure && !options.question.length) {
  throw new Error("--sure needs the questions, each with --question.");
}

type Question = ReturnType<typeof parseMultipleChoice> & { hash: string };

/** The multiple-choice questions in a chapter's or a set's source, by ID. */
function questionsIn(source: string): Map<string, Question> {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const questions = new Map<string, Question>();
  for (const { kind, id, line, end } of findQuestions(lines)) {
    if (kind !== "multiple-choice" || !id) continue;
    const own = lines.slice(line, end);
    questions.set(id, { ...parseMultipleChoice(own), hash: questionHash(own) });
  }
  return questions;
}

/** A file's questions as they were at --since. */
const before = new Map<string, Map<string, Question>>();
function questionsBefore(file: string): Map<string, Question> {
  let questions = before.get(file);
  if (!questions) {
    let source = "";
    try {
      source = execFileSync("git", ["show", `${options.since}:./${file}`], {
        cwd: ROOT,
        encoding: "utf8",
        maxBuffer: 1 << 26,
        stdio: ["ignore", "pipe", "ignore"],
      });
    } catch {
      // The file was not there yet.
    }
    questions = questionsIn(source);
    before.set(file, questions);
  }
  return questions;
}

/** Markdown as a reader sees it, near enough to compare words. */
function plain(text: string): string {
  return text.replace(/\\(?=[$%])/g, "").replace(/[*`|]/g, " ").replace(/\s+/g, " ");
}

function sentences(text: string): string[] {
  return text
    .split(/\n+/)
    .flatMap((line) => plain(line).split(/(?<=[.?!:]) +(?=[A-Z$"(])/))
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

const MONTH =
  "(?:January|February|March|April|May|June|July|August|September|October|November|December)";
const MONTHS = new RegExp(`^${MONTH}$`);
const FIGURE = new RegExp(
  `Year \\d|${MONTH}(?: \\d{1,2}\\b)?|\\$?\\d[\\d,]*(?:\\.\\d+)?(?:%| (?:million|billion)\\b)?`,
  "g",
);

/** The figures and dates in a text: "$85,000", "25%", "March 6", "Year 2". */
function figures(text: string): Set<string> {
  const found = plain(text).match(FIGURE) ?? [];
  return new Set(found.map((figure) => figure.replace(/,$/, "")));
}

/** The capitalized words in a text. With `inside`, only those that do not
 *  open a sentence, which are names. */
function capitalized(text: string, inside = false): Set<string> {
  return new Set(
    sentences(text).flatMap((sentence) =>
      [...sentence.matchAll(/(?<![\w-])[A-Z][A-Za-z]+/g)]
        .filter((match) => !inside || match.index > 0)
        .map((match) => match[0])
        .filter((word) => !MONTHS.test(word)),
    ),
  );
}

/** A text's longer words, without their endings, so "engages" finds
 *  "engaged". */
function stems(text: string): Set<string> {
  const words = plain(text).toLowerCase().match(/[a-z]{5,}/g) ?? [];
  return new Set(words.map((word) => word.replace(/(?:ing|ed|es|s|e)$/, "")));
}

function without<T>(from: Set<T>, ...others: Set<T>[]): Set<T> {
  return new Set([...from].filter((item) => !others.some((other) => other.has(item))));
}

type Part = { name: string; text: string };

/** Everything written about a question: its own explanations and its saved
 *  answers, follow-up questions included. */
function writtenAbout(question: Question, file: SavedAnswersSource): Part[] {
  return [
    ...question.choices.map(({ note }, index) => ({
      name: `the explanation of choice ${index + 1}`,
      text: note,
    })),
    { name: "the overall explanation", text: question.explanation },
    ...file.answers.map(({ preset, text, followups }) => ({
      name: preset,
      text: [text, ...followups].join("\n"),
    })),
  ];
}

const same = (a: string, b: string) => plain(a).trim() === plain(b).trim();

/** What no longer fits, one line each: first what must be put right, then,
 *  for --words, what is worth reading. `common` holds the words that many
 *  questions use, which say little about any one of them. */
function check(
  id: string,
  was: Question,
  now: Question,
  file: SavedAnswersSource,
  common: Set<string>,
): { problems: string[]; words: string[] } {
  const problems: string[] = [];
  const words: string[] = [];
  const right = (question: Question) => question.choices.findIndex((choice) => choice.correct);

  if (was.choices.length !== now.choices.length) problems.push("the number of choices changed");
  else if (!same(was.choices[right(was)].text, now.choices[right(now)].text)) {
    problems.push(`the right choice changed: "${now.choices[right(now)].text}"`);
  }

  const calculation = isCalculationChoices(now.choices.map((choice) => choice.text));
  const offered = presetsFor({ question: id, calculation }).map((preset) => preset.id);
  for (const preset of offered) {
    if (!file.answers.some((answer) => answer.preset === preset)) {
      problems.push(`it now needs an answer to ${preset}`);
    }
  }
  for (const { preset, text } of file.answers) {
    if (!offered.includes(preset)) problems.push(`it no longer gets ${preset}`);
    if (preset !== EXPLAIN_CHOICES_PRESET) continue;
    const marks = choiceMarks(text, now.choices);
    if (JSON.stringify(marks) !== JSON.stringify(choiceMarks(text, was.choices))) {
      problems.push(`${preset} no longer names each choice in bold`);
    }
  }

  const given = [now.stem, ...now.choices.map((choice) => choice.text)].join("\n");
  const parts = writtenAbout(now, file);
  const names = capitalized([was.stem, ...parts.map((part) => part.text)].join("\n"), true);
  const gone = without(figures(was.stem), figures(given));
  const goneNames = without(capitalized(was.stem), capitalized(given));
  const goneWords = without(stems(was.stem), stems(given), common);
  for (const { name, text } of parts) {
    for (const sentence of sentences(text)) {
      const missing = [
        ...without(gone, without(gone, figures(sentence))),
        ...[...goneNames].filter((word) => names.has(word) && capitalized(sentence).has(word)),
      ];
      if (missing.length) {
        problems.push(`${name} mentions ${missing.join(", ")}: "${sentence}"`);
        continue;
      }
      const used = without(goneWords, without(goneWords, stems(sentence)));
      if (used.size) words.push(`${name} (${[...used].join(", ")}): "${sentence}"`);
    }
  }
  return { problems, words };
}

function markdownFiles(dir: string): string[] {
  if (!existsSync(path.join(ROOT, dir))) return [];
  return readdirSync(path.join(ROOT, dir), { recursive: true, encoding: "utf8" })
    .filter((name) => /\.mdx?$/.test(name))
    .map((name) => path.join(dir, name))
    .sort();
}

/** The words in more than one in 20 of the questions. */
function commonWords(questions: Question[]): Set<string> {
  const counts = new Map<string, number>();
  for (const { stem, choices, explanation } of questions) {
    const text = [stem, ...choices.flatMap((choice) => [choice.text, choice.note]), explanation];
    for (const word of stems(text.join("\n"))) counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return new Set([...counts].filter(([, n]) => n * 20 > questions.length).map(([word]) => word));
}

const files = QUESTION_DIRS.flatMap((dir) =>
  markdownFiles(path.join(dir, options.section?.toLowerCase() ?? "")),
).map((file) => ({ file, questions: questionsIn(readFileSync(path.join(ROOT, file), "utf8")) }));
const common = options.words
  ? commonWords(files.flatMap(({ questions }) => [...questions.values()]))
  : new Set<string>();

let kept = 0;
let open = 0;
const wanted = new Set(options.question);
for (const { file, questions } of files) {
  for (const [id, now] of questions) {
    if (wanted.size && !wanted.has(id)) continue;
    const saved = path.join(ROOT, SAVED_SOURCE_DIR, id.split("-")[1].toLowerCase(), `${id}.json`);
    if (!existsSync(saved)) continue;
    const answers: SavedAnswersSource = JSON.parse(readFileSync(saved, "utf8"));
    if (answers.hash === now.hash) continue;

    const was = questionsBefore(file).get(id);
    const { problems, words } =
      was?.hash === answers.hash
        ? check(id, was, now, answers, common)
        : {
            problems: [`${options.since} does not have it as it was. Name an older commit with --since`],
            words: [],
          };
    const fits = problems.length === 0 || options.sure;
    if (!fits || (options.words && words.length)) {
      console.log(`\n${id} (${file})`);
      if (!options.sure) for (const problem of problems) console.log(`  FIX   ${problem}`);
      if (options.words) for (const line of words) console.log(`  read  ${line}`);
    }
    if (!fits) {
      open++;
      continue;
    }
    kept++;
    if (options["dry-run"]) continue;
    answers.hash = now.hash;
    writeFileSync(saved, `${JSON.stringify(answers, null, 2)}\n`);
  }
}
console.log(
  `\n${kept} changed ${kept === 1 ? "question keeps its" : "questions keep their"} saved answers${options["dry-run"] ? " (nothing written)" : ""}. ${open} ${open === 1 ? "needs" : "need"} a fix first.`,
);
if (open) process.exitCode = 1;
