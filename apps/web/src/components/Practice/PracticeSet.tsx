import React, {
  Suspense,
  cloneElement,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import type { TOCItem } from "@docusaurus/mdx-loader";
import { chapterUrl as chapterOf, examSection } from "@cpabear/core/sections";
import { layoutTables } from "@site/src/clientModules/tableLayout";
import { useExamScreen, useSwitchView } from "./examScreen";
import { questionAt, readExam } from "./questions";
import { usePracticeRecord } from "./record";
import { useTextbookQuestions } from "./settings";
import {
  PageReader,
  headingOf,
  isQuestion,
  mergeTextbook,
  type ChapterSection,
  type PageContent,
} from "./textbook";
import { showContents } from "./contents";
import { StudyViewSwitch } from "./ViewSwitch";

/** The exam's screen loads with the first set the reader opens in it. */
const ExamShell = lazy(() => import("@site/src/components/Exam/ExamShell"));

interface ChapterPage {
  default: PageContent;
  toc?: readonly TOCItem[];
}

interface PracticeSetProps {
  children?: ReactNode;
  /** Loads the page of the chapter the set practices. */
  loadChapter: () => Promise<ChapterPage>;
}

/**
 * A practice set's content, which plugins/remark-practice-set.ts wraps in this
 * component. Unless the reader has turned it off, the chapter's own questions
 * join the set's (textbook.tsx). In the study view it is the page as
 * written. In the exam view, the default, the same questions fill the window as
 * a test on a screen like the exam's (src/components/Exam), and the site is
 * hidden under it. Both stay in place once opened, so a reader who changes
 * views and comes back finds the answers, and the clock, as they were.
 */
export default function PracticeSet({ children, loadChapter }: PracticeSetProps): React.JSX.Element {
  const isBrowser = useIsBrowser();
  const withTextbook = useTextbookQuestions();
  const { metadata } = useDoc();
  const history = useHistory();
  const { hash } = useLocation();

  // /practice/far/assets/inventory practices
  // /textbooks/far/assets/inventory.
  const { permalink, title } = metadata;
  const section = examSection(permalink.split("/")[2]);
  const name = String(metadata.frontMatter.sidebar_label ?? title);
  const chapterUrl = chapterOf(permalink);

  // The chapter's page, and then what was read from it. When it cannot be
  // loaded, the set goes on with its own questions.
  const [chapterPage, setChapterPage] = useState<ChapterPage | null>(null);
  const [chapter, setChapter] = useState<ChapterSection[] | null>(null);
  useEffect(() => {
    if (!isBrowser || !withTextbook) return undefined;
    let current = true;
    loadChapter().then(
      (module) => current && setChapterPage(module),
      () => current && setChapter([]),
    );
    return () => {
      current = false;
    };
    // The set's page makes a new loadChapter each time it renders; it always
    // loads the same chapter.
  }, [isBrowser, withTextbook]);
  const ready = isBrowser && (!withTextbook || chapter !== null);

  const content = useMemo(
    () => mergeTextbook(children, withTextbook ? chapter : null, { name, url: chapterUrl }),
    [children, withTextbook, chapter, name, chapterUrl],
  );
  // The page's table of contents lists the headings the chapter brought too.
  useEffect(() => {
    if (!withTextbook || !chapter?.length || !chapterPage?.toc) return undefined;
    const headings = new Set(content.map((node) => headingOf(node)?.id));
    showContents(chapterPage.toc.filter(({ id }) => headings.has(id)).map((item) => ({ ...item, level: 2 })));
    return () => showContents(null);
  }, [content, withTextbook, chapter, chapterPage]);
  // The test starts once every question is in, so its length never changes.
  const test = useMemo(
    () => (ready ? readExam(content, { title: `${section.code}: ${name}`, chapterUrl }) : null),
    [ready, content, section.code, name, chapterUrl],
  );

  const { shown, opened, onQuestionChange } = useExamScreen({
    loading: !ready,
    hasTest: test !== null,
    showQuestion: (id) => document.getElementById(id)?.scrollIntoView(),
  });
  const switchView = useSwitchView();
  const questionOf = useCallback((id: string) => test?.questions.get(id) ?? null, [test]);

  const total = test?.questions.size;
  const record = usePracticeRecord(permalink, total ? { mcq: total, tbs: 0 } : null);
  const page = useMemo(
    () =>
      content.map((node) =>
        isQuestion(node) && node.props.id
          ? cloneElement(node, {
              onAnswer: (correct) =>
                record({
                  questionId: node.props.id!,
                  kind: "mcq",
                  correct: correct ? 1 : 0,
                  total: 1,
                }),
            })
          : node,
      ),
    [content, record],
  );
  // The chapter's questions bring tables of their own.
  useEffect(() => layoutTables(), [page]);
  // They also join the page after the browser has looked for the question that
  // the address names, so one of theirs is brought into view now.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const theirs = chapter?.some((part) => part.questions.some((node) => node.props.id === id));
    if (theirs) document.getElementById(id)?.scrollIntoView();
  }, [chapter]);
  const leave = useCallback(() => history.push(section.practice), [history, section.practice]);

  return (
    <>
      <StudyViewSwitch testOpened={opened} />
      {page}
      {chapterPage && !chapter ? (
        <PageReader
          pages={[chapterPage.default]}
          onRead={([sections]) => setChapter(sections)}
        />
      ) : null}
      {opened && test
        ? createPortal(
            <Suspense fallback={null}>
              <ExamShell
                exam={test.exam}
                questionOf={questionOf}
                visible={shown}
                startAt={questionAt(content, hash)}
                onQuestionChange={onQuestionChange}
                onResult={record}
                onSwitchView={() => switchView("book")}
                onClose={leave}
              />
            </Suspense>,
            document.body,
          )
        : null}
    </>
  );
}
