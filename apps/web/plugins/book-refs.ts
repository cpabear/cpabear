import { createHash } from "node:crypto";
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import {
  QUESTION_ID,
  findQuestions,
  isQuestionRef,
  type QuestionKind,
} from "./question-ids";
import { FIGURE_ID, findFigures, isFigureRef } from "./figure-ids";
import {
  cleanLines,
  logSavedAnswers,
  practiceAnswers,
  questionText,
  writeAskAiContext,
  writeSavedAnswers,
  type AskAiContext,
} from "./ask-ai-context";
import { DRAWINGS } from "./remark-drawings";
import { simulationFiles } from "./simulation-drawings";
import type {
  AskAiQuestion,
  AskAiSection,
} from "@cpabear/core/ask-ai/protocol";
import { isQuestionSetTitle } from "@cpabear/core/ask-ai/reading";

// Stable references for the test bank.
//
// Every chapter has a `uid` in its front matter, and every heading has an
// explicit ID written as an MDX comment at the end of the line:
//
//   ## Lower of Cost and Net Realizable Value {/* #lower-of-cost-and-net-realizable-value */}
//
// (The v4 future flag turns off the older `{#id}` syntax.) Neither ever
// changes, so a test bank question can point to
// `far-inventory#lower-of-cost-and-net-realizable-value` and keep working when
// the page is renamed, moved to another part, or its heading is reworded.
//
// This plugin checks those IDs while the site loads (a build fails on a
// problem; the dev server warns) and, after a build, writes:
//
// - `refs.json`: every page and section with its exam section, part, title,
//   current URL, and a hash of its text, plus the book version and the map of
//   retired IDs. The test bank validates its references against this file,
//   shows breadcrumbs and links from it, and flags questions for review when
//   a section's hash changes.
// - `/ref/<uid>` redirects in `_redirects`, so a link such as
//   `/ref/far-inventory#lower-of-cost-and-net-realizable-value` always reaches
//   the page's current URL. Browsers keep the `#section` through a redirect.
// - `ask-ai-context/`: the text of every section and question, which the Ask
//   AI chat API reads (see plugins/ask-ai-context.ts).
//
// Every practice question has a fixed ID too, such as MCQ-REG-00425 (see
// plugins/question-ids.ts). This plugin checks that each has one, unique
// across the book, and lists them in refs.json with the page and section
// they sit in. A question's permanent link is `/ref/MCQ-REG-00425`: a
// dynamic rule in `_redirects` for each kind sends it to the /question page,
// which looks the ID up in a small JSON file (`/questions/mcq-reg-00.json`
// for IDs MCQ-REG-00000 to 00999, written here) and moves on to the
// question's page and anchor. There are too many questions for one static
// redirect each.
//
// The practice sets (practice/, served at /practice/...) are checked and
// listed the same way, kept apart from the book: each is a page with its own
// uid and a `chapter` in its front matter, the uid of the chapter it
// practices. Its questions sit under `##` headings that repeat the
// chapter's own headings, IDs and all, so each question names the section
// of the book it tests. refs.json lists a set like a chapter, with its
// `chapter`, and each of its questions with `tests`, the chapter section it
// tests (`far-inventory#lower-of-cost-and-net-realizable-value`). Ask AI
// reads that chapter section with a question from a set, and the set's URL
// leads to its chapter in paths.json, so the panel works on the set's page
// as on the chapter's.
//
// Every figure has a fixed ID as well, such as FIG-AUD-00123 (see
// plugins/figure-ids.ts), which this plugin checks the same way.
//
// Retired IDs (a page or section that was removed, merged, or split) map to
// their replacement in `retired-refs.json` in the site's folder, apps/web.

const RETIRED_FILE = "retired-refs.json";
const UID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type SidebarItem = {
  type: string;
  id?: string;
  label?: string;
  items?: SidebarItem[];
};

type Doc = {
  id: string;
  title: string;
  source: string;
  permalink: string;
  sidebar?: string;
  lastUpdatedAt?: number | null;
  frontMatter: Record<string, unknown>;
};

type DocsContent = {
  loadedVersions: { docs: Doc[]; sidebars: Record<string, SidebarItem[]> }[];
};

export type SectionRef = {
  title: string;
  level: number;
  parent: string | null;
  hash: string;
};

