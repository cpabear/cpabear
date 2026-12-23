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
import useIsomorphicLayoutEffect from "@docusaurus/useIsomorphicLayoutEffect";
import { examSection } from "@site/src/components/sections";
import { questionAt, readExam } from "./questions";
import { fitsExam, setPracticeView, showExam, usePracticeView } from "./view";
import styles from "./styles.module.css";

/** The exam's screen loads with the first set the reader opens in it. */
const ExamShell = lazy(() => import("@site/src/components/Exam/ExamShell"));

/**
 * A practice set's content, which plugins/remark-practice-set.ts wraps in this
 * component. In the CPA Bear view it is the page as written. In the exam view,
 * the default on desktop, the same questions fill the window as a test on a
 * screen like the exam's (src/components/Exam), and the site is hidden under
 * it. Both stay in place once opened, so a reader who changes views and comes
 * back finds the answers, and the clock, as they were.
 */
export default function PracticeSet({ children }: { children?: ReactNode }): React.JSX.Element {
  const isBrowser = useIsBrowser();
  const view = usePracticeView();
  const { metadata } = useDoc();
  const history = useHistory();
  const { hash } = useLocation();

  // /practice/far/assets/inventory practices /far/assets/inventory.
  const { permalink, title } = metadata;
  const section = examSection(permalink.split("/")[2]);
  const name = metadata.frontMatter.sidebar_label ?? title;
  const exam = useMemo(
    () =>
      isBrowser
        ? readExam(children, {
            id: permalink,
            title: `${section.code}: ${name}`,
            chapterUrl: permalink.replace(/^\/practice/, ""),
          })
        : null,
    [isBrowser, children, permalink, section.code, name],
  );

  // The static page has the CPA Bear view, and so does the first render over
  // it. The window's width counts when the set opens and when the reader
  // changes views, so narrowing the window does not end a test.
  const fits = useMemo(() => isBrowser && fitsExam(), [isBrowser, view]);
  const examShown = exam !== null && fits && view === "exam";
  const [opened, setOpened] = useState(false);
  if (examShown && !opened) setOpened(true);

  useIsomorphicLayoutEffect(() => {
    // Until the page is running, what the script in the head set stands.
    if (!isBrowser) return undefined;
    showExam(examShown);
    return () => showExam(false);
  }, [isBrowser, examShown]);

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
      {children}
      {opened && exam
        ? createPortal(
            <Suspense fallback={null}>
              <ExamShell
                exam={exam}
                visible={examShown}
                startAt={questionAt(exam, hash)}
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
