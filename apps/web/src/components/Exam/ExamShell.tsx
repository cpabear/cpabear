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

import { type ExamTool, useExamLook, useExamTools } from "@site/src/components/Practice/settings";
import { noteAnswer, noteSimulation } from "@site/src/components/SiteData/collect";
import { Bar } from "./components/Bar";
import { CardFoot, CardHead } from "./components/BookCard";
import { CalculatorWindow } from "./components/Calculator";
import { FloatingWindow } from "./components/FloatingWindow";
import { HeaderRibbon } from "./components/HeaderRibbon";
import { HelpWindow } from "./components/HelpWindow";
import { ItemPager } from "./components/ItemPager";
import { McqItem } from "./components/McqItem";
import { Overview } from "./components/Overview";
import { Settings } from "./components/Settings";
import { CardTimer, ToolbarTimer } from "./components/Timer";
import { Toolbar } from "./components/Toolbar";
import { TestClock } from "./clock";
import { ArrowIcon, BookmarkIcon } from "./icons";
import { examFrame, useSmallScreen } from "./screen";
import { initialSession, sessionReducer } from "./session";
import { SimulationItem } from "./simulation/SimulationItem";
import { scoreSimulation, simulationAttempted } from "@cpabear/core/simulation/responses";
import type { ResponseChanges } from "@cpabear/core/simulation/types";
import type { Exam, Question } from "./types";
import { attachmentOf, useAskAi, useKeptTest } from "./useAskAi";
import { useLightMode } from "./useLightMode";

import "./fonts.css";
import "./reset.css";
import "./exam.css";
import "./book.css";

/** Loaded on first use: most questions are answered without it. */
const SpreadsheetWindow = lazy(() => import("./spreadsheet/ui/SpreadsheetWindow"));

/** A floating window: one of the tools, or an exhibit of a simulation. */
type WindowKey = "calculator" | "spreadsheet" | "help" | `exhibit ${string}`;

const exhibitKey = (questionId: string, exhibitId: string): WindowKey =>
  `exhibit ${questionId} ${exhibitId}`;

/** The z-index of the hindmost floating window. The Overview, which blocks the page, lies above them all. */
const WINDOW_Z = 20;

/** How a question went: responses right, out of those it asks for. */
export interface QuestionResult {
  questionId: string;
  kind: Question["kind"];
  correct: number;
  total: number;
}

interface ExamShellProps {
  exam: Exam;
  /** A question's content, or null while it loads. */
  questionOf: (questionId: string) => Question | null;
  /** The questions could not be loaded. */
  failed?: boolean;
  /** False while the reader is in the study view: the test waits, hidden, with its clock stopped. */
  visible: boolean;
  /** The id of the question to open on; the first question without it. */
  startAt?: string;
  onQuestionChange?: (questionId: string) => void;
  /** Called as a question shows its result: on a pick, or as the answer to a
   *  simulation with responses in it is opened. */
  onResult?: (result: QuestionResult) => void;
  onSwitchView?: () => void;
  /** Leaves the test. */
  onClose?: () => void;
  /** Set where the exam is a sample in a page of its own, as on the home page:
   *  it fills the box it is put in, and has no Ask AI, settings, or study view.
   *  The page puts it in the CPA exam's look (ExamLookContext). */
  preview?: {
    /** Runs the clock, while the sample is in view. */
    running: boolean;
    /** The exhibits that are open from the start, where they have room beside the task. */
    exhibits: string[];
  };
}

const nothing = (): void => {};

/**
 * A practice test, with multiple-choice questions and task-based simulations.
 * The reader practices one question at a time: picking a choice shows the
 * result, a simulation's answer is one of its exhibits, and there is nothing to
 * submit.
 *
 * It has two looks. The CPA exam's, the default, is laid out like the exam's own
 * screen (exam.css), with its ribbon, its toolbar, and its clock. The book's is
 * simpler, with one bar over the question's card (book.css). The first came from
 * the test bank (github.com/cpabear/testbank, app/exam), and the book's look is
 * set over it: the tools, the simulations, and everything the test keeps are the same,
 * so the reader can go from one look to the other in the middle of a question.
 */