export type PageRef = {
  exam: string;
  part: string | null;
  title: string;
  url: string;
  updated: string | null;
  hash: string;
  sections: Record<string, SectionRef>;
  /** For a practice set, the uid of the chapter it practices. */
  chapter?: string;
};

export type QuestionRef = {
  kind: QuestionKind;
  page: string;
  section: string | null;
  hash: string;
  /** For a question in a practice set, the chapter section it tests, such
   *  as far-inventory#lower-of-cost-and-net-realizable-value. */
  tests?: string;
};

export type Refs = {
  site: string;
  version: unknown;
  pages: Record<string, PageRef>;
  questions: Record<string, QuestionRef>;
  retired: Record<string, string>;
};

type Heading = {
  level: number;
  title: string;
  id: string | null;
  line: number;
};

/** A hash of a text, without the pictures beside it, which say nothing. */
export function hash(text: string): string {
  const normalized = text
    .replace(/^<Picture\b[^>]*\/>$/gm, "")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return createHash("sha256").update(normalized).digest("hex").slice(0, 12);
}

/** A hash of a question's text, without the drawings in its explanation, which
 *  show what its words say. So Ask AI's saved answers stay when it gets one. */
export const questionHash = (lines: string[]): string => hash(lines.join("\n").replace(DRAWINGS, ""));

/** Removes front matter and returns the body's lines. */
function bodyLines(source: string): string[] {
  const text = source.replace(/\r\n/g, "\n");
  const match = /^---\n[\s\S]*?\n---\n/.exec(text);
  return (match ? text.slice(match[0].length) : text).split("\n");
}

/** Markdown headings outside fenced code blocks. */
function parseHeadings(lines: string[]): Heading[] {
  const headings: Heading[] = [];
  let fence: string | null = null;
  lines.forEach((line, index) => {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fence === null) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
      }
      return;
    }
    if (fence !== null) return;
    const match = /^(#{1,6})\s+(.*?)\s*$/.exec(line);
    if (!match) return;
    const idMatch = /\s*\{\/\*\s*#(\S+)\s*\*\/\}$/.exec(match[2]);
    const raw = idMatch ? match[2].slice(0, idMatch.index) : match[2];
    headings.push({
      level: match[1].length,
      title: plainText(raw),
      id: idMatch ? idMatch[1] : null,
      line: index,
    });
  });
  return headings;
}

/** A heading or a title without its Markdown. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/(\*\*|__|`)/g, "")
    .replace(/\\([\\$*_`#[\]])/g, "$1")
    .trim();
}

/** MDX partials a page imports, by component name. */
function readPartials(lines: string[], file: string): Map<string, string> {
  const partials = new Map<string, string>();
  for (const line of lines) {
    const match =
      /^import\s+(\w+)\s+from\s+["'](\.{1,2}\/[^"']+\.mdx?)["'];?\s*$/.exec(
        line,
      );
    if (!match) continue;
    const partialPath = path.resolve(path.dirname(file), match[2]);
    if (existsSync(partialPath)) {
      partials.set(match[1], readFileSync(partialPath, "utf8"));
    }
  }
  return partials;
}

/** A section's text, with the text of any partial it renders. */
function withPartials(text: string, partials: Map<string, string>): string {
  let result = text;
  for (const [name, content] of partials) {
    if (new RegExp(`<${name}[\\s/>]`).test(text)) result += `\n${content}`;
  }
  return result;
}

/** Top-level category label for each doc ID in a sidebar. */
function partsByDoc(sidebars: Record<string, SidebarItem[]>): Map<string, string> {
  const parts = new Map<string, string>();
  const visit = (items: SidebarItem[], part: string | null) => {
    for (const item of items) {
      if (item.type === "category") {
        visit(item.items ?? [], part ?? item.label ?? null);
      } else if (item.type === "doc" && item.id && part) {
        parts.set(item.id, part);
      }
    }
  };
  for (const items of Object.values(sidebars)) visit(items, null);
  return parts;
}

function examOf(doc: Doc): string {
  const name = doc.sidebar?.replace(/Sidebar$/, "") ?? doc.id.split("/")[0];
  return name.toUpperCase();
}

