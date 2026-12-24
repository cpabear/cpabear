import React, {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import type { TOCItem } from "@docusaurus/mdx-loader";
import useIsomorphicLayoutEffect from "@docusaurus/useIsomorphicLayoutEffect";
import { examSection } from "@site/src/components/sections";
import { questionAt, readExam } from "./questions";
import { setPracticeView, showExam, usePracticeView, useTextbookQuestions } from "./settings";
import {
  ChapterReader,
  headingOf,
  mergeTextbook,
  type ChapterSection,
  type PageContent,
} from "./textbook";
import { showContents } from "./contents";
import styles from "./styles.module.css";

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
 * join the set's (textbook.tsx). In the CPA Bear view it is the page as
 * written. In the exam view, the default, the same questions fill the window as
 * a test on a screen like the exam's (src/components/Exam), and the site is
 * hidden under it. Both stay in place once opened, so a reader who changes
 * views and comes back finds the answers, and the clock, as they were.
 */
export default function PracticeSet({ children, loadChapter }: PracticeSetProps): React.JSX.Element {
  const isBrowser = useIsBrowser();
  const view = usePracticeView();
  const withTextbook = useTextbookQuestions();
  const { metadata } = useDoc();
  const history = useHistory();
  const { hash } = useLocation();

  // /practice/far/assets/inventory practices /far/assets/inventory.
  const { permalink, title } = metadata;
  const section = examSection(permalink.split("/")[2]);
  const name = String(metadata.frontMatter.sidebar_label ?? title);
  const chapterUrl = permalink.replace(/^\/practice/, "");

  // The chapter's page, and then what was read from it. When it cannot be
  // loaded, the set goes on with its own questions.
  const [page, setPage] = useState<ChapterPage | null>(null);
  const [chapter, setChapter] = useState<ChapterSection[] | null>(null);
  useEffect(() => {
    if (!isBrowser || !withTextbook) return undefined;
    let current = true;
    loadChapter().then(
      (module) => current && setPage(module),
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
    if (!withTextbook || !chapter?.length || !page?.toc) return undefined;
    const headings = new Set(content.map((node) => headingOf(node)?.id));
    showContents(page.toc.filter(({ id }) => headings.has(id)).map((item) => ({ ...item, level: 2 })));
    return () => showContents(null);
  }, [content, withTextbook, chapter, page]);
  // The test starts once every question is in, so its length never changes.
  const exam = useMemo(
    () => (ready ? readExam(content, { title: `${section.code}: ${name}`, chapterUrl }) : null),
    [ready, content, section.code, name, chapterUrl],
  );

  // The static page has the CPA Bear view, and so does the first render over
  // it. The exam's screen covers the site while the questions load.
  const examView = view === "exam" && (!ready || exam !== null);
  const examShown = examView && exam !== null;
  const [opened, setOpened] = useState(false);
  if (examShown && !opened) setOpened(true);

  useIsomorphicLayoutEffect(() => {
    // Until the page is running, what the script in the head set stands.
    if (!isBrowser) return undefined;
    showExam(examView);
    return () => showExam(false);
  }, [isBrowser, examView]);

  // Coming back to the page, the reader lands on the question they were on.
  const question = useRef<string | null>(null);
  const wasExam = useRef(false);
  useEffect(() => {
    if (wasExam.current && !examShown && question.current) {
      document.getElementById(question.current)?.scrollIntoView();
    }
    wasExam.current = examShown;
  }, [examShown]);

  const onQuestionChange = useCallback((id: string) => {
    question.current = id;
  }, []);
  const leave = useCallback(() => history.push(section.practice), [history, section.practice]);

  return (
    <>
      <p className={styles.viewSwitch} data-pagefind-ignore="all">
        <button type="button" onClick={() => setPracticeView("exam")}>
          {opened ? "Return to your test in the exam view" : "Switch to the exam view"}
          <ArrowRight size={14} aria-hidden />
        </button>
      </p>
      {content}
      {page && !chapter ? <ChapterReader content={page.default} onRead={setChapter} /> : null}
      {opened && exam
        ? createPortal(
            <Suspense fallback={null}>
              <ExamShell
                exam={exam}
                visible={examShown}
                startAt={questionAt(content, hash)}
                onQuestionChange={onQuestionChange}
                onSwitchView={() => setPracticeView("book")}
                onClose={leave}
              />
            </Suspense>,
            document.body,
          )
        : null}
    </>
  );
}
