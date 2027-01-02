import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { loadFreshModule } from "@docusaurus/utils";
import { questionShard, type AskAiQuestion } from "@cpabear/core/ask-ai/protocol";
import type { TbsQuestion } from "@cpabear/core/simulation/types";
import type { Catalog } from "@cpabear/core/picks";
import type {
  ChapterIndex,
  PracticeCatalog,
  PracticeChapter,
  SectionIndex,
} from "@cpabear/core/practice/session";
import { ASK_AI_DIR, logSavedAnswers, writeSavedAnswers } from "./ask-ai-context";
import { hash, plainText } from "./book-refs";
import { findQuestions } from "./question-ids";

// The pages to practice on:
//
//   /practice            the six exam sections
//   /practice/<section>  what to practice: any chapters of the section, whole
//                        parts, or all of it, and how
//   /practice/session    the questions picked, as a test or a page
//
// The questions come from three places: the practice sets in practice/ (one
// for each chapter, served at /practice/<section>/... by a docs plugin of
// their own), the chapters in docs/, and the task-based simulations in
// simulations/, each of which names the chapter that teaches its topic. See
// "Practice Sets" in AGENTS.md. Everything here is read from them at build
// time, so it never drifts from them.
//
// A session may hold a whole section, over a thousand questions, so its
// questions reach the browser piece by piece, as generated data that
// src/components/Practice/data.ts imports when it needs it:
//
//   catalog.json              every chapter, with how many questions it has
//   index/<section>.json      the ID and the first words of each question
//   simulations/<uid>.json    a chapter's simulations
//   loaders.js                functions that load a chapter's page and its set's
//
// The build also gets a copy of the catalog, for the Worker, which checks a
// session's address against it before it goes into a reader's history, and one
// of each simulation, beside the book's questions, for Ask AI, with its saved
// answers about them.

/** Where the build puts the Worker's copy of the catalog. */
export const PRACTICE_CATALOG_FILE = "practice.json";

type Doc = {
  id: string;
  title: string;
  source: string;
  permalink: string;
  frontMatter: Record<string, unknown>;
};
type SidebarItem =
  | { type: "doc" | "ref"; id: string; label?: string }
  | { type: "category"; label: string; items: SidebarItem[] }
  | { type: string; [key: string]: unknown };
type LoadedVersion = { docs: Doc[]; sidebars: Record<string, SidebarItem[]> };
type DocsContent = { loadedVersions: LoadedVersion[] };

const SECTIONS = ["far", "aud", "reg", "bar", "isc", "tcp"];
const SIMULATIONS_DIR = "simulations";
const HEADING = /^#{2,6}\s.*\{\/\*\s*#([a-z0-9-]+)\s*\*\/\}\s*$/;
const SUMMARY_LENGTH = 180;

function docIds(items: SidebarItem[]): string[] {
  return items.flatMap((item) => {
    if (item.type === "doc" || item.type === "ref") return [item.id as string];
    if (item.type === "category") return docIds(item.items as SidebarItem[]);
    return [];
  });
}

/** A question's first words, on one line and without markup. */
function summaryOf(markdown: string): string {
  const text = plainText(markdown)
    .replace(/(\*|__)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= SUMMARY_LENGTH) return text;
  return `${text.slice(0, SUMMARY_LENGTH).replace(/\s+\S*$/, "")}...`;
}

/** What a simulation says, which decides whether its saved answers still fit it.
 *  Something a component draws in an explanation, such as a syntax breakdown,
 *  shows again what the words beside it say, so it does not count, and neither
 *  does the address of the chapter that teaches it, which may move. */
export function wordsOf(task: TbsQuestion): string {
  return JSON.stringify(task, function (this: { kind?: string }, key, value: unknown) {
    if (key === "reference") return undefined;
    if (key !== "why" || !Array.isArray(value)) return value;
    const words = value.filter((block) => typeof block === "string");
    // A journal entry's explanation is a list, however long it is.
    return this.kind !== "journal" && words.length === 1 ? (words[0] as string) : words;
  });
}

type SourceQuestion = { id: string; summary: string };

/** The multiple-choice questions of a chapter or a set, under each heading's
 *  ID, in order. */
