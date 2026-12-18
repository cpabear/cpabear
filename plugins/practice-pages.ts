import { readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { findQuestions, sectionOf } from "./question-ids";

// The practice pages: /practice, which lists the six exam sections, and
// /practice/<section> (/practice/far, ...), which lists each chapter's
// practice questions by part of the book, with a link to its review set and
// to its practice set: the questions kept apart from the book in practice/,
// served at /practice/<section>/... by a docs plugin of their own (see
// "Practice Sets" in AGENTS.md). The navbar's Practice menu opens them. The
// counts are read from the chapters and sets at build time, so they never
// drift from them.

export type PracticeChapter = {
  title: string;
  url: string;
  /** Multiple-choice questions that close the chapter's sections. */
  multipleChoice: number;
  /** Multiple-choice questions in the chapter's review set. */
  review: number;
  /** Open-ended practice questions. */
  problems: number;
  /** Review exercises. */
  exercises: number;
  /** The chapter's practice set, outside the book, if it has one. */
  set: { url: string; questions: number } | null;
};

export type PracticePart = { label: string; chapters: PracticeChapter[] };

export type PracticeTotals = {
  chapters: number;
  multipleChoice: number;
  review: number;
  problems: number;
  exercises: number;
  /** Questions in the chapters' practice sets. */
  sets: number;
};

export type PracticeSection = {
  id: string;
  parts: PracticePart[];
  totals: PracticeTotals;
};

/** Props of the /practice/<section> pages. */
export type PracticePageProps = { section: PracticeSection };

/** Props of the /practice page. */
export type PracticeIndexProps = { sections: PracticeSection[] };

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
const REVIEW_HEADING = /^##\s+Review Questions\b/;

function countQuestions(file: string): Omit<PracticeChapter, "title" | "url" | "set"> {
  const lines = readFileSync(file, "utf8").split("\n");
  const review = lines.findIndex((line) => REVIEW_HEADING.test(line));
  const counts = { multipleChoice: 0, review: 0, problems: 0, exercises: 0 };
  for (const found of findQuestions(lines)) {
    if (found.kind === "multiple-choice") {
      if (review >= 0 && found.line > review) counts.review++;
      else counts.multipleChoice++;
    }
    if (found.kind === "problem") counts.problems++;
    if (found.kind === "exercise") counts.exercises++;
  }
  return counts;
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

      // Each chapter's practice set, by the chapter's uid.
      const sets = new Map<string, NonNullable<PracticeChapter["set"]>>();
      const practice = (plugins?.practice as DocsContent | undefined)?.loadedVersions[0];
      for (const doc of practice?.docs ?? []) {
        const chapter = doc.frontMatter.chapter;
        if (typeof chapter !== "string") continue;
        const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
        const lines = readFileSync(file, "utf8").split("\n");
        const questions = findQuestions(lines).filter((q) => q.kind === "multiple-choice").length;
        sets.set(chapter, { url: doc.permalink, questions });
      }

      const chapter = (id: string): PracticeChapter | null => {
        const doc = docs.get(id);
        if (!doc || id.endsWith("/index")) return null;
        const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
        const relative = path.relative(path.join(context.siteDir, "docs"), file);
        if (!sectionOf(relative)) return null;
        const uid = doc.frontMatter.uid;
        const set = typeof uid === "string" ? sets.get(uid) ?? null : null;
        return { title: doc.title, url: doc.permalink, ...countQuestions(file), set };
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
        const sum = (key: keyof Omit<PracticeTotals, "chapters" | "sets">) =>
          all.reduce((total, c) => total + c[key], 0);
        return {
          id,
          parts,
          totals: {
            chapters: all.length,
            multipleChoice: sum("multipleChoice"),
            review: sum("review"),
            problems: sum("problems"),
            exercises: sum("exercises"),
            sets: all.reduce((total, c) => total + (c.set?.questions ?? 0), 0),
          },
        };
      });

      actions.addRoute({
        path: "/practice",
        component: "@site/src/components/Practice/PracticeIndex.tsx",
        exact: true,
        props: { sections } satisfies PracticeIndexProps,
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
