// Remark plugin for question IDs on open-ended practice questions and review
// exercises (see plugins/question-ids.ts). A multiple-choice question carries
// its ID as an `id` prop, which src/components/MultipleChoice puts on the
// card. The other two kinds write it as an MDX comment, which would render
// nothing; this plugin turns each into an anchor:
//
// - `1. {/* #PRB-BAR-00004 */} A component has ...`: the comment is removed
//   and the list item gets id="PRB-BAR-00004".
// - `**1.** {/* #PRB-BAR-00004 */} A component has ...` (a numbered
//   paragraph): the paragraph gets the ID.
// - `{/* #EX-REG-00001 */}` on its own line under an exercise heading:
//   replaced with an empty <span id="EX-REG-00001"> placed just before the
//   heading, so a link to the exercise shows its heading.

type Node = {
  type: string;
  value?: string;
  children?: Node[];
  name?: string | null;
  attributes?: { type: string; name: string; value: string }[];
  data?: Record<string, unknown>;
};

const COMMENT = /^\s*\/\*\s*#((?:MCQ|PRB|EX)-[A-Z]+-\d+)\s*\*\/\s*$/;

function commentId(node: Node | undefined): string | null {
  if (!node) return null;
  if (node.type !== "mdxTextExpression" && node.type !== "mdxFlowExpression") {
    return null;
  }
  const match = COMMENT.exec(node.value ?? "");
  return match ? match[1] : null;
}

function setId(node: Node, id: string): void {
  node.data = {
    ...node.data,
    hProperties: { ...((node.data?.hProperties as object) ?? {}), id },
  };
}

/** Removes an ID comment from a paragraph's opening children (after an
 *  optional bold number), and returns the ID. */
function takeFromParagraph(paragraph: Node): string | null {
  const children = paragraph.children ?? [];
  // The comment is the first child, or follows a bold "1." and a space.
  for (let i = 0; i < Math.min(children.length, 3); i++) {
    const id = commentId(children[i]);
    if (!id) continue;
    children.splice(i, 1);
    // Drop the space that followed the comment.
    const after = children[i];
    if (after?.type === "text" && after.value) {
      after.value = after.value.trimStart();
    }
    return id;
  }
  return null;
}

function visit(node: Node): void {
  const children = node.children ?? [];
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    const flowId = commentId(child);
    if (flowId && child.type === "mdxFlowExpression") {
      const anchor: Node = {
        type: "mdxJsxFlowElement",
        name: "span",
        attributes: [{ type: "mdxJsxAttribute", name: "id", value: flowId }],
        children: [],
        data: { _mdxExplicitJsx: true },
      };
      // Under a heading, the anchor goes before it.
      if (i > 0 && children[i - 1].type === "heading") {
        children.splice(i, 1);
        children.splice(i - 1, 0, anchor);
      } else {
        children[i] = anchor;
      }
      continue;
    }
    if (child.type === "listItem") {
      const paragraph = child.children?.[0];
      const id = paragraph?.type === "paragraph" ? takeFromParagraph(paragraph) : null;
      if (id) setId(child, id);
    } else if (child.type === "paragraph" && child.children?.[0]?.type === "strong") {
      const id = takeFromParagraph(child);
      if (id) setId(child, id);
    }
    visit(child);
  }
}

export default function remarkQuestionIds() {
  return (tree: Node): void => visit(tree);
}
