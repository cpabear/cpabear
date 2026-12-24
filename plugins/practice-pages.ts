import { readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { findQuestions } from "./question-ids";

// The practice pages: /practice, which leads to the six exam sections, and
// /practice/<section> (/practice/far, ...), which lists the section's chapters
// by part of the book, each leading to its practice set. A set holds questions
// kept apart from the book, in practice/, served at /practice/<section>/... by
// a docs plugin of their own, and, unless the reader turns them off, the
// multiple-choice questions in the chapter too (see "Practice Sets" in
// AGENTS.md). The navbar's Practice menu opens these pages. The counts are read
// from the chapters and sets at build time, so they never drift from them.

/** How many multiple-choice questions a chapter, or a section, has. */
export type PracticeCounts = {
  /** In practice sets, outside the book. */
  set: number;
  /** In the textbook: at the end of sections, and in review sets. */
  textbook: number;
};

export type PracticeChapter = PracticeCounts & {
  title: string;
  /** The chapter's practice set. */
  url: string;
};

export type PracticePart = { label: string; chapters: PracticeChapter[] };

export type PracticeSection = {
  id: string;
  parts: PracticePart[];
  chapters: number;
  counts: PracticeCounts;
};

/** Props of the /practice/<section> pages. */
export type PracticePageProps = { section: PracticeSection };

/** Props of the /practice page. */
export type PracticeIndexProps = { sections: Omit<PracticeSection, "parts">[] };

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

/** How many multiple-choice questions a chapter or a practice set has. */
function countQuestions(file: string): number {
  const lines = readFileSync(file, "utf8").split("\n");
  return findQuestions(lines).filter((found) => found.kind === "multiple-choice").length;
}

function docIds(items: SidebarItem[]): string[] {
  return items.flatMap((item) => {
    if (item.type === "doc" || item.type === "ref") return [item.id as string];
    if (item.type === "category") return docIds(item.items as SidebarItem[]);
    return [];
  });
}

export default function practicePages(context: LoadContext): Plugin {
  return {
    name: "practice-pages",

    async allContentLoaded({ allContent, actions }) {
      const plugins = allContent["docusaurus-plugin-content-docs"];
      const version = (plugins?.default as DocsContent | undefined)?.loadedVersions[0];
      if (!version) return;
      const docs = new Map(version.docs.map((doc) => [doc.id, doc]));

      const fileOf = (doc: Doc) => path.join(context.siteDir, doc.source.replace(/^@site\//, ""));

      // Each chapter's practice set, by the chapter's uid.
      const sets = new Map<string, { url: string; questions: number }>();
      const practice = (plugins?.practice as DocsContent | undefined)?.loadedVersions[0];
      for (const doc of practice?.docs ?? []) {
        const chapter = doc.frontMatter.chapter;
        if (typeof chapter !== "string") continue;
        sets.set(chapter, { url: doc.permalink, questions: countQuestions(fileOf(doc)) });
      }

      // A chapter is listed once it has a practice set.
      const chapter = (id: string): PracticeChapter | null => {
        const doc = docs.get(id);
        const set = doc && sets.get(String(doc.frontMatter.uid));
        if (!doc || !set) return null;
        return {
          title: doc.title,
          url: set.url,
          set: set.questions,
          textbook: countQuestions(fileOf(doc)),
        };
      };

      const sections: PracticeSection[] = SECTIONS.map((id) => {
        const sidebar = version.sidebars[`${id}Sidebar`] ?? [];
        const parts: PracticePart[] = [];
        for (const item of sidebar) {
          if (item.type !== "category") continue;
          const chapters = docIds(item.items as SidebarItem[])
            .map(chapter)
            .filter((c): c is PracticeChapter => c !== null);
          if (chapters.length > 0) parts.push({ label: item.label as string, chapters });
        }
        const all = parts.flatMap((part) => part.chapters);
        const sum = (key: keyof PracticeCounts) => all.reduce((total, c) => total + c[key], 0);
        return {
          id,
          parts,
          chapters: all.length,
          counts: { set: sum("set"), textbook: sum("textbook") },
        };
      });

      actions.addRoute({
        path: "/practice",
        component: "@site/src/components/Practice/PracticeIndex.tsx",
        exact: true,
        props: {
          sections: sections.map(({ parts: _parts, ...section }) => section),
        } satisfies PracticeIndexProps,
      });
      for (const section of sections) {
        actions.addRoute({
          path: `/practice/${section.id}`,
          component: "@site/src/components/Practice/PracticeSectionPage.tsx",
          exact: true,
          props: { section } satisfies PracticePageProps,
        });
      }
    },
  };
}
