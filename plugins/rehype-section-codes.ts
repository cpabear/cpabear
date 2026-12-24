import { splitCodes } from "../src/components/SectionCode/codes";

// Rehype plugin that sets every exam section's code (FAR, AUD, REG, BAR, ISC,
// TCP) in a page's text in the codes' own typeface: "REG's rules" becomes
// <span class="cpab-code">REG</span>'s rules. src/components/SectionCode does
// the same for the interface. Code and math are left as they are.

type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const SKIP = new Set(["code", "pre", "script", "style"]);

function skipped(node: Node): boolean {
  if (node.type !== "element") return false;
  const classes = node.properties?.className;
  return (
    SKIP.has(node.tagName ?? "") || (Array.isArray(classes) && classes.some((c) => /^katex|^math/.test(String(c))))
  );
}

function walk(node: Node): void {
  if (!node.children || skipped(node)) return;
  node.children = node.children.flatMap((child): Node[] => {
    if (child.type !== "text") {
      walk(child);
      return [child];
    }
    return (
      splitCodes(child.value ?? "")?.map((piece): Node => {
        const text: Node = { type: "text", value: piece.text };
        return piece.code
          ? { type: "element", tagName: "span", properties: { className: ["cpab-code"] }, children: [text] }
          : text;
      }) ?? [child]
    );
  });
}

export default function rehypeSectionCodes() {
  return (tree: Node): void => walk(tree);
}
