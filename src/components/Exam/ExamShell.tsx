import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";

import { CalculatorWindow } from "./components/Calculator";
import { ConfirmDialog, JumpList } from "./components/ConfirmDialog";
import { FloatingWindow } from "./components/FloatingWindow";
import { HeaderRibbon } from "./components/HeaderRibbon";
import { HelpWindow } from "./components/HelpWindow";
import { ItemPager } from "./components/ItemPager";
import { McqItem } from "./components/McqItem";
import { Overview } from "./components/Overview";
import { Toolbar } from "./components/Toolbar";
import { ArrowIcon, BookmarkIcon } from "./icons";
import { initialSession, isAttempted, sessionReducer } from "./session";
import type { Exam } from "./types";

import "./fonts.css";
import "./reset.css";
import "./exam.css";

/** Loaded on first use: most questions are answered without it. */
const SpreadsheetWindow = lazy(() => import("./spreadsheet/ui/SpreadsheetWindow"));

/** A floating window: one of the tools. */
type WindowKey = "calculator" | "spreadsheet" | "help";

/** The z-index of the hindmost floating window. The dialogs that block the page lie above them all. */
const WINDOW_Z = 20;

/**
 * Counts down against a fixed deadline rather than by subtracting a second per
 * tick, so a throttled background tab cannot make the clock run slow. While it
 * is not running it keeps the time left, and goes on from there.
 */
function useCountdown(totalSeconds: number, running: boolean) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const left = useRef(totalSeconds * 1000);

  useEffect(() => {
    if (!running) return;
    const deadline = Date.now() + left.current;
    const tick = () => {
      left.current = Math.max(0, deadline - Date.now());
      setRemaining(Math.ceil(left.current / 1000));
    };
    const timer = setInterval(tick, 1000);
    return () => {
      tick();
      clearInterval(timer);
    };
  }, [running]);

  return remaining;
}

type Dialog = "overview" | "submit" | null;

interface ExamShellProps {
  exam: Exam;
  /** False while the reader is in the CPA Bear view: the test waits, hidden, with its clock stopped. */
  visible: boolean;
  /** The id of the question to open on; the first question without it. */
  startAt?: string;
  onQuestionChange: (questionId: string) => void;
  onSwitchView: () => void;
  /** Leaves the test, when it ends too. */
  onClose: () => void;
}

/**
 * A practice test laid out like the exam's own screen. It came from the test
 * bank (github.com/cpabear/testbank, app/exam), where it also shows task-based
 * simulations; those are not here yet.
 */