/** What is wrong with a page's description, which search results show under
 *  its title. Without one, Docusaurus takes the first line of the text. */
function descriptionProblem(description: unknown): string | null {
  if (typeof description !== "string") return 'add a "description" to the front matter';
  const { length } = description;
  if (length < 80 || length > 165) return `its description has ${length} characters; write 80 to 165`;
  return null;
}

function readRetired(siteDir: string, errors: string[]): Record<string, string> {
  const file = path.join(siteDir, RETIRED_FILE);
  if (!existsSync(file)) return {};
  try {
    return JSON.parse(readFileSync(file, "utf8")) as Record<string, string>;
  } catch (error) {
    errors.push(`${RETIRED_FILE} is not valid JSON: ${String(error)}`);
    return {};
  }
}

export function collectRefs(
  context: LoadContext,
  content: DocsContent,
  practice?: DocsContent,
) {
  const { siteDir, siteConfig } = context;
  const errors: string[] = [];
  const pages: Record<string, PageRef> = {};
  const questions: Record<string, QuestionRef> = {};
  const uidFiles = new Map<string, string>();
  const questionPlaces = new Map<string, string>();
  const figurePlaces = new Map<string, string>();
  const checkFigures = (lines: string[], file: string): void => {
    for (const figure of findFigures(lines)) {
      const where = `${file}:${figure.line + 1}`;
      if (figure.id === null) {
        errors.push(`${where}: this ${figure.kind} has no ID. Run npm run write-figure-ids.`);
      } else if (!FIGURE_ID.test(figure.id)) {
        errors.push(
          `${where}: "${figure.id}" is not a figure ID (FIG, the exam section, and five digits, such as FIG-AUD-00123).`,
        );
      } else if (figurePlaces.has(figure.id)) {
        errors.push(
          `${where}: figure ID "${figure.id}" is already used at ${figurePlaces.get(figure.id)}.`,
        );
      } else figurePlaces.set(figure.id, where);
    }
  };
  const version = content.loadedVersions[0];
  const parts = partsByDoc(version.sidebars);
  const askAi: AskAiContext = {
    version: siteConfig.customFields?.bookVersion ?? null,
    pages: [],
    questions: {},
    aliases: {},
  };

  for (const doc of version.docs) {
    const file = path.join(siteDir, doc.source.replace(/^@site\//, ""));
    const relative = path.relative(siteDir, file);
    const uid = doc.frontMatter.uid;
    if (typeof uid !== "string" || !UID_PATTERN.test(uid)) {
      errors.push(
        `${relative}: add a "uid" to the front matter (lowercase words joined by hyphens, such as far-inventory).`,
      );
      continue;
    }
    if (/^(mcq|prb|ex)-/.test(uid)) {
      errors.push(
        `${relative}: uid "${uid}" starts like a question ID (mcq-, prb-, or ex-), which /ref/ links keep for questions.`,
      );
      continue;
    }
    if (uidFiles.has(uid)) {
      errors.push(
        `${relative}: uid "${uid}" is already used by ${uidFiles.get(uid)}.`,
      );
      continue;
    }
    uidFiles.set(uid, relative);
    const described = descriptionProblem(doc.frontMatter.description);
    if (described) errors.push(`${relative}: ${described}, saying what the chapter teaches.`);

    const lines = bodyLines(readFileSync(file, "utf8"));
    const partials = readPartials(lines, file);
    const headings = parseHeadings(lines).filter((h) => h.level > 1);
    const sections: Record<string, SectionRef> = {};
    const askSections: AskAiSection[] = [];
    const stack: Heading[] = [];

    headings.forEach((heading, index) => {
      const where = `${relative}:${heading.line + 1}`;
      if (heading.id === null) {
        errors.push(
          `${where}: heading "${heading.title}" has no ID. Run npm run write-heading-ids.`,
        );
        return;
      }
      if (sections[heading.id]) {
        errors.push(`${where}: heading ID "${heading.id}" is used twice.`);
        return;
      }
      const next = headings
        .slice(index + 1)
        .find((other) => other.level <= heading.level);
      const text = lines
        .slice(heading.line, next ? next.line : lines.length)
        .join("\n");
      while (stack.length && stack[stack.length - 1].level >= heading.level) {
        stack.pop();
      }
      sections[heading.id] = {
        title: heading.title,
        level: heading.level,
        parent: stack.length ? stack[stack.length - 1].id : null,
        hash: hash(withPartials(text, partials)),
      };
      // Ask AI takes each section's own text, up to the next heading of any
      // level, and puts a section back together from its subsections.
      askSections.push({
        id: heading.id,
        ...sections[heading.id],
        text: cleanLines(
          lines.slice(heading.line, headings[index + 1]?.line ?? lines.length),
          partials,
        ),
      });
      stack.push(heading);
    });

    checkFigures(lines, relative);

    const found = findQuestions(lines);
    const answers = practiceAnswers(
      lines,
      found.filter((question) => question.kind === "problem"),
    );
    for (const question of found) {
      const where = `${relative}:${question.line + 1}`;
      if (question.id === null) {
        errors.push(
          `${where}: this ${question.kind} question has no ID. Run npm run write-question-ids.`,
        );
        continue;
      }
      if (!QUESTION_ID.test(question.id)) {
        errors.push(
          `${where}: "${question.id}" is not a question ID (MCQ, PRB, or EX, the exam section, and five digits, such as MCQ-REG-00425).`,
        );
        continue;
      }
      if (questionPlaces.has(question.id)) {
        errors.push(
          `${where}: question ID "${question.id}" is already used at ${questionPlaces.get(question.id)}.`,
        );
        continue;
      }
      questionPlaces.set(question.id, where);
      // The section is the closest heading at or above the question.
      const heading = [...headings]
        .reverse()
        .find((h) => h.line <= question.line);
      questions[question.id] = {
        kind: question.kind,
        page: uid,
        section: heading?.id ?? null,
        hash: questionHash(lines.slice(question.line, question.end)),
      };
      askAi.questions[question.id] = {
        ...questions[question.id],
        ...questionText(question, lines, partials, answers),
      } as AskAiQuestion;
    }

    pages[uid] = {
      exam: examOf(doc),
      part: parts.get(doc.id) ?? null,
      title: doc.title,
      url: doc.permalink,
      updated: doc.lastUpdatedAt
        ? new Date(doc.lastUpdatedAt).toISOString().slice(0, 10)
        : null,
      hash: hash([lines.join("\n"), ...partials.values()].join("\n")),
      sections,
    };
    askAi.pages.push({
      uid,
      exam: pages[uid].exam,
      part: pages[uid].part,
      title: doc.title,
      url: doc.permalink,
      hash: pages[uid].hash,
      intro: cleanLines(
        lines.slice(0, headings[0]?.line ?? lines.length),
        partials,
      ),
      sections: askSections,
    });
  }

  for (const file of simulationFiles(siteDir)) {
    checkFigures(readFileSync(file, "utf8").split("\n"), path.relative(siteDir, file));
  }

  // The practice sets, after the book, whose chapters and sections they
  // name.
  const practiceVersion = practice?.loadedVersions[0];
  const practiceParts = practiceVersion ? partsByDoc(practiceVersion.sidebars) : new Map();
  for (const doc of practiceVersion?.docs ?? []) {
    const file = path.join(siteDir, doc.source.replace(/^@site\//, ""));
    const relative = path.relative(siteDir, file);
    const uid = doc.frontMatter.uid;
    const chapter = doc.frontMatter.chapter;
    if (typeof uid !== "string" || !UID_PATTERN.test(uid)) {
      errors.push(
        `${relative}: add a "uid" to the front matter: the chapter's uid and "-practice", such as far-inventory-practice.`,
      );
      continue;
    }
    if (uidFiles.has(uid)) {
      errors.push(`${relative}: uid "${uid}" is already used by ${uidFiles.get(uid)}.`);
      continue;
    }
    uidFiles.set(uid, relative);
    const described = descriptionProblem(doc.frontMatter.description);
    if (described) errors.push(`${relative}: ${described}, saying what the set practices.`);
    const home = typeof chapter === "string" ? pages[chapter] : undefined;
    if (typeof chapter !== "string" || !home || home.chapter) {
      errors.push(
        `${relative}: add a "chapter" to the front matter, the uid of the chapter the set practices, such as far-inventory.`,
      );
      continue;
    }

    const lines = bodyLines(readFileSync(file, "utf8"));
    const headings = parseHeadings(lines).filter((h) => h.level > 1);
    const sections: Record<string, SectionRef> = {};
    headings.forEach((heading, index) => {
      const where = `${relative}:${heading.line + 1}`;
      if (heading.id === null) {
        errors.push(
          `${where}: heading "${heading.title}" has no ID. Give it the ID of the chapter heading it repeats.`,
        );
        return;
      }
      if (sections[heading.id]) {
        errors.push(`${where}: heading ID "${heading.id}" is used twice.`);
        return;
      }
      if (heading.level !== 2) {
        errors.push(`${where}: a practice set's headings are all ## headings, one for each chapter section it tests.`);
        return;
      }
      if (!home.sections[heading.id] || isQuestionSetTitle(home.sections[heading.id].title)) {
        errors.push(
          `${where}: "${heading.id}" is not a section of ${chapter} that teaches a topic. A practice set groups its questions under the chapter's own headings, with their IDs.`,
        );
        return;
      }
      const next = headings[index + 1];
      sections[heading.id] = {
        title: heading.title,
        level: heading.level,
        parent: null,
        hash: hash(lines.slice(heading.line, next ? next.line : lines.length).join("\n")),
      };
    });

    checkFigures(lines, relative);

    for (const question of findQuestions(lines)) {
      const where = `${relative}:${question.line + 1}`;
      if (question.kind !== "multiple-choice") {
        errors.push(`${where}: a practice set holds only multiple-choice questions.`);
        continue;
      }
      if (question.id === null) {
        errors.push(`${where}: this question has no ID. Run npm run write-question-ids.`);
        continue;
      }
      if (!QUESTION_ID.test(question.id)) {
        errors.push(`${where}: "${question.id}" is not a question ID (such as MCQ-REG-00425).`);
        continue;
      }
      if (questionPlaces.has(question.id)) {
        errors.push(
          `${where}: question ID "${question.id}" is already used at ${questionPlaces.get(question.id)}.`,
        );
        continue;
      }
      questionPlaces.set(question.id, where);
      const heading = [...headings].reverse().find((h) => h.line <= question.line);
      if (!heading?.id || !sections[heading.id]) {
        errors.push(`${where}: put each question under one of the chapter's headings.`);
        continue;
      }
      const own = questionHash(lines.slice(question.line, question.end));
      questions[question.id] = {
        kind: question.kind,
        page: uid,
        section: heading.id,
        hash: own,
        tests: `${chapter}#${heading.id}`,
      };
      // Ask AI reads the question with the chapter section it tests.
      askAi.questions[question.id] = {
        page: chapter,
        section: heading.id,
        hash: own,
        ...questionText(question, lines, new Map(), new Map()),
      } as AskAiQuestion;
    }

    pages[uid] = {
      exam: examOf(doc),
      part: practiceParts.get(doc.id) ?? null,
      title: doc.title,
      url: doc.permalink,
      updated: doc.lastUpdatedAt
        ? new Date(doc.lastUpdatedAt).toISOString().slice(0, 10)
        : null,
      hash: hash(lines.join("\n")),
      sections,
      chapter,
    };
    askAi.aliases[doc.permalink] = chapter;
  }

  const retired = readRetired(siteDir, errors);
  const isLive = (ref: string) => {
    if (isQuestionRef(ref)) return Boolean(questions[ref]);
    if (isFigureRef(ref)) return figurePlaces.has(ref);
    const [uid, section, extra] = ref.split("#");
    if (extra !== undefined || !pages[uid]) return false;
    return section === undefined || Boolean(pages[uid].sections[section]);
  };
  for (const [from, to] of Object.entries(retired)) {
    if (isLive(from)) {
      errors.push(
        `${RETIRED_FILE}: "${from}" is retired but still exists in the book. Retired IDs are never reused.`,
      );
    }
    if (typeof to !== "string" || !isLive(to)) {
      errors.push(
        `${RETIRED_FILE}: "${from}" maps to "${String(to)}", which is not a page or section in the book.`,
      );
    }
  }

  const refs: Refs = {
    site: siteConfig.url,
    version: siteConfig.customFields?.bookVersion ?? null,
    pages,
    questions,
    retired,
  };
  return { refs, errors, askAi };
}

function redirects(refs: Refs): string {
  const lines = [
    "",
    "# Permanent links for the test bank, generated by plugins/book-refs.ts:",
    "# /ref/<uid> goes to the page's current URL.",
  ];
  for (const [uid, page] of Object.entries(refs.pages)) {
    lines.push(`/ref/${uid} ${page.url} 302`);
  }
  for (const [from, to] of Object.entries(refs.retired)) {
    if (from.includes("#") || isQuestionRef(from) || isFigureRef(from)) continue;
    const target = refs.pages[to.split("#")[0]];
    if (target) lines.push(`/ref/${from} ${target.url} 302`);
  }
  // A question's link goes to /question, which looks the ID up. Each kind
  // has a rule in capitals and one in lowercase, for IDs typed by hand.
  lines.push(
    "# /ref/<question ID> goes to /question, which looks the ID up in /questions/.",
  );
  for (const kind of ["MCQ", "PRB", "EX"]) {
    for (const prefix of [kind, kind.toLowerCase()]) {
      lines.push(`/ref/${prefix}-* /question?id=${prefix}-:splat 302`);
    }
  }
  return `${lines.join("\n")}\n`;
}

/** Where a question or other reference is now: its page URL and anchor. */
function urlOf(refs: Refs, ref: string): string | null {
  if (isQuestionRef(ref)) {
    const question = refs.questions[ref];
    const page = question && refs.pages[question.page];
    return page ? `${page.url}#${ref}` : null;
  }
  const [uid, section] = ref.split("#");
  const page = refs.pages[uid];
  if (!page) return null;
  return section ? `${page.url}#${section}` : page.url;
}

/** The lookup files for /question: one per kind, exam section, and
 *  thousand, named for the ID without its last three digits
 *  (`mcq-reg-00.json` holds MCQ-REG-00000 to MCQ-REG-00999), each mapping an
 *  ID (retired ones too) to its URL. src/pages/question.tsx names the file
 *  the same way. */
function questionIndex(refs: Refs): Map<string, Record<string, string>> {
  const shards = new Map<string, Record<string, string>>();
  const add = (id: string, url: string | null) => {
    if (!url) return;
    const key = id.slice(0, -3).toLowerCase();
    if (!shards.has(key)) shards.set(key, {});
    shards.get(key)![id] = url;
  };
  for (const id of Object.keys(refs.questions)) add(id, urlOf(refs, id));
  for (const [from, to] of Object.entries(refs.retired)) {
    if (isQuestionRef(from)) add(from, urlOf(refs, to));
  }
  return shards;
}

export default function bookRefs(context: LoadContext): Plugin {
  let refs: Refs | null = null;
  let askAi: AskAiContext | null = null;
  return {
    name: "book-refs",

    allContentLoaded({ allContent }) {
      const docs = allContent["docusaurus-plugin-content-docs"];
      const content = docs?.default as DocsContent | undefined;
      if (!content) return;
      const result = collectRefs(
        context,
        content,
        docs?.practice as DocsContent | undefined,
      );
      refs = result.refs;
      askAi = result.askAi;
      if (result.errors.length === 0) return;
      const message = [
        `Stable reference check found ${result.errors.length} problem(s). See "Stable references" in AGENTS.md.`,
        ...result.errors.map((error) => `- ${error}`),
      ].join("\n");
      if (process.env.NODE_ENV === "production") throw new Error(message);
      console.warn(`[book-refs] ${message}`);
    },

    postBuild({ outDir }) {
      if (!refs) return;
      writeFileSync(
        path.join(outDir, "refs.json"),
        `${JSON.stringify(refs, null, 2)}\n`,
      );
      appendFileSync(path.join(outDir, "_redirects"), redirects(refs));
      const dir = path.join(outDir, "questions");
      mkdirSync(dir, { recursive: true });
      for (const [key, shard] of questionIndex(refs)) {
        writeFileSync(path.join(dir, `${key}.json`), JSON.stringify(shard));
      }
      if (askAi) {
        writeAskAiContext(outDir, askAi);
        logSavedAnswers(
          writeSavedAnswers(context.siteDir, outDir, "multiple-choice", askAi.questions),
          "book-refs",
          "question",
        );
      }
    },
  };
}
