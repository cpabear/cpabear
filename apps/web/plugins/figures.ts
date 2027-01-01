import { readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";

import { plainText } from "./book-refs";
import { findFigures, type FigureKind } from "./figure-ids";

// /admin/figures: every drawing and diagram in the chapters, each beside its
// layout for a phone, with its ID and a link to it in its chapter
// (src/components/Dashboard/FiguresPage.tsx).
//
// This plugin writes the list of them, in the book's order, and a function that
// loads each chapter's page (loaders.js). The admin page takes the figures from
// there, already drawn, so it shows what the chapters show, and nothing is
// drawn or kept twice.

/** A figure, as the admin page lists it. */
export type Figure = {
  id: string;
  kind: FigureKind;
  /** A drawing's title. Diagrams have none. */
  title: string | null;
  /** The heading the figure sits under, if any. */
  heading: string | null;
};
/** A chapter with its figures, in order. */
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

/** A chapter's figures that have an ID. One without fails the build
 *  (book-refs.ts). */
function figuresOf(source: string): Figure[] {
  const lines = source.split("\n");
  const found = findFigures(lines);
  const figures: Figure[] = [];
  let heading: string | null = null;
  lines.forEach((text, line) => {
    const title = HEADING.exec(text)?.[1];
    if (title) heading = plainText(title);
    if (found[0]?.line !== line) return;
    const { id, kind, title: own } = found.shift()!;
    // Code in a title is between backticks (see plugins/remark-drawings.ts).
    if (id) figures.push({ id, kind, title: own?.replaceAll("`", "") ?? null, heading });
  });
  return figures;
}

export default function figures(context: LoadContext): Plugin {
  return {
    name: "cpabear-figures",
    async allContentLoaded({ allContent, actions }) {
      const docs = allContent["docusaurus-plugin-content-docs"]?.default as DocsContent | undefined;
      const version = docs?.loadedVersions[0];
      if (!version) return;
      const byId = new Map(version.docs.map((doc) => [doc.id, doc]));
      const loaders: string[] = [];
      const catalog: FigureChapter[] = [];
      for (const [sidebar, items] of Object.entries(version.sidebars)) {
        for (const id of docIds(items)) {
          const doc = byId.get(id);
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
