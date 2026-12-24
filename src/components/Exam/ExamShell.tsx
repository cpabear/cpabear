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
import { FloatingWindow } from "./components/FloatingWindow";
import { HeaderRibbon } from "./components/HeaderRibbon";
import { HelpWindow } from "./components/HelpWindow";
import { ItemPager } from "./components/ItemPager";
import { McqItem } from "./components/McqItem";
import { Overview } from "./components/Overview";
import { Toolbar } from "./components/Toolbar";
import { ArrowIcon, BookmarkIcon } from "./icons";
import { useSmallScreen } from "./screen";
import { initialSession, sessionReducer } from "./session";
import type { Exam } from "./types";

import "./fonts.css";
import "./reset.css";
import "./exam.css";

/** Loaded on first use: most questions are answered without it. */
const SpreadsheetWindow = lazy(() => import("./spreadsheet/ui/SpreadsheetWindow"));

/** A floating window: one of the tools. */
type WindowKey = "calculator" | "spreadsheet" | "help";

/** The z-index of the hindmost floating window. The Overview, which blocks the page, lies above them all. */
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

interface ExamShellProps {
  exam: Exam;
  /** False while the reader is in the CPA Bear view: the test waits, hidden, with its clock stopped. */
  visible: boolean;
  /** The id of the question to open on; the first question without it. */
  startAt?: string;
  onQuestionChange: (questionId: string) => void;
  onSwitchView: () => void;
  /** Leaves the test. */
  onClose: () => void;
}

/**
 * A practice test laid out like the exam's own screen. It came from the test
 * bank (github.com/cpabear/testbank, app/exam), where it also shows task-based
 * simulations; those are not here yet. Here the reader practices one question
 * at a time: picking a choice shows the result, and there is nothing to submit.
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
  // A phone has no room for it beside a question. A window made that small only
  // hides it, contents and all.
  const small = useSmallScreen();
  const spreadsheetOpen = spreadsheet === "open" && !small;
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
  const [overviewOpen, setOverviewOpen] = useState(false);
  const shell = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);

  const question = exam.questions[session.itemIndex];
  const lastIndex = exam.questions.length - 1;
  const hasReminder = question.id in session.reminders;
  const selected = session.answers[question.id];
  const answered = selected !== undefined;

  // The clock stops while a result shows: the exam shows none, so the time
  // spent reading an explanation is not exam time. At 0:00 it stays there, and
  // the reader can go on.
  const remaining = useCountdown(exam.durationSeconds, visible && !answered);
  useEffect(() => onQuestionChange(question.id), [question.id, onQuestionChange]);

  // On a phone on its side the whole screen scrolls, so a new question starts
  // at the top of its card.
  const firstQuestion = useRef(question.id);
  useEffect(() => {
    if (question.id === firstQuestion.current) return;
    firstQuestion.current = "";
    if (shell.current && shell.current.scrollHeight > shell.current.clientHeight) {
      card.current?.scrollIntoView();
    }
  }, [question.id]);

  const goTo = (itemIndex: number) => {
    // As in the exam, the calculator closes when the candidate moves to another
    // question. It keeps its numbers, and shows them again when it is reopened.
    if (itemIndex !== session.itemIndex) setCalculatorOpen(false);
    dispatch({ type: "goTo", itemIndex });
  };
  const tryAgain = () => {
    dispatch({ type: "clearAnswer", questionId: question.id });
    // The button goes away with the result, so keyboard focus moves to the first choice.
    card.current?.querySelector<HTMLInputElement>('input[type="radio"]')?.focus();
  };
  const zIndex = (key: WindowKey) => {
    const index = stack.indexOf(key);
    return WINDOW_Z + (index < 0 ? stack.length : index);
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
    <div
      ref={shell}
      className={`exam${calculatorOpen ? " exam--calculator" : ""}`}
      hidden={!visible}
    >
      <HeaderRibbon
        title={exam.title}
        // As in the exam, this leaves at once, without asking.
        onClose={onClose}
        onSwitchView={props.onSwitchView}
      />
      <Toolbar
        secondsRemaining={remaining}
        calculatorOpen={calculatorOpen}
        spreadsheetOpen={spreadsheetOpen}
        overviewOpen={overviewOpen}
        helpOpen={helpOpen}
        onToggleCalculator={() => {
          setCalculatorOpen((open) => !open);
          raise(["calculator"]);
        }}
        onToggleSpreadsheet={() => {
          setSpreadsheet((now) => (now === "open" ? "closed" : "open"));
          raise(["spreadsheet"]);
        }}
        hasSpreadsheet={!small}
        onOpenOverview={() => setOverviewOpen(true)}
        onToggleHelp={() => {
          setHelpOpen((open) => !open);
          raise(["help"]);
        }}
      />

      <main className="exam-items">
        <ItemPager questions={exam.questions} session={session} onGoTo={goTo} />
        <section ref={card} className="exam-card" aria-label={`Question ${session.itemIndex + 1}`}>
          <div className="exam-card__nav">{itemArrows("top")}</div>
          {/* Keyed, so that each question opens scrolled to its top. */}
          <div key={question.id} className="exam-card__body">
            <McqItem
              question={question}
              selected={selected}
              onSelect={(choiceId) =>
                dispatch({ type: "answer", questionId: question.id, choiceId })
              }
            />
          </div>
          <div className="exam-card__footer">
            {itemArrows("bottom")}
            {answered && (
              <button type="button" className="exam-button exam-card__retry" onClick={tryAgain}>
                {selected === question.answer ? "Reset Question" : "Try Again"}
              </button>
            )}
          </div>
        </section>
      </main>

      <CalculatorWindow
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
              open={visible && spreadsheetOpen}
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

      {overviewOpen && (
        <Overview
          questions={exam.questions}
          session={session}
          onGoTo={goTo}
          onClose={() => setOverviewOpen(false)}
        />
      )}
    </div>
  );
}