export default function ExamShell(props: ExamShellProps) {
  const { exam, visible, questionOf, onResult, preview } = props;
  const { onQuestionChange = nothing, onSwitchView = nothing, onClose = nothing } = props;
  const look = useExamLook();
  const bookLook = look === "book";
  const reducer = useMemo(() => sessionReducer(exam), [exam]);
  // Back from signing in to Ask AI, the test goes on where the reader left it.
  const kept = useKeptTest(exam);
  const [session, dispatch] = useReducer(
    reducer,
    undefined,
    () => kept?.session ?? initialSession(exam, props.startAt),
  );
  // A tool that the reader has hidden from the book look's bar has no window
  // either. One left open comes back, as it was, with its button.
  const isShown = useExamTools();
  const hasTool = (tool: ExamTool) => !bookLook || isShown(tool);
  const [calculator, setCalculatorOpen] = useState(false);
  const calculatorOpen = calculator && hasTool("calculator");
  const [help, setHelpOpen] = useState(false);
  const helpOpen = help && hasTool("help");
  // The spreadsheet stays mounted once opened, so that closing it keeps its contents.
  const [spreadsheet, setSpreadsheet] = useState<"unused" | "open" | "closed">("unused");
  // A phone has no room for it beside a question. A window made that small only
  // hides it, contents and all.
  const small = useSmallScreen();
  const hasSpreadsheet = !small && hasTool("spreadsheet");
  const spreadsheetOpen = spreadsheet === "open" && hasSpreadsheet;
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
  const [settingsOpen, setSettingsOpen] = useState(false);
  const gear = useRef<HTMLButtonElement>(null);
  const settings = {
    open: settingsOpen,
    onOpen: () => {
      setOverviewOpen(false);
      setSettingsOpen(true);
    },
    gear,
  };
  // The settings are light in both looks, so that they stay as they are when the
  // reader goes from one to the other.
  useLightMode(visible && (bookLook || settingsOpen));
  const shell = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);

  const item = exam.items[session.itemIndex];
  const question = questionOf(item.id);
  const lastIndex = exam.items.length - 1;
  const hasReminder = (id: string) => id in session.reminders;
  const selected = session.answers[item.id];
  /** The question shows its result. */
  const answered = selected !== undefined || item.id in session.revealed;
  const isAttempted = (id: string) => {
    if (id in session.answers) return true;
    const responses = session.responses[id];
    const task = responses && questionOf(id);
    return task?.kind === "tbs" && simulationAttempted(task, responses);
  };

  // The clock runs whether or not the reader has a timer on the screen, so they
  // can turn one on later. It stops while a result shows: the exam shows none,
  // so the time spent reading an explanation is not exam time.
  const [clock] = useState(() => new TestClock(kept?.times));
  const running = visible && !answered && (preview?.running ?? true);
  useEffect(() => (running ? clock.run(item.id) : undefined), [clock, running, item.id]);
  // Coming back from the study view counts too, where the reader may have gone
  // on to another question.
  useEffect(() => {
    if (visible) onQuestionChange(item.id);
  }, [item.id, visible, onQuestionChange]);

  useAskAi({ exam, visible: visible && !preview, session, question, questionOf, clock });

  // A simulation the reader has been to stays mounted, with its exhibits as
  // they were left.
  const [visited, setVisited] = useState<string[]>([]);
  if (item.kind === "tbs" && !visited.includes(item.id)) setVisited([...visited, item.id]);

  // On a phone on its side the whole screen scrolls, so a new question starts
  // at the top of its card.
  const firstQuestion = useRef(item.id);
  useEffect(() => {
    if (item.id === firstQuestion.current) return;
    firstQuestion.current = "";
    if (shell.current && shell.current.scrollHeight > shell.current.clientHeight) {
      card.current?.scrollIntoView();
    }
  }, [item.id]);

  const goTo = (itemIndex: number) => {
    // As in the exam, the calculator closes when the candidate moves to another
    // question. It keeps its numbers, and shows them again when it is reopened.
    if (itemIndex !== session.itemIndex) setCalculatorOpen(false);
    dispatch({ type: "goTo", itemIndex });
  };
  const tryAgain = () => {
    dispatch({ type: "clear", questionId: item.id });
    clock.restart(item.id);
    // The button goes away with the result, so keyboard focus moves to the first choice.
    card.current?.querySelector<HTMLInputElement>('input[type="radio"]')?.focus();
  };
  const pick = (questionId: string, choiceId: string) => {
    dispatch({ type: "answer", questionId, choiceId });
    if (question?.kind === "mcq") {
      noteAnswer(questionId, Number(choiceId), "exam", clock.times.questions[questionId] ?? 0);
      const correct = choiceId === question.answer ? 1 : 0;
      onResult?.({ questionId, kind: "mcq", correct, total: 1 });
    }
  };
  const respond = useCallback(
    (questionId: string, changes: ResponseChanges) =>
      dispatch({ type: "respond", questionId, changes }),
    [],
  );
  const reveal = (questionId: string) => {
    if (questionId in session.revealed) return;
    dispatch({ type: "reveal", questionId });
    const responses = session.responses[questionId];
    // Reading the answer first, with nothing tried, is no result.
    if (responses && question?.kind === "tbs") {
      // The home page's samples are not part of practice.
      if (!preview) {
        const spent = clock.times.questions[questionId] ?? 0;
        noteSimulation(questionId, responses, "exam", spent);
      }
      onResult?.({ questionId, kind: "tbs", ...scoreSimulation(question, responses) });
    }
  };

  // Only the windows that can show are counted, the tools and this question's
  // exhibits, so that every window stays under the Overview.
  const shown = stack.filter(
    (key) => !key.startsWith("exhibit ") || key.startsWith(exhibitKey(item.id, "")),
  );
  const zIndex = (key: WindowKey) => {
    const index = shown.indexOf(key);
    return WINDOW_Z + (index < 0 ? shown.length : index);
  };

  // Opening another tool, or going to the study view, closes the Overview in the
  // book's look, whose bar stays in reach over it.
  const toggleCalculator = () => {
    setOverviewOpen(false);
    setCalculatorOpen((open) => !open);
    raise(["calculator"]);
  };
  const toggleSpreadsheet = () => {
    setOverviewOpen(false);
    setSpreadsheet((now) => (now === "open" ? "closed" : "open"));
    raise(["spreadsheet"]);
  };
  const toggleHelp = () => {
    setOverviewOpen(false);
    setHelpOpen((open) => !open);
    raise(["help"]);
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
            className={`exam-reminder${hasReminder(item.id) ? " exam-reminder--set" : ""}`}
            aria-pressed={hasReminder(item.id)}
            onClick={() => dispatch({ type: "toggleReminder", questionId: item.id })}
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

  const retryLabel =
    question?.kind === "tbs"
      ? "Start Over"
      : selected === question?.answer
        ? "Reset Question"
        : "Try Again";
  const retry = answered && (
    <button type="button" className="exam-button exam-card__retry" onClick={tryAgain}>
      {retryLabel}
    </button>
  );

  const top = bookLook ? null : (
    <>
      <HeaderRibbon
        title={exam.title}
        // As in the exam, Close leaves at once, without asking.
        actions={preview ? null : { settings, onSwitchView, onClose }}
      />
      <Toolbar
        timer={<ToolbarTimer clock={clock} exam={exam} item={item} />}
        calculatorOpen={calculatorOpen}
        spreadsheetOpen={spreadsheetOpen}
        overviewOpen={overviewOpen}
        helpOpen={helpOpen}
        onToggleCalculator={toggleCalculator}
        onToggleSpreadsheet={toggleSpreadsheet}
        hasSpreadsheet={hasSpreadsheet}
        onOpenOverview={() => setOverviewOpen(true)}
        onToggleHelp={toggleHelp}
        hasAskAi={!preview}
      />
    </>
  );

  // A page has one main part, and a preview is only in it.
  const Main = preview ? "div" : "main";

  // The frame is the room the exam has under the bar and beside the Ask AI
  // panel (screen.ts).
  return (
    <div className={`exam-screen${preview ? " exam-screen--preview" : ""}`} hidden={!visible}>
      {bookLook && (
        <Bar
          title={exam.title}
          tools={{
            calculator: hasTool("calculator")
              ? { pressed: calculatorOpen, onClick: toggleCalculator }
              : null,
            spreadsheet: hasSpreadsheet
              ? { pressed: spreadsheetOpen, onClick: toggleSpreadsheet }
              : null,
            overview: hasTool("overview")
              ? { pressed: overviewOpen, onClick: () => setOverviewOpen((open) => !open) }
              : null,
            help: hasTool("help") ? { pressed: helpOpen, onClick: toggleHelp } : null,
          }}
          settings={settings}
          onSwitchView={() => {
            setOverviewOpen(false);
            onSwitchView();
          }}
          onClose={onClose}
        />
      )}
      <div ref={examFrame} className="exam-frame">
        <div
          ref={shell}
          className={`exam${bookLook ? " exam--book" : ""}${calculatorOpen ? " exam--calculator" : ""}`}
        >
          {top}

          <Main className={`exam-items${item.kind === "tbs" ? " exam-items--tbs" : ""}`}>
            <ItemPager
              items={exam.items}
              itemIndex={session.itemIndex}
              isAttempted={isAttempted}
              hasReminder={hasReminder}
              onGoTo={goTo}
              bookLook={bookLook}
            />
            <section
              ref={card}
              className={`exam-card${item.kind === "tbs" ? " exam-card--tbs" : ""}`}
              aria-label={`Question ${session.itemIndex + 1}`}
            >
              {bookLook ? (
                <CardHead
                  number={session.itemIndex + 1}
                  total={exam.items.length}
                  reminder={hasReminder(item.id)}
                  onToggleReminder={() => dispatch({ type: "toggleReminder", questionId: item.id })}
                  timer={<CardTimer clock={clock} exam={exam} item={item} />}
                />
              ) : (
                <div className="exam-card__nav">{itemArrows("top")}</div>
              )}
              {visited.map((id) => {
                const task = questionOf(id);
                return (
                  task?.kind === "tbs" && (
                    <SimulationItem
                      // Starting over clears its windows and highlights too.
                      key={`${id} ${session.restarts[id] ?? 0}`}
                      question={task}
                      active={id === item.id}
                      responses={session.responses[id]}
                      onRespond={respond}
                      exhibitZ={(exhibitId) => zIndex(exhibitKey(id, exhibitId))}
                      onRaiseExhibits={(exhibitIds) =>
                        raise(exhibitIds.map((exhibitId) => exhibitKey(id, exhibitId)))
                      }
                      onReveal={reveal}
                      preview={preview}
                      footer={
                        bookLook ? null : (
                          <>
                            {itemArrows("bottom")}
                            {retry}
                          </>
                        )
                      }
                    />
                  )
                );
              })}
              {question?.kind !== "tbs" && (
                <>
                  {/* Keyed, so that each question opens scrolled to its top. */}
                  <div key={item.id} className="exam-card__body">
                    {question ? (
                      <McqItem
                        question={question}
                        attachment={attachmentOf(question, session.itemIndex + 1)}
                        selected={selected}
                        onSelect={(choiceId) => pick(item.id, choiceId)}
                      />
                    ) : (
                      <p className="exam-card__loading" role="status">
                        {props.failed ? "This question could not be loaded. Try reloading the page." : "Loading"}
                      </p>
                    )}
                  </div>
                  {!bookLook && (
                    <div className="exam-card__footer">
                      {itemArrows("bottom")}
                      {retry}
                    </div>
                  )}
                </>
              )}
              {bookLook && (
                <CardFoot
                  onPrevious={session.itemIndex > 0 ? () => goTo(session.itemIndex - 1) : null}
                  onNext={session.itemIndex < lastIndex ? () => goTo(session.itemIndex + 1) : null}
                  // The labels are the CPA exam look's too, which sets them in capitals.
                  retry={
                    answered
                      ? { label: retryLabel[0] + retryLabel.slice(1).toLowerCase(), onClick: tryAgain }
                      : null
                  }
                />
              )}
            </section>
          </Main>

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
                  front={shown[shown.length - 1] === "spreadsheet"}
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
              items={exam.items}
              itemIndex={session.itemIndex}
              isAttempted={isAttempted}
              hasReminder={hasReminder}
              onGoTo={goTo}
              onClose={() => setOverviewOpen(false)}
              bookLook={bookLook}
            />
          )}
        </div>
      </div>
      <Settings
        open={visible && settingsOpen}
        onClose={() => setSettingsOpen(false)}
        gear={gear}
      />
    </div>
  );
}
