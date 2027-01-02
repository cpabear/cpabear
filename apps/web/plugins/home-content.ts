import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { loadFreshModule } from "@docusaurus/utils";
import type { DrawnFigure } from "@cpabear/core/figure";
import { EXAM_SECTIONS, type ExamSectionId } from "@cpabear/core/sections";
import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { whyBlocks } from "@cpabear/core/simulation/why";
import { QUERY, type HomeQuery } from "../src/components/Home/query";
import { linesOf } from "../src/components/SqlBlock/language";
import { findQuestions, sectionOf } from "./question-ids";
import { DRAWINGS, drawingOf } from "./remark-drawings";
import { drawTask } from "./simulation-drawings";

// What the home page shows of the book, read from the chapters at build time
// so it never drifts from them: a few real practice questions for the hero's
// tabs, how many questions, chapters, flashcards, and journal entries the book
// has, and the chapters' titles. With them goes the SQL query to try, colored.
// The home page reads it with usePluginData("home-content"), and so do the
// sections' own pages and /textbooks, for the counts.
//
// What the home page alone needs, and is too large for every page to load, goes
// in files of its own (src/components/Home/generated.d.ts): the simulations to
// try, and the two explanations with a drawing.

/** The questions the hero shows. Multiple choice: five per exam section,
 *  easiest first, picked to be approachable for a visitor who has not
 *  studied the topic yet: short, with a concept a newcomer can reason
 *  about, and no computation. Problems: one per section, and none in REG,
 *  which has review exercises instead. */
const HOME_QUESTIONS = {
  multipleChoice: {
    far: ["MCQ-FAR-00014", "MCQ-FAR-00102", "MCQ-FAR-00884", "MCQ-FAR-00356", "MCQ-FAR-00813"],
    aud: ["MCQ-AUD-00602", "MCQ-AUD-00793", "MCQ-AUD-00356", "MCQ-AUD-00198", "MCQ-AUD-00210"],
    reg: ["MCQ-REG-00179", "MCQ-REG-00042", "MCQ-REG-00598", "MCQ-REG-00847", "MCQ-REG-00157"],
    bar: ["MCQ-BAR-00311", "MCQ-BAR-00184", "MCQ-BAR-00398", "MCQ-BAR-00403", "MCQ-BAR-00344"],
    isc: ["MCQ-ISC-00489", "MCQ-ISC-00283", "MCQ-ISC-00571", "MCQ-ISC-00484", "MCQ-ISC-00376"],
    tcp: ["MCQ-TCP-00502", "MCQ-TCP-00216", "MCQ-TCP-00636", "MCQ-TCP-00715", "MCQ-TCP-00327"],
  },
  problem: {
    far: "PRB-FAR-00013",
    aud: "PRB-AUD-00001",
    bar: "PRB-BAR-00008",
    isc: "PRB-ISC-00035",
    tcp: "PRB-TCP-00008",
  },
} as const;

/** The explanations that show their drawing: a multiple-choice question, and one
 *  response of the sample simulation for a section, by the row of its table, with
 *  what the simulation asks about it as a question of its own. */
const HOME_VISUALS = {
  question: "MCQ-ISC-00087",
  response: {
    section: "bar",
    row: 3,
    asked: "Grizzly Inc. makes camp stoves. How does its total cost of electricity behave as volume changes?",
  },
} as const;

const SAMPLES_FILE = "src/components/Home/simulations.ts";
type Samples = Record<ExamSectionId, TbsQuestion>;

export type HomeVisuals = {
  question: {
    id: string;
    section: string;
    stem: string;
    answer: string;
    /** The right choice's explanation, as Markdown. */
    why: string;
    drawing: DrawnFigure;
  };
  response: {
    id: string;
    section: string;
    asked: string;
    /** The response, and what its exhibit says of it. */
    label: string;
    facts: [name: string, value: string][];
    answer: string;
    why: string;
    drawing: DrawnFigure;
  };
};

export type HomeChoice = { label: string; note: string; correct: boolean };

/** A question's parts as Markdown, with the book's escapes (\$) in place. */
export type HomeMultipleChoice = {
  id: string;
  url: string;
  chapter: string;
  stem: string;
  choices: HomeChoice[];
  explanation: string;
};

