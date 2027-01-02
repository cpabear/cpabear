import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import { QUERY, type HomeQuery } from "../src/components/Home/query";
import { linesOf } from "../src/components/SqlBlock/language";
import { findQuestions, sectionOf } from "./question-ids";
import { DRAWINGS } from "./remark-drawings";

// What the home page shows of the book, read from the chapters at build time
// so it never drifts from them: a few real practice questions for the hero's
// tabs, how many questions, chapters, flashcards, and journal entries the book
// has, and the chapters' titles. With them goes the SQL query to try, colored.
// The home page reads it with usePluginData("home-content"), and so do the
// sections' own pages and /textbooks, for the counts.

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
      const order = (id: string) => wanted.get(id)?.order ?? 0;
      const result: HomeContent = {
        counts: {
          chapters: {},
          multipleChoice: 0,
          questions: {},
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
        query: { ...QUERY, html: linesOf(QUERY.code).join("\n") },
      };

      const countQuestion = (section: string) => {
        result.counts.multipleChoice++;
        result.counts.questions[section] = (result.counts.questions[section] ?? 0) + 1;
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
          if (found.kind === "multiple-choice") countQuestion(section);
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
              ...readMultipleChoice(lines.slice(found.line, found.end)),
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
          if (found.kind === "multiple-choice") countQuestion(section);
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
      actions.setGlobalData(result);
    },
  };
}
