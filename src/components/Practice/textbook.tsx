import React, {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import useIsomorphicLayoutEffect from "@docusaurus/useIsomorphicLayoutEffect";
import MultipleChoice, { type MultipleChoiceProps } from "@site/src/components/MultipleChoice";

// Brings a chapter's own multiple-choice questions into its practice set. The
// chapter is not copied: its compiled page, the one the textbook serves, is
// loaded beside the set, read for its headings and questions, and never shown.
// Both group their questions under the chapter's headings, so the two are
// merged heading by heading.

export type Question = ReactElement<MultipleChoiceProps>;

/** A chapter's or a set's MDX page: a function that returns its elements. */
export type PageContent = (props: Record<string, never>) => ReactNode;

export interface ChapterSection {
  id: string;
  title: string;
  questions: Question[];
}

/** A chapter's closing set, which tests the whole chapter. */
const REVIEW_ID = "review-questions";
/** Heading IDs are lowercase words; questions' own anchors are in capitals. */
const HEADING_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A node's text, without its markup. */
export function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

export function isQuestion(node: ReactNode): node is Question {
  return isValidElement(node) && node.type === MultipleChoice;
}

export function headingOf(node: ReactNode): { id: string; title: string } | null {
  if (!isValidElement<{ id?: string; children?: ReactNode }>(node) || isQuestion(node)) return null;
  const { id, children } = node.props;
  if (typeof id !== "string" || !HEADING_ID.test(id)) return null;
  const title = textOf(children).replace(/\s+/g, " ").trim();
  return title ? { id, title } : null;
}

/** A page's top level, out of the fragments, or the <PracticeSet>, that hold
 *  it. */
function topLevel(node: ReactNode): ReactNode[] {
  return Children.toArray(node).flatMap((child) =>
    isValidElement<{ children?: ReactNode; loadChapter?: unknown }>(child) &&
    (child.type === Fragment || child.props.loadChapter)
      ? topLevel(child.props.children)
      : [child],
  );
}

/** Every heading of a chapter or a set, in order, with the questions right under it. */
function readChapter(page: ReactNode): ChapterSection[] {
  const sections: ChapterSection[] = [];
  for (const node of topLevel(page)) {
    const heading = headingOf(node);
    if (heading) sections.push({ ...heading, questions: [] });
    else if (isQuestion(node)) sections.at(-1)?.questions.push(node);
  }
  return sections;
}

/**
 * Reads pages of the book, chapters or practice sets, without rendering them. A
 * page is a function that takes its components from the MDX context through a
 * hook, so it is called here, in a component's own render; mount this once for
 * the same pages.
 */
export function PageReader({
  pages,
  onRead,
}: {
  pages: PageContent[];
  onRead: (pages: ChapterSection[][]) => void;
}): null {
  const read = pages.map((page) => page({}));
  useIsomorphicLayoutEffect(() => onRead(read.map(readChapter)), []);
  return null;
}

/** The questions of a chapter's section, each with the section it tests. */
export function sectionQuestions(
  { id, title, questions }: ChapterSection,
  chapterName: string,
): Question[] {
  // A question from the review set tests the chapter as a whole.
  const review = id === REVIEW_ID;
  return questions.map((question) =>
    cloneElement(question, {
      key: question.props.id,
      testsId: review ? undefined : id,
      testsTitle: review ? chapterName : title,
    }),
  );
}

interface ChapterInfo {
  name: string;
  url: string;
}

/**
 * A practice set's content with its chapter's questions put in: under each
 * heading, the set's questions and then the chapter's, with a heading of its
 * own for each section only the chapter has questions for, all in the
 * chapter's order. The questions are numbered again from the top. Without a
 * chapter, it is the set as written.
 */
export function mergeTextbook(
  set: ReactNode,
  chapter: ChapterSection[] | null,
  { name, url }: ChapterInfo,
): ReactNode[] {
  const nodes = topLevel(set);
  if (!chapter?.some((section) => section.questions.length > 0)) return nodes;

  // The set's own groups: what comes before its first heading, then each heading's.
  const opening: ReactNode[] = [];
  const groups = new Map<string, ReactNode[]>();
  let group = opening;
  for (const node of nodes) {
    const heading = headingOf(node);
    if (heading) groups.set(heading.id, (group = []));
    group.push(node);
  }

  const merged = [...opening];
  for (const section of chapter) {
    const { id, title, questions } = section;
    const own = groups.get(id);
    groups.delete(id);
    if (own) merged.push(...own);
    if (questions.length === 0) continue;
    const review = id === REVIEW_ID;
    if (!own) {
      merged.push(
        <Heading key={`textbook-${id}`} as="h2" id={id}>
          {title}
        </Heading>,
        <p key={`textbook-${id}-link`}>
          {review ? "These questions review the whole chapter, " : "These questions test "}
          <Link to={review ? url : `${url}#${id}`}>{review ? name : title}</Link>.
        </p>,
      );
    }
    merged.push(...sectionQuestions(section, name));
  }
  // The build holds a set's headings to its chapter's, so nothing should be left.
  for (const rest of groups.values()) merged.push(...rest);

  let count = 0;
  return merged.map((node) =>
    isQuestion(node) ? cloneElement(node, { badge: `Question ${++count}` }) : node,
  );
}
