// Gives every practice question without an ID a new one (see "Question IDs"
// in AGENTS.md and plugins/question-ids.ts): its kind, its chapter's exam
// section, and the next number free for that kind and section, such as
// MCQ-REG-00426. Run `npm run write-question-ids` after adding questions. It
// never changes an existing ID, and it never hands out a number that is in
// use anywhere in the book or its practice sets (practice/), or retired in
// retired-refs.json. Book chapters and practice sets share one set of IDs.
//
// Like scripts/check-questions.mjs, it needs a Node.js that runs TypeScript
// directly (22.18 or later), because it imports the plugin's source.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  QUESTION_DIRS,
  QUESTION_ID,
  findQuestions,
  isQuestionRef,
  newQuestionId,
  sectionOf,
  withId,
} from "../plugins/question-ids.ts";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));

// Each file with the folder it is in (docs/ or practice/), whose exam
// section folders give its questions their section. The book's chapters
// come first, so a run numbers new chapter questions before new practice
// set questions.
const files = QUESTION_DIRS.flatMap((dir) => {
  const base = join(ROOT, dir);
  if (!existsSync(base)) return [];
  return readdirSync(base, { recursive: true })
    .filter((entry) => /\.mdx?$/.test(entry))
    .filter((entry) => !entry.split("/").some((part) => part.startsWith("_")))
    .sort()
    .map((entry) => ({ base, file: join(base, entry) }));
});

// Every ID in use or retired, so a new one is never a repeat.
const taken = new Set();
const retired = JSON.parse(readFileSync(join(ROOT, "retired-refs.json"), "utf8"));
for (const id of Object.keys(retired)) if (isQuestionRef(id)) taken.add(id);
const sources = new Map();
const bases = new Map();
for (const { base, file } of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  sources.set(file, lines);
  bases.set(file, base);
  for (const question of findQuestions(lines)) {
    if (question.id) taken.add(question.id);
  }
}

let added = 0;
let malformed = 0;
for (const [file, lines] of sources) {
  const section = sectionOf(relative(bases.get(file), file));
  const missing = [];
  for (const question of findQuestions(lines)) {
    if (question.id !== null) {
      if (!QUESTION_ID.test(question.id)) {
        malformed++;
        console.log(
          `${relative(ROOT, file)}:${question.line + 1}: "${question.id}" is not a question ID; fix it by hand.`,
        );
      }
    } else if (!section) {
      malformed++;
      console.log(
        `${relative(ROOT, file)}:${question.line + 1}: this question is outside the six exam sections' folders, so it gets no ID.`,
      );
    } else {
      // Numbered top to bottom, so new questions in a chapter run in order.
      missing.push({ question, id: newQuestionId(question.kind, section, taken) });
    }
  }
  // Written from the end, so inserting a line for an exercise does not move
  // the questions still to come.
  for (const { question, id } of missing.reverse()) {
    if (question.kind === "exercise") {
      lines.splice(question.line + 1, 0, "", `{/* #${id} */}`);
    } else {
      lines[question.line] = withId(question.kind, lines[question.line], id);
    }
    added++;
  }
  const changed = missing.length > 0;
  if (changed) writeFileSync(file, lines.join("\n"));
}

console.log(
  `Added ${added} question ID${added === 1 ? "" : "s"}.` +
    (malformed ? ` ${malformed} malformed ID(s) need fixing by hand.` : ""),
);
process.exitCode = malformed ? 1 : 0;
