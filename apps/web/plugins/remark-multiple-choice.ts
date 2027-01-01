// Remark plugin for <MultipleChoice> questions (src/components/MultipleChoice).
//
// A question is written as MDX children in Dataslope's syntax:
//
//   <MultipleChoice>
//
//   Bear Co. ... What amount should Bear report?
//
//   - \$10,000
//     > Why this choice is wrong (or right).
//   - [o] \$12,000
//     > Why this choice is right.
//   - ...
//
//   The overall explanation: everything after the choices.
//
//   </MultipleChoice>
//
// At build time this plugin splits the children into the parts the component
// reads (a stem, the options with their notes, and the explanation), as divs
// marked with data-mcq, and fails the build when a question breaks the rules
// in "Practice Questions" in AGENTS.md: exactly one correct choice
// (`[o]`, or GFM's `[x]`), an explanation under every choice, an overall
// explanation, no explanation that opens with "Correct" or the like, and no
// drawing but in the overall explanation, which nobody sees before answering.
//
// Doing this at build time, rather than parsing a Markdown string in the
// browser as Dataslope does, keeps every part in the book's own pipeline
// (dollar escapes, KaTeX, tables, links, journal fences) and ships no
// Markdown parser to readers.

type Node = {
  type: string;
  children?: Node[];
  value?: string;
  checked?: boolean | null;
  ordered?: boolean | null;
  depth?: number;
  name?: string | null;
  lang?: string | null;
  attributes?: { type: string; name?: string; value?: unknown }[];
  data?: Record<string, unknown>;
};

type VFileLike = {
  fail(reason: string, place?: unknown): never;
};

const MARKER = /^\[([oOxX ])\]\s*/;
const AFFIRMATIVE =
  /^(correct|right|exactly|yes|perfect|great|well done|nice|good job)\b/i;
const SYNTAX = 'See "Practice Questions" in AGENTS.md.';

function textOf(node: Node): string {
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map(textOf).join("");
}

/** The text node a choice's marker would sit in: the start of its first
 *  paragraph. */
function leadingText(item: Node): Node | null {
  const paragraph = item.children?.[0];
  if (paragraph?.type !== "paragraph") return null;
  const first = paragraph.children?.[0];
  return first?.type === "text" ? first : null;
}

function markerOf(item: Node): string | null {
  const text = leadingText(item);
  const match = text?.value ? MARKER.exec(text.value) : null;
  return match ? match[1].toLowerCase() : null;
}

function isCorrect(item: Node): boolean {
  const marker = markerOf(item);
  return item.checked === true || marker === "o" || marker === "x";
}

/** Removes a leading `[o]` or `[ ]` marker from a choice. */
function stripMarker(item: Node): void {
  const paragraph = item.children?.[0];
  const text = leadingText(item);
  if (!paragraph || !text?.value) return;
  text.value = text.value.replace(MARKER, "");
  if (text.value === "") paragraph.children = paragraph.children?.slice(1);
  if (paragraph.children?.length === 0) item.children = item.children?.slice(1);
}

/** Whether a drawing is in a node (remark-drawings.ts draws it first). */
const hasDrawing = (node: Node): boolean =>
  node.name === "Drawing" || (node.type === "code" && node.lang === "drawing") || Boolean(node.children?.some(hasDrawing));

function part(
  kind: string,
  children: Node[],
  attributes: Record<string, string> = {},
): Node {
  return {
    type: "mdxJsxFlowElement",
    name: "div",
    attributes: Object.entries({ "data-mcq": kind, ...attributes }).map(
      ([name, value]) => ({ type: "mdxJsxAttribute", name, value }),
    ),
    children,
    data: { _mdxExplicitJsx: true },
  };
}

