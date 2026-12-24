import { useCallback, useEffect, useRef, useState } from "react";
import useIsBrowser from "@docusaurus/useIsBrowser";
import useIsomorphicLayoutEffect from "@docusaurus/useIsomorphicLayoutEffect";
import { showExam, usePracticeView } from "./settings";

/**
 * Whether a practice page shows its questions on the exam's screen, which
 * covers the site. The static page has the CPA Bear view, and so does the
 * first render over it. The screen covers the site while the questions load,
 * and once opened it stays in place under the page, so a reader who changes
 * views and comes back finds the answers, and the clock, as they were.
 */
export function useExamScreen({
  loading,
  hasTest,
  showQuestion,
}: {
  /** The questions are still on their way. */
  loading: boolean;
  hasTest: boolean;
  /** Brings a question of the page into view, when the reader comes back from
   *  the exam's screen. */
  showQuestion: (id: string) => void;
}) {
  const isBrowser = useIsBrowser();
  const examView = usePracticeView() === "exam" && (loading || hasTest);
  const shown = examView && hasTest;
  const [opened, setOpened] = useState(false);
  if (shown && !opened) setOpened(true);

  useIsomorphicLayoutEffect(() => {
    // Until the page is running, what the script in the head set stands.
    if (!isBrowser) return undefined;
    showExam(examView);
    return () => showExam(false);
  }, [isBrowser, examView]);

  const question = useRef<string | null>(null);
  const wasShown = useRef(false);
  useEffect(() => {
    if (wasShown.current && !shown && question.current) showQuestion(question.current);
    wasShown.current = shown;
  }, [shown]);

  const onQuestionChange = useCallback((id: string) => {
    question.current = id;
  }, []);
  return { shown, opened, onQuestionChange };
}
