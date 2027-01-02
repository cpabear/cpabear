import { useCallback, useEffect, useRef, useState } from "react";
import { useHistory, useLocation } from "@docusaurus/router";
import useIsBrowser from "@docusaurus/useIsBrowser";
import useIsomorphicLayoutEffect from "@docusaurus/useIsomorphicLayoutEffect";
import {
  getPracticeView,
  setPracticeView,
  showExam,
  showPracticeView,
  usePracticeView,
  type PracticeView,
} from "./settings";

// Changing views on a practice page is a step in the browser's history, on the
// same address, so Back returns to the view before it. Each step keeps the view
// it showed in its state, where the script in the head (docusaurus.config.ts)
// looks for it too.

type ViewState = { practiceView?: PracticeView } | undefined;

/** Changes the view of the practice page the reader is on. */
export function useSwitchView(): (view: PracticeView) => void {
  const history = useHistory();
  return useCallback(
    (practiceView) => {
      // Not the router's own location: a session changes the # without it.
      const { pathname, search, hash } = window.location;
      history.push({ pathname, search, hash, state: { practiceView } });
    },
    [history],
  );
}

/** For a page that opens in the exam view, whichever view the reader prefers: a
 *  link to one question. Until its questions are found, the screen's bands cover
 *  the site. A step that has a view already, as after a reload, keeps it. */
export function useOpenInExamView(): void {
  const { state } = useLocation<ViewState>();
  useIsomorphicLayoutEffect(() => {
    const view = state?.practiceView ?? "exam";
    showPracticeView(view);
    if (view === "book") return undefined;
    showExam(true);
    return () => showExam(false);
  }, []);
}

/** Shows the view that the step the reader is on has, or gives a new step the
 *  view it opened in. */
function useViewOfStep(): void {
  const location = useLocation<ViewState>();
  useEffect(() => {
    const kept = location.state?.practiceView;
    if (kept) {
      if (kept !== getPracticeView()) setPracticeView(kept);
      return;
    }
    const step = window.history.state;
    // The reader may be on another step by now.
    if (step?.key !== location.key) return;
    const state = { ...step?.state, practiceView: getPracticeView() };
    window.history.replaceState({ ...step, state }, "");
  }, [location]);
}

/**
 * Whether a practice page shows its questions on the exam's screen, which
 * covers the site. The static page has the study view, and so does the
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
  useViewOfStep();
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