function readQuestions(file: string): Map<string, SourceQuestion[]> {
  const lines = readFileSync(file, "utf8").split("\n");
  const found = findQuestions(lines).filter((q) => q.kind === "multiple-choice" && q.id);
  const groups = new Map<string, SourceQuestion[]>();
  let group: SourceQuestion[] = [];
  let next = 0;
  lines.forEach((line, index) => {
    const question = found[next];
    if (question?.line === index) {
      const stem = lines.slice(index + 1, question.end).join("\n").trim().split(/\n\s*\n/)[0];
      group.push({ id: question.id as string, summary: summaryOf(stem) });
      next += 1;
      return;
    }
    const id = HEADING.exec(line)?.[1];
    if (id) groups.set(id, (group = groups.get(id) ?? []));
  });
  return groups;
}

/** Every simulation, in the order of its files. They are loaded afresh each
 *  time, so the dev server picks up an edit. */
async function loadSimulations(siteDir: string): Promise<TbsQuestion[]> {
  const files = SECTIONS.flatMap((section) => {
    const dir = path.join(siteDir, SIMULATIONS_DIR, section);
    return readdirSync(dir)
      .filter((name) => name.endsWith(".ts"))
      .sort()
      .map((name) => path.join(dir, name));
  });
  const modules = await Promise.all(
    files.map(async (file) => (await loadFreshModule(file)) as { simulations?: TbsQuestion[] }),
  );
  return modules.flatMap(({ simulations }, i) => {
    if (!Array.isArray(simulations)) throw new Error(`${files[i]} exports no simulations.`);
    return simulations;
  });
}

const firstText = (question: TbsQuestion): string => {
  const block = question.body.find((b) => b.kind === "p");
  return block?.kind === "p" ? block.text : (question.title ?? "");
};

