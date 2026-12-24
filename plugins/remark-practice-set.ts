import { existsSync } from "node:fs";
import path from "node:path";

// Remark plugin for the practice sets (practice/; see "Practice Sets" in
// AGENTS.md). It wraps a set's content in <PracticeSet>
// (src/components/Practice/PracticeSet.tsx), which shows the set as a test on
// a screen like the exam's or as the page itself, and tells each question
// which section of the chapter it tests: the heading above it, whose ID is the
// chapter's own. It also gives <PracticeSet> a function that loads the chapter,
// the page the textbook serves, for the chapter's own questions
// (src/components/Practice/textbook.tsx). It runs after remark-multiple-choice, which splits the
// questions into their parts.

type Node = {
  type: string;
  value?: string;
  name?: string | null;
  attributes?: { type: string; name: string; value: unknown }[];
  children?: Node[];
  data?: Record<string, unknown>;
};

function textOf(node: Node): string {
  if (node.value !== undefined && node.type !== "mdxTextExpression") return node.value;
  return (node.children ?? []).map(textOf).join("");
}

function headingId(heading: Node): string | undefined {
  return (heading.data?.hProperties as { id?: string } | undefined)?.id;
}

const attribute = (name: string, value: unknown) => ({ type: "mdxJsxAttribute", name, value });

const SITE = path.join(__dirname, "..");

/** The chapter a set practices: the file at the same path under docs/. */
function chapterFile(setFile: string): string | null {
  const relative = path.relative(path.join(SITE, "practice"), setFile).replace(/\.mdx?$/, "");
  const file = [".md", ".mdx"]
    .map((extension) => `docs/${relative.split(path.sep).join("/")}${extension}`)
    .find((name) => existsSync(path.join(SITE, name)));
  return file ? `@site/${file}` : null;
}

/** `() => import("<module>")`, as the value of a JSX attribute. */
function importer(module: string) {
  const expression = {
    type: "ArrowFunctionExpression",
    params: [],
    expression: true,
    body: { type: "ImportExpression", source: { type: "Literal", value: module, raw: JSON.stringify(module) } },
  };
  return {
    type: "mdxJsxAttributeValueExpression",
    value: `() => import(${JSON.stringify(module)})`,
    data: {
      estree: {
        type: "Program",
        sourceType: "module",
        body: [{ type: "ExpressionStatement", expression }],
      },
    },
  };
}

type VFileLike = { path: string; fail(reason: string): never };

export default function remarkPracticeSet() {
  return (tree: Node, file: VFileLike): void => {
    const chapter = chapterFile(file.path);
    if (!chapter) file.fail("A practice set has the same path under practice/ as its chapter under docs/.");
    const children = tree.children ?? [];
    let section: Node | null = null;
    for (const child of children) {
      if (child.type === "heading") section = child;
      if (child.type !== "mdxJsxFlowElement" || child.name !== "MultipleChoice") continue;
      const id = section && headingId(section);
      if (!section || !id) continue;
      child.attributes = [
        ...(child.attributes ?? []),
        attribute("testsId", id),
        attribute("testsTitle", textOf(section).trim()),
      ];
    }
    // Imports, exports, and front matter stay at the top level.
    const outside = (node: Node) => node.type === "mdxjsEsm" || node.type === "yaml";
    tree.children = [
      ...children.filter(outside),
      {
        type: "mdxJsxFlowElement",
        name: "PracticeSet",
        attributes: [attribute("loadChapter", importer(chapter))],
        children: children.filter((node) => !outside(node)),
        data: { _mdxExplicitJsx: true },
      },
    ];
  };
}
