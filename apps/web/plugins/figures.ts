import { readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";

import { plainText } from "./book-refs";
import { findFigures, type FigureKind } from "./figure-ids";
import { findQuestions } from "./question-ids";

// /admin/figures: every drawing and diagram in the chapters and in the
// explanations of their questions and the practice sets', each beside its layout
// for a phone, with its ID and a link to it on its page
// (src/components/Dashboard/FiguresPage.tsx).
//
// This plugin writes the list of them, in the book's order, and a function that
// loads each chapter's or set's page (loaders.js). The admin page takes the
// figures from there, already drawn, so it shows what the pages show, and
// nothing is drawn or kept twice.

/** A figure, as the admin page lists it. */
export type Figure = {
  id: string;
  kind: FigureKind;
  /** A drawing's title. Diagrams have none. */
  title: string | null;
  /** The heading the figure sits under, if any. */
  heading: string | null;
  /** The question whose explanation it is in, if any. */
  question: string | null;
};
/** A chapter or a practice set with its figures, in order. */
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
      const loaders: string[] = [];
      const catalog: FigureChapter[] = [];
      for (const [sidebar, items] of Object.entries(book.sidebars)) {
        // Each chapter, then its practice set
        for (const doc of docIds(items).flatMap((id) => docs.map((byId) => byId.get(id)))) {
          if (!doc) continue;
          const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
          const own = figuresOf(readFileSync(file, "utf8"));
          if (own.length === 0) continue;
          const uid = String(doc.frontMatter.uid);
          catalog.push({
            uid,
            title: doc.title,
            url: doc.permalink.replace(/\/$/, ""),
            section: sidebar.replace(/Sidebar$/, ""),
            figures: own,
          });
          loaders.push(`  ${JSON.stringify(uid)}: () => import(${JSON.stringify(doc.source)}),`);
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