export default function ExamShell(props: ExamShellProps) {
  const { exam, visible, onQuestionChange, onClose } = props;
  const reducer = useMemo(() => sessionReducer(exam), [exam]);
  const [session, dispatch] = useReducer(reducer, undefined, () =>
    initialSession(exam, props.startAt),
  );
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  // The spreadsheet stays mounted once opened, so that closing it keeps its contents.
  const [spreadsheet, setSpreadsheet] = useState<"unused" | "open" | "closed">("unused");
  // The floating windows, from back to front: the one pressed comes to the
  // front, and the others keep their order.
  const [stack, setStack] = useState<WindowKey[]>([]);
  const raise = useCallback(
    (keys: WindowKey[]) =>
      setStack((now) => {
        const next = [...now.filter((key) => !keys.includes(key)), ...keys];
        // Unchanged, so that a press in the window already in front renders nothing.
        return next.every((key, i) => key === now[i]) ? now : next;
      }),
    [],
  );
  const [dialog, setDialog] = useState<Dialog>(null);

  const testlet = exam.testlets[session.testletIndex];
  const progress = session.progress[session.testletIndex];
  const question = testlet.questions[session.itemIndex];
  const lastIndex = testlet.questions.length - 1;
  const hasReminder = question.id in progress.reminders;
  const revealed = question.id in session.revealed;

  // The clock stops while a correct answer shows: the exam has no such button,
  // so the time spent reading an explanation is not exam time.
  const remaining = useCountdown(exam.durationSeconds, visible && !revealed && !session.finished);
  useEffect(() => {
    if (remaining === 0 && !session.finished) dispatch({ type: "timeExpired" });
  }, [remaining, session.finished]);
  // The test ends when the last testlet is submitted or the clock runs out.
  // There is no score screen: it goes straight back to the practice page.
  useEffect(() => {
    if (session.finished) onClose();
  }, [session.finished, onClose]);
  useEffect(() => onQuestionChange(question.id), [question.id, onQuestionChange]);

  const goTo = (itemIndex: number) => {
    // As in the exam, the calculator closes when the candidate moves to another
    // question. It keeps its numbers, and shows them again when it is reopened.
    if (itemIndex !== session.itemIndex) setCalculatorOpen(false);
    dispatch({ type: "goTo", itemIndex });
  };
  const skipped = testlet.questions.flatMap((q, i) => (isAttempted(progress, q.id) ? [] : [i]));
  const zIndex = (key: WindowKey) => {
    const index = stack.indexOf(key);
    return WINDOW_Z + (index < 0 ? stack.length : index);
  };
  // The tools are put away when a testlet is submitted. The calculator and the
  // spreadsheet are keyed by testlet, so each testlet starts with them cleared.
  const toolsKey = String(session.testletIndex);
  const putToolsAway = () => {
    setCalculatorOpen(false);
    setHelpOpen(false);
    setSpreadsheet("unused");
    setStack([]);
  };

  const itemArrows = (placement: "top" | "bottom") => (
    <>
      <button
        type="button"
        className={`exam-arrow exam-arrow--${placement}`}
        aria-label="Go to previous question"
        disabled={session.itemIndex === 0}
        onClick={() => goTo(session.itemIndex - 1)}
      >
        <ArrowIcon direction="left" />
      </button>
      {placement === "top" && (
        <span className="exam-card__number">
          <span className="exam-sr-only">Question </span>
          {session.itemIndex + 1}
          <button
            type="button"
            className={`exam-reminder${hasReminder ? " exam-reminder--set" : ""}`}
            aria-pressed={hasReminder}
            onClick={() => dispatch({ type: "toggleReminder", questionId: question.id })}
          >
            <BookmarkIcon />
            <span className="exam-sr-only">Reminder</span>
          </button>
        </span>
      )}
      <button
        type="button"
        className={`exam-arrow exam-arrow--${placement}`}
        aria-label="Go to next question"
        disabled={session.itemIndex === lastIndex}
        onClick={() => goTo(session.itemIndex + 1)}
      >
        <ArrowIcon direction="right" />
      </button>
    </>
  );

  return (
    <div className="exam" hidden={!visible}>
      <HeaderRibbon
        title={exam.title}
        testletCount={exam.testlets.length}
        activeTestlet={session.testletIndex}
        // As in the exam, this leaves at once, without asking.
        onClose={onClose}
        onSwitchView={props.onSwitchView}
      />
      <Toolbar
        secondsRemaining={remaining}
        calculatorOpen={calculatorOpen}
        spreadsheetOpen={spreadsheet === "open"}
        overviewOpen={dialog === "overview"}
        helpOpen={helpOpen}
        onToggleCalculator={() => {
          setCalculatorOpen((open) => !open);
          raise(["calculator"]);
        }}
        onToggleSpreadsheet={() => {
          setSpreadsheet((now) => (now === "open" ? "closed" : "open"));
          raise(["spreadsheet"]);
        }}
        onOpenOverview={() => setDialog("overview")}
        onToggleHelp={() => {
          setHelpOpen((open) => !open);
          raise(["help"]);
        }}
        onSubmit={() => setDialog("submit")}
      />

      <main className="exam-items">
        <ItemPager
          testlet={testlet}
          progress={progress}
          itemIndex={session.itemIndex}
          onGoTo={goTo}
        />
        <section className="exam-card" aria-label={`Question ${session.itemIndex + 1}`}>
          <div className="exam-card__nav">{itemArrows("top")}</div>
          <div className="exam-card__body">
            <McqItem
              key={question.id}
              question={question}
              selected={progress.answers[question.id]}
              revealed={revealed}
              onSelect={(choiceId) =>
                dispatch({ type: "answer", questionId: question.id, choiceId })
              }
            />
          </div>
          <div className="exam-card__footer">
            {itemArrows("bottom")}
            <div className="exam-card__reveal">
              <button
                type="button"
                className={`exam-button${revealed ? " exam-button--on" : ""}`}
                onClick={() => dispatch({ type: "toggleReveal", questionId: question.id })}
              >
                {revealed ? "Hide Correct Answer" : "Show Correct Answer"}
              </button>
            </div>
          </div>
        </section>
      </main>

      <CalculatorWindow
        key={toolsKey}
        open={calculatorOpen}
        zIndex={zIndex("calculator")}
        onActivate={() => raise(["calculator"])}
        onClose={() => setCalculatorOpen(false)}
      />

      {spreadsheet !== "unused" && (
        // The spreadsheet's window sets its own z-index; this layer gives it its place among the others.
        <div className="exam-layer" style={{ zIndex: zIndex("spreadsheet") }}>
          <Suspense fallback={null}>
            <SpreadsheetWindow
              key={toolsKey}
              open={visible && spreadsheet === "open"}
              front={stack[stack.length - 1] === "spreadsheet"}
              onActivate={() => raise(["spreadsheet"])}
              onClose={() => setSpreadsheet("closed")}
            />
          </Suspense>
        </div>
      )}

      <FloatingWindow
        title="Help"
        className="exam-window--help"
        open={helpOpen}
        zIndex={zIndex("help")}
        onActivate={() => raise(["help"])}
        onClose={() => setHelpOpen(false)}
      >
        <HelpWindow />
      </FloatingWindow>

      {dialog === "overview" && (
        <Overview
          testlet={testlet}
          testletNumber={session.testletIndex + 1}
          progress={progress}
          itemIndex={session.itemIndex}
          onGoTo={goTo}
          onClose={() => setDialog(null)}
        />
      )}

      {dialog === "submit" && (
        <ConfirmDialog
          heading={
            skipped.length > 0
              ? "You have skipped one or more questions in this testlet."
              : "You cannot return to this testlet after you select SUBMIT TESTLET."
          }
          cancelLabel="Return to Testlet"
          confirmLabel="Submit Testlet"
          onCancel={() => setDialog(null)}
          onConfirm={() => {
            setDialog(null);
            putToolsAway();
            dispatch({ type: "submitTestlet" });
          }}
        >
          {skipped.length > 0 && (
            <>
              <JumpList
                label="Navigate to"
                items={skipped}
                onGoTo={(i) => {
                  goTo(i);
                  setDialog(null);
                }}
              />
              <p>
                Select SUBMIT TESTLET to confirm, or select a question number above to go back to
                it. You cannot return to this testlet after you select SUBMIT TESTLET.
              </p>
            </>
          )}
        </ConfirmDialog>
      )}
    </div>
  );
}
