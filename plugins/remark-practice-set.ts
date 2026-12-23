// Remark plugin for the practice sets (practice/; see "Practice Sets" in
// AGENTS.md). It wraps a set's content in <PracticeSet>
// (src/components/Practice/PracticeSet.tsx), which shows the set as a test on
// a screen like the exam's or as the page itself, and tells each question
// which section of the chapter it tests: the heading above it, whose ID is the
// chapter's own. It runs after remark-multiple-choice, which splits the
// questions into their parts.

type Node = {
  type: string;
  value?: string;
  name?: string | null;
  attributes?: { type: string; name: string; value: string }[];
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

const attribute = (name: string, value: string) => ({ type: "mdxJsxAttribute", name, value });

export default function remarkPracticeSet() {
  return (tree: Node): void => {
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
        attributes: [],
        children: children.filter((node) => !outside(node)),
        data: { _mdxExplicitJsx: true },
      },
    ];
  };
}