function transform(element: Node, file: VFileLike): void {
  if (element.attributes?.some((attribute) => attribute.name === "markdown")) {
    file.fail(
      `<MultipleChoice> takes the question as children, not a markdown prop. ${SYNTAX}`,
      element,
    );
  }

  const children = element.children ?? [];
  const listIndex = children.findIndex(
    (node) =>
      node.type === "list" &&
      !node.ordered &&
      (node.children ?? []).some(isCorrect),
  );
  if (listIndex === -1) {
    file.fail(
      `<MultipleChoice> needs a "-" list of choices with the correct one marked [o]. ${SYNTAX}`,
      element,
    );
  }

  const stem = children.slice(0, listIndex);
  const list = children[listIndex];
  const explanation = children.slice(listIndex + 1);
  const items = list.children ?? [];

  if (stem.length === 0) {
    file.fail("<MultipleChoice> needs a question before the choices.", element);
  }
  if (explanation[0]?.type === "blockquote") {
    file.fail(
      `A choice's ">" explanation must be indented two spaces under its "-" line, or the list ends there. ${SYNTAX}`,
      explanation[0],
    );
  }
  if (items.length < 2) {
    file.fail("<MultipleChoice> needs at least two choices.", list);
  }
  const correct = items.filter(isCorrect);
  if (correct.length !== 1) {
    file.fail(
      `<MultipleChoice> needs exactly one choice marked [o]; this one has ${correct.length}.`,
      list,
    );
  }
  if (explanation.length === 0) {
    file.fail(
      `<MultipleChoice> needs an overall explanation after the choices. ${SYNTAX}`,
      element,
    );
  }

  const early = [...stem, list].find(hasDrawing);
  if (early) {
    file.fail(
      "A question's drawing goes in its overall explanation, after the choices.",
      early,
    );
  }

  const options = items.map((item) => {
    const right = isCorrect(item);
    stripMarker(item);
    const content = item.children ?? [];
    const notes = content
      .filter((node) => node.type === "blockquote")
      .flatMap((node) => node.children ?? []);
    const label = content.filter((node) => node.type !== "blockquote");
    if (notes.length === 0) {
      file.fail(
        `Every choice needs an explanation: add a ">" line, indented two spaces, under "${textOf(item).slice(0, 60)}". ${SYNTAX}`,
        item,
      );
    }
    const opening = textOf({ type: "root", children: notes }).trim();
    if (AFFIRMATIVE.test(opening)) {
      file.fail(
        `Every reader sees every choice's explanation, so it must not open with "${opening.split(/\s+/)[0]}". State the reason instead. ${SYNTAX}`,
        item,
      );
    }
    return part("option", [...label, part("note", notes)], {
      "data-correct": String(right),
    });
  });

  element.children = [
    part("stem", stem),
    ...options,
    part("explanation", explanation),
  ];
}

/** Numbers the page's questions for their labels: "Practice Question 1",
 *  "Practice Question 2", ... through the chapter, and "Review Question 1",
 *  ... again from 1 in the chapter's Review Questions section. A practice
 *  set (practice/) passes its own label, "Question", for every question. */
type Count = { practice: number; review: number; inReview: boolean; label: string };

function label(element: Node, count: Count): void {
  if (element.attributes?.some((attribute) => attribute.name === "badge")) {
    return;
  }
  const text = count.inReview
    ? `Review Question ${++count.review}`
    : `${count.label} ${++count.practice}`;
  element.attributes = [
    ...(element.attributes ?? []),
    { type: "mdxJsxAttribute", name: "badge", value: text },
  ];
}

function visit(node: Node, file: VFileLike, count: Count): void {
  for (const child of node.children ?? []) {
    if (child.type === "heading" && child.depth === 2) {
      count.inReview = textOf(child).trim().startsWith("Review Questions");
    }
    if (child.type === "mdxJsxFlowElement" && child.name === "MultipleChoice") {
      transform(child, file);
      label(child, count);
    } else {
      visit(child, file, count);
    }
  }
}

export default function remarkMultipleChoice(options: { label?: string } = {}) {
  const prefix = options?.label ?? "Practice Question";
  return (tree: Node, file: VFileLike): void =>
    visit(tree, file, { practice: 0, review: 0, inReview: false, label: prefix });
}
