import { readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";

import { plainText } from "./book-refs";
import { findFigures, type FigureKind } from "./figure-ids";
import { findQuestions } from "./question-ids";
import { figuresByChapter, simulationsUrl } from "./simulation-drawings";

// /admin/figures: every drawing and diagram in the chapters and in the
// explanations of their questions, the practice sets', and the simulations',
// each beside its layout for a phone, with its ID and a link to it on its page
// (src/components/Dashboard/FiguresPage.tsx).
//
// This plugin writes the list of them, in the book's order, and a function that
// loads each chapter's or set's page, or a chapter's simulations (loaders.js).
// The admin page takes the figures from there, already drawn, so it shows what
// the pages show, and nothing is drawn or kept twice.

/** A figure, as the admin page lists it. */
export type Figure = {
  id: string;
  kind: FigureKind;
  /** A drawing's title. Diagrams have none. */
  title: string | null;
  /** The heading the figure sits under, if any. */
  heading: string | null;
  /** The question or the simulation whose explanation it is in, if any. */
  question: string | null;
};
/** A chapter, its practice set, or its simulations, with their figures, in
 *  order. */
export type FigureChapter = {
  uid: string;
  title: string;
  url: string;
  /** The exam section whose sidebar has it. */
  section: string;
  figures: Figure[];
};

type Doc = {
  id: string;
  title: string;
  source: string;
  permalink: string;
  frontMatter: Record<string, unknown>;
};
type SidebarItem = { type: string; id?: string; items?: SidebarItem[] };
type DocsContent = {
  loadedVersions: { docs: Doc[]; sidebars: Record<string, SidebarItem[]> }[];
};

const HEADING = /^#{2,6}\s+(.*?)\s*\{\/\*\s*#[a-z0-9-]+\s*\*\/\}\s*$/;

const docIds = (items: SidebarItem[]): string[] =>
  items.flatMap((item) => (item.items ? docIds(item.items) : item.id ? [item.id] : []));

/** A page's figures that have an ID. One without fails the build
 *  (book-refs.ts). */
function figuresOf(source: string): Figure[] {
  const lines = source.split("\n");
  const found = findFigures(lines);
  const questions = findQuestions(lines).filter(({ kind }) => kind === "multiple-choice");
  const figures: Figure[] = [];
  let heading: string | null = null;
  lines.forEach((text, line) => {
    const title = HEADING.exec(text)?.[1];
    if (title) heading = plainText(title);
    if (found[0]?.line !== line) return;
    const { id, kind, title: own } = found.shift()!;
    // Code in a title is between backticks (see plugins/remark-drawings.ts).
    const question = questions.find((one) => one.line < line && line < one.end)?.id ?? null;
    if (id) figures.push({ id, kind, title: own?.replaceAll("`", "") ?? null, heading, question });
  });
  return figures;
}

export default function figures(context: LoadContext): Plugin {
  return {
    name: "cpabear-figures",
    async allContentLoaded({ allContent, actions }) {
      const plugins = allContent["docusaurus-plugin-content-docs"];
      // The chapters, then the practice sets, which have the chapters' paths.
      const [book, sets] = ["default", "practice"].map(
        (id) => (plugins?.[id] as DocsContent | undefined)?.loadedVersions[0],
      );
      if (!book) return;
      const docs = [book, sets].map((version) => new Map(version?.docs.map((doc) => [doc.id, doc])));
      const simulated = figuresByChapter(context.siteDir);
      const loaders: string[] = [];
      const catalog: FigureChapter[] = [];
      for (const [sidebar, items] of Object.entries(book.sidebars)) {
        const section = sidebar.replace(/Sidebar$/, "");
        const add = (chapter: Omit<FigureChapter, "section">, from: string) => {
          if (chapter.figures.length === 0) return;
          catalog.push({ ...chapter, section });
          loaders.push(`  ${JSON.stringify(chapter.uid)}: () => import(${JSON.stringify(from)}),`);
        };
        // Each chapter, then its practice set, then its simulations
        for (const id of docIds(items)) {
          for (const doc of docs.map((byId) => byId.get(id))) {
            if (!doc) continue;
            const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
            const figures = figuresOf(readFileSync(file, "utf8"));
            const url = doc.permalink.replace(/\/$/, "");
            add({ uid: String(doc.frontMatter.uid), title: doc.title, url, figures }, doc.source);
          }
          const chapter = docs[0].get(id);
          const own = simulated.get(chapter?.permalink.replace(/\/$/, "") ?? "");
          if (!chapter || !own) continue;
          const uid = String(chapter.frontMatter.uid);
          add(
            {
              uid: `${uid}-simulations`,
              title: `${chapter.title} Simulations`,
              url: simulationsUrl(uid),
              figures: own.flatMap(({ id: figure, kind, title, task }) =>
                figure
                  ? [{ id: figure, kind, title: title?.replaceAll("`", "") ?? null, heading: null, question: task }]
                  : [],
              ),
            },
            `@generated/practice-pages/default/simulations/${uid}.json`,
          );
        }
      }
      await actions.createData("loaders.js", `export default {\n${loaders.join("\n")}\n};\n`);
      actions.addRoute({
        path: "/admin/figures",
        component: "@site/src/components/Dashboard/FiguresPage.tsx",
        exact: true,
        modules: { catalog: await actions.createData("catalog.json", JSON.stringify(catalog)) },
      });
    },
  };
}