export type HomeProblem = {
  id: string;
  url: string;
  chapter: string;
  question: string;
  answer: string;
};

export type HomeContent = {
  counts: {
    chapters: Record<string, number>;
    multipleChoice: number;
    /** Multiple-choice questions, by exam section: the chapters' own and the
     *  practice sets'. */
    questions: Record<string, number>;
    /** How many of them have a drawing in their explanation. */
    drawn: number;
    /** Flashcards, by exam section. */
    flashcards: Record<string, number>;
    /** Task-based simulations, by exam section. */
    simulations: Record<string, number>;
    problems: number;
    exercises: number;
    journals: number;
    statements: number;
  };
  /** Each section's questions, in the order HOME_QUESTIONS lists them. */
  multipleChoice: Record<string, HomeMultipleChoice[]>;
  problems: Record<string, HomeProblem>;
  /** Every chapter's title, exam section, and URL. */
  chapters: { section: string; title: string; url: string }[];
  /** The titles of the simulations to try. */
  samples: Record<ExamSectionId, string>;
  /** The SQL to try, with its lines colored, as plugins/remark-sql.ts does for a chapter. */
  query: HomeQuery & { html: string };
};

/** How often a pattern matches in the files of each exam section's folder. */
function countIn(dir: string, pattern: RegExp): Record<string, number> {
  return Object.fromEntries(
    EXAM_SECTIONS.map(({ id }) => [
      id,
      readdirSync(path.join(dir, id), { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .reduce((sum, { parentPath, name }) => {
          const text = readFileSync(path.join(parentPath, name), "utf8");
          return sum + (text.match(pattern) ?? []).length;
        }, 0),
    ]),
  );
}

type Doc = {
  id: string;
  title: string;
  source: string;
  permalink: string;
  sidebar?: string;
};

type DocsContent = { loadedVersions: { docs: Doc[] }[] };

const MCQ_ITEM = /^- (\[o\] )?(.*)$/;

/** Splits a <MultipleChoice> block's lines into its stem, choices, and
 *  explanation, as plugins/remark-multiple-choice.ts does at build time. The
 *  home page's card has no room for a drawing. */
function readMultipleChoice(lines: string[]): Omit<HomeMultipleChoice, "id" | "url" | "chapter"> {
  const body = lines.slice(1, -1).join("\n").replace(DRAWINGS, "").split("\n");
  const first = body.findIndex((line) => MCQ_ITEM.test(line));
  const stem = body.slice(0, first).join("\n").trim();
  const choices: HomeChoice[] = [];
  let index = first;
  for (; index < body.length; index++) {
    const line = body[index];
    const item = MCQ_ITEM.exec(line);
    if (item) {
      choices.push({ label: item[2], note: "", correct: Boolean(item[1]) });
      continue;
    }
    if (/^\s+>\s?/.test(line)) {
      const last = choices[choices.length - 1];
      last.note = `${last.note} ${line.replace(/^\s+>\s?/, "")}`.trim();
      continue;
    }
    if (line.trim() === "") {
      // The list goes on past a blank line only if another choice follows.
      const next = body.slice(index + 1).find((l) => l.trim() !== "");
      if (next && (MCQ_ITEM.test(next) || /^\s+>/.test(next))) continue;
    }
    break;
  }
  const explanation = body.slice(index).join("\n").trim();
  return { stem, choices, explanation };
}

/** A question's drawing, its right choice, and why that is right. */
function visualQuestion(id: string, lines: string[]): HomeVisuals["question"] {
  const { stem, choices } = readMultipleChoice(lines);
  const right = choices.find(({ correct }) => correct);
  const [[, source] = []] = lines.join("\n").matchAll(DRAWINGS);
  if (!right || !source) throw new Error(`[home-content] ${id} has no drawing for the home page to show.`);
  return {
    id,
    section: id.split("-")[1],
    stem,
    answer: right.label,
    why: right.note,
    drawing: drawingOf(source, "home-question"),
  };
}

/** The same of one response of a simulation, by its row in the task's table,
 *  with what that row of the first exhibit says of it. */
function visualResponse(task: TbsQuestion, row: number): Omit<HomeVisuals["response"], "asked"> {
  const facts = task.exhibits[0].blocks.find((block) => block.kind === "table");
  const [label, answer] = task.body.find((block) => block.kind === "grid")?.rows[row] ?? [];
  const why = answer?.kind === "options" ? whyBlocks(answer.why) : [];
  const drawing = why.find((block) => typeof block === "object" && block.kind === "drawing");
  if (!facts?.head || label?.kind !== "text" || answer?.kind !== "options" || !drawing?.drawn) {
    throw new Error(`[home-content] ${task.id} has no drawing in row ${row} for the home page to show.`);
  }
  // After its number and its name
  const values = facts.rows[row - 1].slice(2);
  return {
    id: task.id,
    section: task.id.split("-")[1],
    label: label.text.replace(/^\d+\. /, ""),
    facts: facts.head[0].slice(2).map((name, i) => [name, `$${values[i]}`]),
    answer: answer.options[answer.answer],
    why: why.filter((block) => typeof block === "string").join(" "),
    drawing: drawing.drawn,
  };
}

const ITEM_NUMBER = /^(?:(\d+)\.|\*\*(\d+)\.\*\*)\s+/;
const MARKER = /\{\/\*\s*#[A-Za-z]+-[^\s*]*\s*\*\/\}\s*/;

/** An open-ended question's text, and its answer from the section's
 *  :::tip[Answers] block, matched by number. */
function readProblem(
  lines: string[],
  start: number,
  end: number,
): { question: string; answer: string } {
  const first = lines[start];
  const number = ITEM_NUMBER.exec(first);
  const n = number ? number[1] ?? number[2] : null;
  const question = [first.replace(ITEM_NUMBER, "").replace(MARKER, ""), ...lines.slice(start + 1, end)]
    .join("\n")
    .trim();
  let answer = "";
  const open = lines.findIndex((line, i) => i >= end && /^:::tip\[Answers\]/.test(line));
  if (open >= 0 && n) {
    const close = lines.findIndex((line, i) => i > open && /^:::\s*$/.test(line));
    const block = lines.slice(open + 1, close < 0 ? lines.length : close);
    const at = block.findIndex((line) => {
      const m = ITEM_NUMBER.exec(line);
      return m && (m[1] ?? m[2]) === n;
    });
    if (at >= 0) {
      const rest = block.slice(at + 1);
      const stop = rest.findIndex((line) => ITEM_NUMBER.test(line));
      answer = [block[at].replace(ITEM_NUMBER, ""), ...(stop < 0 ? rest : rest.slice(0, stop))]
        .join("\n")
        .trim();
    }
  }
  return { question, answer };
}

export default function homeContent(context: LoadContext): Plugin {
  return {
    name: "home-content",
    getPathsToWatch: () => [path.join(context.siteDir, SAMPLES_FILE)],

    async allContentLoaded({ allContent, actions }) {
      const docs = (allContent["docusaurus-plugin-content-docs"]?.default as DocsContent | undefined)
        ?.loadedVersions[0]?.docs;
      if (!docs) return;
      const wanted = new Map<
        string,
        { kind: "multipleChoice" | "problem"; section: string; order: number }
      >();
      for (const [section, ids] of Object.entries(HOME_QUESTIONS.multipleChoice)) {
        ids.forEach((id, order) => wanted.set(id, { kind: "multipleChoice", section, order }));
      }
      for (const [section, id] of Object.entries(HOME_QUESTIONS.problem)) {
        wanted.set(id, { kind: "problem", section, order: 0 });
      }
      const loaded = (await loadFreshModule(path.join(context.siteDir, SAMPLES_FILE))) as { SIMULATIONS: Samples };
      const samples = Object.fromEntries(
        Object.entries(loaded.SIMULATIONS).map(([section, task]) => [section, drawTask(task)]),
      ) as Samples;
      let visual: HomeVisuals["question"] | null = null;
      const order = (id: string) => wanted.get(id)?.order ?? 0;
      const result: HomeContent = {
        counts: {
          chapters: {},
          multipleChoice: 0,
          questions: {},
          drawn: 0,
          // A card of a deck starts with a heading that names it.
          flashcards: countIn(path.join(context.siteDir, "flashcards"), /^## /gm),
          simulations: countIn(path.join(context.siteDir, "simulations"), /^\s*id: "TBS-/gm),
          problems: 0,
          exercises: 0,
          journals: 0,
          statements: 0,
        },
        multipleChoice: {},
        problems: {},
        chapters: [],
        samples: Object.fromEntries(
          Object.entries(samples).map(([section, { title }]) => [section, title]),
        ) as HomeContent["samples"],
        query: { ...QUERY, html: linesOf(QUERY.code).join("\n") },
      };

      const countQuestion = (section: string, lines: string[]) => {
        result.counts.multipleChoice++;
        result.counts.questions[section] = (result.counts.questions[section] ?? 0) + 1;
        if (lines.some((line) => line.startsWith("```drawing"))) result.counts.drawn++;
      };

      for (const doc of docs) {
        const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
        const relative = path.relative(path.join(context.siteDir, "docs"), file);
        const section = sectionOf(relative)?.toLowerCase();
        if (!section) continue;
        const text = readFileSync(file, "utf8");
        const lines = text.split("\n");
        const isIndex = doc.id.endsWith("/index");
        if (!isIndex && doc.sidebar) {
          result.counts.chapters[section] = (result.counts.chapters[section] ?? 0) + 1;
          result.chapters.push({ section, title: doc.title, url: doc.permalink });
        }
        result.counts.journals += (text.match(/^```journal\s*$/gm) ?? []).length;
        result.counts.statements += (text.match(/^```statement\s*$/gm) ?? []).length;
        for (const found of findQuestions(lines)) {
          const own = lines.slice(found.line, found.end);
          if (found.kind === "multiple-choice") countQuestion(section, own);
          if (found.id === HOME_VISUALS.question) visual = visualQuestion(found.id, own);
          if (found.kind === "problem") result.counts.problems++;
          if (found.kind === "exercise") result.counts.exercises++;
          const want = found.id ? wanted.get(found.id) : undefined;
          if (!want || !found.id) continue;
          const url = `/question?id=${found.id}`;
          if (want.kind === "multipleChoice") {
            (result.multipleChoice[want.section] ??= []).push({
              id: found.id,
              url,
              chapter: doc.title,
              ...readMultipleChoice(own),
            });
          } else {
            result.problems[want.section] = {
              id: found.id,
              url,
              chapter: doc.title,
              ...readProblem(lines, found.line, found.end),
            };
          }
        }
      }

      // The practice sets' questions (practice/) count among the practice
      // questions too, though the hero shows only the book's.
      const sets = (allContent["docusaurus-plugin-content-docs"]?.practice as DocsContent | undefined)
        ?.loadedVersions[0]?.docs;
      for (const doc of sets ?? []) {
        const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
        const section = sectionOf(path.relative(path.join(context.siteDir, "practice"), file))?.toLowerCase();
        if (!section) continue;
        const lines = readFileSync(file, "utf8").split("\n");
        for (const found of findQuestions(lines)) {
          if (found.kind === "multiple-choice") countQuestion(section, lines.slice(found.line, found.end));
        }
      }

      for (const questions of Object.values(result.multipleChoice)) {
        questions.sort((a, b) => order(a.id) - order(b.id));
      }
      const missing = [...wanted.keys()].filter(
        (id) =>
          !Object.values(result.multipleChoice).some((qs) => qs.some((q) => q.id === id)) &&
          !Object.values(result.problems).some((q) => q.id === id),
      );
      if (missing.length > 0) {
        const message = `[home-content] The home page shows questions that are not in the book: ${missing.join(", ")}. Choose others in plugins/home-content.ts.`;
        if (process.env.NODE_ENV === "production") throw new Error(message);
        console.warn(message);
      }
      if (!visual) {
        throw new Error(
          `[home-content] ${HOME_VISUALS.question} is not in the chapters. Choose another in plugins/home-content.ts.`,
        );
      }
      const { section, row, asked } = HOME_VISUALS.response;
      const visuals: HomeVisuals = {
        question: visual,
        response: { ...visualResponse(samples[section], row), asked },
      };
      await Promise.all([
        actions.createData("samples.json", JSON.stringify(samples)),
        actions.createData("visuals.json", JSON.stringify(visuals)),
      ]);
      actions.setGlobalData(result);
    },
  };
}