export default function practicePages(context: LoadContext): Plugin {
  const { siteDir } = context;
  let catalog: PracticeCatalog = [];
  /** Every simulation, by ID, as Ask AI's API reads it. */
  const tasks = new Map<string, AskAiQuestion>();
  return {
    name: "practice-pages",

    getPathsToWatch: () => [`${path.join(siteDir, SIMULATIONS_DIR)}/**/*.ts`],

    async allContentLoaded({ allContent, actions }) {
      const plugins = allContent["docusaurus-plugin-content-docs"];
      const version = (plugins?.default as DocsContent | undefined)?.loadedVersions[0];
      if (!version) return;
      const docs = new Map(version.docs.map((doc) => [doc.id, doc]));

      // Each chapter's practice set, by the chapter's uid.
      const sets = new Map<string, Doc>();
      const practice = (plugins?.practice as DocsContent | undefined)?.loadedVersions[0];
      for (const doc of practice?.docs ?? []) {
        const chapter = doc.frontMatter.chapter;
        if (typeof chapter === "string") sets.set(chapter, doc);
      }

      // Each chapter's simulations, by the chapter's path.
      const simulations = new Map<string, TbsQuestion[]>();
      for (const question of await loadSimulations(siteDir)) {
        const url = question.reference ?? "";
        simulations.set(url, [...(simulations.get(url) ?? []), question]);
      }

      const indexes: Record<string, SectionIndex> = {};
      const loaders: string[] = [];
      const work: Promise<unknown>[] = [];
      const fileOf = (doc: Doc) => path.join(siteDir, doc.source.replace(/^@site\//, ""));

      // A chapter is listed once it has a practice set.
      const chapterOf = (section: string, id: string): PracticeChapter | null => {
        const doc = docs.get(id);
        const uid = String(doc?.frontMatter.uid);
        const set = doc && sets.get(uid);
        if (!doc || !set) return null;

        // Heading by heading, the set's questions and then the chapter's, as
        // the set's own page has them (src/components/Practice/textbook.tsx).
        const own = readQuestions(fileOf(set));
        const mcq: ChapterIndex["mcq"] = [];
        for (const [heading, textbook] of readQuestions(fileOf(doc))) {
          for (const { id: q, summary } of own.get(heading) ?? []) mcq.push([q, summary, 0]);
          for (const { id: q, summary } of textbook) mcq.push([q, summary, 1]);
        }
        // A file named after its folder is served at the folder's own address,
        // which Docusaurus ends with a slash.
        const url = doc.permalink.replace(/\/$/, "");
        const ownTasks = simulations.get(url) ?? [];
        simulations.delete(url);
        for (const task of ownTasks) {
          tasks.set(task.id, {
            kind: "simulation",
            task,
            page: uid,
            section: null,
            hash: hash(wordsOf(task)),
          });
        }
        const tbs: ChapterIndex["tbs"] = ownTasks.map((task) => [task.id, summaryOf(firstText(task))]);
        (indexes[section] ??= {})[uid] = { mcq, tbs };
        work.push(actions.createData(`simulations/${uid}.json`, JSON.stringify(ownTasks)));
        loaders.push(
          `  ${JSON.stringify(uid)}: {\n` +
            `    set: () => import(${JSON.stringify(set.source)}),\n` +
            `    chapter: () => import(${JSON.stringify(doc.source)}),\n` +
            `    simulations: () => import(${JSON.stringify(`./simulations/${uid}.json`)}),\n` +
            "  },",
        );
        const textbook = mcq.filter(([, , fromTextbook]) => fromTextbook).length;
        return {
          uid,
          title: doc.title,
          url,
          set: mcq.length - textbook,
          textbook,
          tbs: tbs.length,
        };
      };

      const sections = SECTIONS.map((id) => ({
        id,
        parts: (version.sidebars[`${id}Sidebar`] ?? []).flatMap((item): Catalog<PracticeChapter>[number]["parts"] => {
          if (item.type !== "category") return [];
          const chapters = docIds(item.items as SidebarItem[])
            .map((docId) => chapterOf(id, docId))
            .filter((c): c is PracticeChapter => c !== null);
          return chapters.length > 0 ? [{ label: item.label as string, chapters }] : [];
        }),
      }));
      // The highest number of each kind and section, which a session's address
      // keeps. A question may sit in another section's chapter.
      const ids = Object.values(indexes).flatMap((index) =>
        Object.values(index).flatMap(({ mcq, tbs }) => [...mcq, ...tbs].map(([id]) => id)),
      );
      const newest = (kind: string, section: string) => {
        const prefix = `${kind}-${section.toUpperCase()}-`;
        return ids.reduce(
          (most, id) => (id.startsWith(prefix) ? Math.max(most, Number(id.slice(prefix.length))) : most),
          0,
        );
      };
      catalog = sections.map((section) => ({
        ...section,
        newest: { mcq: newest("MCQ", section.id), tbs: newest("TBS", section.id) },
      }));

      const lost = [...simulations].map(
        ([url, tasks]) => `${tasks.map((task) => task.id).join(", ")} (${url})`,
      );
      if (lost.length > 0) {
        const message = `These simulations' reference is not the path of a chapter with a practice set: ${lost.join("; ")}`;
        if (process.env.NODE_ENV === "production") throw new Error(message);
        console.warn(message);
      }

      for (const [section, index] of Object.entries(indexes)) {
        work.push(actions.createData(`index/${section}.json`, JSON.stringify(index)));
      }
      work.push(actions.createData("loaders.js", `export default {\n${loaders.join("\n")}\n};\n`));
      const data = await actions.createData("catalog.json", JSON.stringify(catalog));
      await Promise.all(work);

      const page = (route: string, component: string, props?: Record<string, unknown>) =>
        actions.addRoute({
          path: route,
          component: `@site/src/components/Practice/${component}.tsx`,
          exact: true,
          modules: { catalog: data },
          ...(props ? { props } : {}),
        });
      page("/practice", "PracticeIndex");
      page("/practice/session", "SessionPage");
      for (const id of SECTIONS) page(`/practice/${id}`, "PracticeSectionPage", { sectionId: id });
    },

    async postBuild({ outDir }) {
      const dir = path.join(outDir, ASK_AI_DIR);
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, PRACTICE_CATALOG_FILE), JSON.stringify(catalog));
      // One file for each, named and shaped like those of the book's questions
      // (ask-ai-context.ts), which hold a hundred.
      const questions = path.join(dir, "questions");
      mkdirSync(questions, { recursive: true });
      for (const [id, question] of tasks) {
        const file = path.join(questions, `${questionShard(id)}.json`);
        writeFileSync(file, JSON.stringify({ [id]: question }));
      }
      logSavedAnswers(
        writeSavedAnswers(context.siteDir, outDir, "simulation", Object.fromEntries(tasks)),
        "practice-pages",
        "simulation",
      );
    },
  };
}
