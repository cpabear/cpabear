// Remark plugin for the open-ended practice questions in a chapter's
// "## Practice Questions" section. Authors write the questions as a numbered
// list and every answer, in the same order, as a numbered list in one
// :::tip[Answers] block after them (see "Question IDs" and "Practice
// Questions" in AGENTS.md). This plugin moves each answer under its question,
// so a reader can check one question at a time without seeing the others:
//
//   1. {/* #PRB-BAR-00004 */} A component ...    <PracticeQuestion
//   2. {/* #PRB-BAR-00005 */} Panda's ...     =>   id="PRB-BAR-00004" number="1">
//   :::tip[Answers]                                 A component has ...
//   1. At purchase: ...                             <div data-practice="answer">
//   2. The efficiency variance ...                    At purchase: ...
//   :::                                           </PracticeQuestion> ...
//
// src/components/PracticeQuestion renders each one with its label, its ID,
// and a "Show answer" toggle. It runs after remark-question-ids.ts, which has
// already taken each question's ID out of its comment. A question written as
// a numbered paragraph (`**1.** {/* #PRB-... */} ...`) takes the blocks under
// it, such as a list of choices, up to the next question. The build fails
// when the questions and answers do not pair up.

type Node = {
  type: string;
  value?: string;
  depth?: number;
  ordered?: boolean | null;
  start?: number | null;
  name?: string | null;
  children?: Node[];
  attributes?: { type: string; name: string; value: string }[];
  data?: Record<string, unknown>;
};

type VFile = { path?: string };

function textOf(node: Node): string {
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map(textOf).join("");
}

function idOf(node: Node): string | undefined {
  const props = node.data?.hProperties as { id?: unknown } | undefined;
  // A question ID (see plugins/question-ids.ts), not a heading's.
  return typeof props?.id === "string" && /^(MCQ|PRB|EX)-/.test(props.id)
    ? props.id
    : undefined;
}

function isPracticeHeading(node: Node): boolean {
  return (
    node.type === "heading" &&
    node.depth === 2 &&
    textOf(node).trim().startsWith("Practice Questions")
  );
}

function isLabel(node: Node): boolean {
  return node.type === "paragraph" && Boolean(node.data?.directiveLabel);
}

/** The :::tip[Answers] block, before or after Docusaurus's admonitions
 *  plugin has read its title. */
function isAnswersBlock(node: Node): boolean {
  if (node.type !== "containerDirective" || node.name !== "tip") return false;
  const title = (node.data?.hProperties as { title?: unknown } | undefined)
    ?.title;
  if (typeof title === "string") return title === "Answers";
  const label = node.children?.find(isLabel);
  return label !== undefined && textOf(label).trim() === "Answers";
}

function element(
  name: string,
  attributes: Record<string, string>,
  children: Node[],
): Node {
  return {
    type: "mdxJsxFlowElement",
    name,
    attributes: Object.entries(attributes).map(([key, value]) => ({
      type: "mdxJsxAttribute",
      name: key,
      value,
    })),
    children,
    data: { _mdxExplicitJsx: true },
  };
}

/** Drops the bold "1." that opens a numbered-paragraph question, and returns
 *  the number. */
function takeNumber(paragraph: Node): number | null {
  const children = paragraph.children ?? [];
  const first = children[0];
  const match =
    first?.type === "strong" ? /^(\d+)\.$/.exec(textOf(first).trim()) : null;
  if (!match) return null;
  children.shift();
  const after = children[0];
  if (after?.type === "text" && after.value) {
    after.value = after.value.trimStart();
  }
  return Number(match[1]);
}

function fail(file: VFile, message: string): never {
  throw new Error(`${file.path ?? "chapter"}: ${message}`);
}

export default function remarkPracticeAnswers() {
  return (tree: Node, file: VFile): void => {
    const children = tree.children ?? [];
    for (let start = 0; start < children.length; start++) {
      if (!isPracticeHeading(children[start])) continue;
      let end = start + 1;
      while (
        end < children.length &&
        !(children[end].type === "heading" && (children[end].depth ?? 0) <= 2)
      ) {
        end++;
      }
      const section = children.slice(start + 1, end);
      const blocks = section.filter(isAnswersBlock);
      if (blocks.length === 0) continue;
      if (blocks.length > 1) fail(file, "more than one :::tip[Answers] block");

      const content = (blocks[0].children ?? []).filter((n) => !isLabel(n));
      if (!content.every((n) => n.type === "list" && n.ordered)) {
        fail(file, "the :::tip[Answers] block must hold only a numbered list");
      }
      const answers = content.flatMap((list) =>
        (list.children ?? []).map((item) => item.children ?? []),
      );

      const out: Node[] = [];
      const questions: Node[] = [];
      let current: Node | null = null;
      for (const node of section) {
        if (node === blocks[0]) {
          current = null;
          continue;
        }
        const items = node.children ?? [];
        if (node.type === "list" && node.ordered && items.some(idOf)) {
          items.forEach((item, index) => {
            const id = idOf(item);
            if (!id) fail(file, "a practice question has no ID");
            const question = element(
              "PracticeQuestion",
              { id, number: String((node.start ?? 1) + index) },
              [...(item.children ?? [])],
            );
            out.push(question);
            questions.push(question);
          });
          current = null;
          continue;
        }
        const id = node.type === "paragraph" ? idOf(node) : undefined;
        if (id) {
          const number = takeNumber(node) ?? questions.length + 1;
          node.data = { ...node.data, hProperties: {} };
          current = element(
            "PracticeQuestion",
            { id, number: String(number) },
            [node],
          );
          out.push(current);
          questions.push(current);
          continue;
        }
        if (current && node.type !== "thematicBreak") {
          current.children?.push(node);
          continue;
        }
        current = null;
        out.push(node);
      }

      if (questions.length !== answers.length) {
        fail(
          file,
          `${questions.length} practice questions but ${answers.length} answers`,
        );
      }
      questions.forEach((question, index) => {
        question.children?.push(
          element("div", { "data-practice": "answer" }, answers[index]),
        );
      });
      children.splice(start + 1, end - start - 1, ...out);
      start += out.length;
    }
  };
}
