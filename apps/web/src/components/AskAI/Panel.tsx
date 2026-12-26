import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { useLocation } from "@docusaurus/router";
import { Drawer } from "@base-ui/react/drawer";
import {
  ArrowLeftToLine,
  ArrowRightToLine,
  ArrowUp,
  BookOpen,
  Check,
  Copy,
  ArrowRight,
  Layers,
  LogIn,
  Quote,
  ScrollText,
  Sparkles,
  Square,
  SquarePen,
  ThumbsDown,
  ThumbsUp,
  Undo2,
  UserPlus,
  X,
} from "lucide-react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import InfoTip from "@site/src/components/InfoTip";
import Answer from "./Answer";
import { holdReadingPlace } from "./keepPlace";
import { band } from "./page";
import { SHEET_FULL, SHEET_HALF, setHalfSheet, type SheetHeight } from "./sheet";
import { getAskSide, setAskSide, useAskSide, useAskSideFixed } from "./side";
import { useAskScreenKind, useIsExam } from "./screen";
import { resetAskWidth, setAskWidth, widthLimits } from "./width";
import { focusToggle } from "./Toggle";
import {
  FIRST_PRESETS,
  flashcardPresets,
  presetsFor,
  SIMULATION_PRESETS,
  type AnyPreset,
} from "@cpabear/core/ask-ai/presets";
import { cardChapter } from "@cpabear/core/flashcards/address";
import { FEEDBACK_REASONS, LIMITS } from "@cpabear/core/ask-ai/protocol";
import {
  ASK_AI_NAME,
  ask,
  askAfterSignIn,
  askPreset,
  currentView,
  closeAskAI,
  closeFeedback,
  dismissNotice,
  guestAnswersLeft,
  newChat,
  openAskAI,
  rate,
  removeContext,
  removeQuote,
  restoreContext,
  setDraft,
  goToSignIn,
  stop,
  updateTarget,
  useAskAI,
  usedKey,
  workOn,
  type AskState,
  type AssistantMessage,
  type QuestionAttachment,
  type UserMessage,
} from "./store";
import styles from "./panel.module.css";

// The Ask AI panel. On desktop it sits along the right edge, or the left if
// the reader moves it there (side.ts), below the navbar, and custom.css hides
// the table of contents to make room (see the data-ask-ai-panel attribute in
// Root.tsx). In the exam view it is the window's full height, with the exam
// beside it. On phones it is a bottom sheet with two heights (sheet.ts). All
// hold the same chat.

/** Where the panel is a bottom sheet. The exam's screen needs more room than a
 *  chapter beside the panel, so there it is one on small windows and upright
 *  tablets too. Both widths are repeated in custom.css. */
const SHEET = { page: "(max-width: 996px)", exam: "(max-width: 1079px)" };

// A polar bear gazing into a crystal ball (static/img/ask-ai), a 3D render
// in the style of the home page's bears, under the intro before the first
// question.
function IntroBear() {
  const src = useBaseUrl("/img/ask-ai/bear-crystal-ball.webp");
  return <img src={src} alt="" width={194} height={256} />;
}

function useMedia(media: string): boolean {
  return useSyncExternalStore(
    (listener) => {
      const query = window.matchMedia(media);
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => window.matchMedia(media).matches,
    () => false,
  );
}

export default function Panel(): React.JSX.Element {
  const exam = useIsExam();
  const phone = useMedia(exam ? SHEET.exam : SHEET.page);
  const { open } = useAskAI();
  if (phone) return <Sheet open={open} />;
  // In the body, since the exam view hides the site, which the rest of Ask AI
  // is part of.
  return createPortal(<Aside open={open} exam={exam} />, document.body);
}

/* Desktop */

function Aside({ open, exam }: { open: boolean; exam: boolean }): React.JSX.Element {
  const side = useAskSide();
  // The panel starts where the navbar ends, which moves while the
  // announcement bar above it scrolls away and when it is closed, and as
  // the navbar slides away and back with scrolling. The position goes on
  // <html> as --ask-ai-top, so the folded docs sidebar
  // (src/theme/DocRoot/Layout/Sidebar) hangs from the same line.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    // If the navbar's slide is skipped, it jumps instead: its class changes.
    const navbarClass = new MutationObserver(() => place());
    let watched: Element | null = null;
    const measure = () => {
      // Look the navbar up each time: a page change can replace it.
      const navbar = document.querySelector<HTMLElement>(".navbar");
      if (!navbar) return;
      if (navbar !== watched) {
        navbarClass.disconnect();
        navbarClass.observe(navbar, { attributeFilter: ["class"] });
        watched = navbar;
      }
      const bottom = Math.max(0, navbar.getBoundingClientRect().bottom);
      root.style.setProperty("--ask-ai-top", `${bottom}px`);
    };
    let frame = 0;
    const place = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    // While the navbar slides (a transform transition), follow it frame by
    // frame. The panel sits under the navbar, so it never shows a gap.
    let sliding = 0;
    const follow = () => {
      measure();
      sliding = requestAnimationFrame(follow);
    };
    const onSlide = (event: TransitionEvent) => {
      const target = event.target as Element | null;
      if (event.propertyName !== "transform" || !target?.classList?.contains("navbar")) return;
      cancelAnimationFrame(sliding);
      if (event.type === "transitionrun") sliding = requestAnimationFrame(follow);
      else place();
    };
    place();
    // The window's size, and the page's height, which changes when the
    // announcement bar is closed.
    const observer = new ResizeObserver(place);
    observer.observe(document.body);
    const page = document.getElementById("__docusaurus");
    if (page) observer.observe(page);
    window.addEventListener("scroll", place, { passive: true });
    for (const type of ["transitionrun", "transitionend", "transitioncancel"] as const) {
      document.addEventListener(type, onSlide, true);
    }
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(sliding);
      observer.disconnect();
      navbarClass.disconnect();
      window.removeEventListener("scroll", place);
      for (const type of ["transitionrun", "transitionend", "transitioncancel"] as const) {
        document.removeEventListener(type, onSlide, true);
      }
      root.style.removeProperty("--ask-ai-top");
    };
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    closeFromPanel();
  };

  return (
    <aside
      id="ask-ai-panel"
      className={styles.aside}
      aria-label={ASK_AI_NAME}
      hidden={!open}
      data-side={side}
      data-exam={exam ? "" : undefined}
      onKeyDown={onKeyDown}
    >
      {open ? <Resizer /> : null}
      <Chat phone={false} />
    </aside>
  );
}

/** How far an arrow key moves the panel's edge, in pixels; with Shift, four
 *  times as far. */
const KEY_STEP = 16;

/**
 * The handle along the panel's inner edge, the left one while the panel is on
 * the right: drag it to make the panel wider
 * or narrower, double-click it to go back to the default width (width.ts).
 * With the keyboard it is a separator: the left and right arrows move it,
 * Home and End go to the narrowest and widest. While the panel's width
 * changes, the chapter's text wraps again, and the reader's place holds
 * still (holdReadingPlace).
 */
function Resizer(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [limits, setLimits] = useState<{ min: number; max: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  // The width the panel has, and the limits, for the separator's value.
  const measure = () => {
    const aside = ref.current?.parentElement;
    if (!aside) return;
    setWidth(Math.round(aside.getBoundingClientRect().width));
    const next = widthLimits();
    setLimits({ min: Math.round(next.min), max: Math.round(next.max) });
  };
  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // The folded sidebar follows the panel's edge.
  const changed = () => {
    window.dispatchEvent(new Event("ask-ai-view"));
    measure();
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const handle = event.currentTarget;
    const aside = handle.parentElement;
    if (!aside) return;
    event.preventDefault();
    handle.setPointerCapture(event.pointerId);
    const startX = event.clientX;
    // The panel grows toward the page: to the left from the right side of the
    // window, and to the right from the left.
    const outward = getAskSide() === "right" ? -1 : 1;
    const startWidth = aside.getBoundingClientRect().width;
    let last = startWidth;
    let frame = 0;
    const root = document.documentElement;
    root.setAttribute("data-ask-ai-resizing", "");
    setDragging(true);
    const finish = holdReadingPlace({ untilDone: true });
    const onMove = (move: PointerEvent) => {
      const wanted = startWidth + outward * (move.clientX - startX);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        last = setAskWidth(wanted);
        changed();
      });
    };
    const onEnd = () => {
      cancelAnimationFrame(frame);
      handle.removeEventListener("pointermove", onMove);
      handle.removeEventListener("pointerup", onEnd);
      handle.removeEventListener("pointercancel", onEnd);
      handle.removeEventListener("lostpointercapture", onEnd);
      root.removeAttribute("data-ask-ai-resizing");
      setDragging(false);
      if (Math.round(last) !== Math.round(startWidth)) setAskWidth(last, true);
      finish();
      changed();
    };
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", onEnd);
    handle.addEventListener("pointercancel", onEnd);
    handle.addEventListener("lostpointercapture", onEnd);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const aside = event.currentTarget.parentElement;
    if (!aside) return;
    const now = aside.getBoundingClientRect().width;
    const step = event.shiftKey ? KEY_STEP * 4 : KEY_STEP;
    const { min, max } = widthLimits();
    const [wider, narrower] =
      getAskSide() === "right" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    const next =
      event.key === wider
        ? now + step
        : event.key === narrower
          ? now - step
          : event.key === "Home"
            ? min
            : event.key === "End"
              ? max
              : null;
    if (next === null) return;
    event.preventDefault();
    holdReadingPlace();
    setAskWidth(next, true);
    changed();
  };

  const onDoubleClick = () => {
    holdReadingPlace();
    resetAskWidth();
    changed();
  };

  return (
    <div
      ref={ref}
      className={styles.resizer}
      role="separator"
      aria-orientation="vertical"
      aria-label={`Resize ${ASK_AI_NAME}`}
      aria-controls="ask-ai-panel"
      aria-valuenow={width ?? undefined}
      aria-valuemin={limits?.min}
      aria-valuemax={limits?.max}
      title="Drag to resize. Double-click to reset."
      tabIndex={0}
      data-dragging={dragging ? "" : undefined}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      onDoubleClick={onDoubleClick}
    />
  );
}

/** Closes the desktop panel from inside it and hands keyboard focus to the
 *  toggle that shows again outside it, once the panel is gone. */
function closeFromPanel(): void {
  const focused = document.activeElement;
  const inPanel = Boolean(focused?.closest("#ask-ai-panel"));
  closeAskAI();
  if (inPanel) requestAnimationFrame(focusToggle);
}

/** Moves the panel to the other side of the window. The chapter, or the exam,
 *  takes the room it leaves. */
function SideButton(): React.JSX.Element {
  const other = useAskSide() === "right" ? "left" : "right";
  return (
    <IconButton
      label={`Move ${ASK_AI_NAME} to the ${other}`}
      onClick={() => {
        holdReadingPlace();
        setAskSide(other);
      }}
      className={styles.sideButton}
    >
      {other === "left" ? (
        <ArrowLeftToLine aria-hidden="true" />
      ) : (
        <ArrowRightToLine aria-hidden="true" />
      )}
    </IconButton>
  );
}

/* Phones */

/** A window too short for the half sheet, such as a phone's on its side. */
const SHORT = "(max-height: 500px)";

/**
 * The chat as a bottom sheet with two heights (sheet.ts). At half, the page
 * above it is not dimmed and still works, and a tap there leaves the sheet
 * open. A swipe up, the handle, or typing in the message box brings it to its
 * full height, and a swipe down back to half, then away.
 */
function Sheet({ open }: { open: boolean }): React.JSX.Element {
  const short = useMedia(SHORT);
  const [height, setHeight] = useState<SheetHeight>(SHEET_HALF);
  const half = !short && height === SHEET_HALF;
  const { question } = useAskAI();

  // It opens at half its height every time.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setHeight(SHEET_HALF);
  }
  useEffect(() => {
    if (!open || !half) return;
    setHalfSheet(true);
    return () => setHalfSheet(false);
  }, [open, half]);

  // The question it was opened from stays in view above it.
  const from = question?.id;
  useEffect(() => {
    if (!open || !from) return;
    const root = document.getElementById(from);
    if (!root?.dataset.question) return;
    const { from: top, to: bottom } = band();
    const at = root.getBoundingClientRect().top;
    if (at > bottom - 0.4 * (bottom - top)) window.scrollBy({ top: at - top - 16 });
  }, [open, from]);

  return (
    <Drawer.Root
      open={open}
      onOpenChange={(next) => (next ? openAskAI({ focus: false }) : closeAskAI())}
      modal={!half}
      disablePointerDismissal={half}
      snapPoints={short ? undefined : [SHEET_HALF, SHEET_FULL]}
      snapPoint={short ? undefined : height}
      // Null while a swipe closes it.
      onSnapPointChange={(next) => next && setHeight(next as SheetHeight)}
    >
      <Drawer.Portal>
        <Drawer.Backdrop className={styles.backdrop} data-half={half ? "" : undefined} />
        <Drawer.Viewport className={styles.viewport} data-half={half ? "" : undefined}>
          <Drawer.Popup
            className={styles.sheet}
            id="ask-ai-panel"
            onFocus={(event) => {
              if (event.target instanceof HTMLTextAreaElement) setHeight(SHEET_FULL);
            }}
          >
            {short ? (
              <div className={styles.handle} aria-hidden="true" />
            ) : (
              <button
                type="button"
                className={clsx(styles.handle, styles.handleButton)}
                aria-label={half ? `Make ${ASK_AI_NAME} taller` : `Make ${ASK_AI_NAME} shorter`}
                aria-expanded={!half}
                onClick={() => setHeight(half ? SHEET_FULL : SHEET_HALF)}
              />
            )}
            <Drawer.Content className={styles.sheetContent}>
              <Chat phone />
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

/* The chat */

function IconButton({
  label,
  onClick,
  disabled,
  pressed,
  className,
  buttonRef,
  children,
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  pressed?: boolean;
  className?: string;
  buttonRef?: Ref<HTMLButtonElement>;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <button
      ref={buttonRef}
      type="button"
      className={clsx(styles.iconButton, className)}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Chat({ phone }: { phone: boolean }): React.JSX.Element {
  const s = useAskAI();
  const sideFixed = useAskSideFixed();
  const Title = phone ? Drawer.Title : "h2";
  const empty = s.messages.length === 0 && !s.question && s.quotes.length === 0;
  const available = Boolean(s.status?.available);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // On desktop, focus moves into the panel when it opens from a toggle in
  // the navbar or the corner: to the message box when there is one
  // (Composer, a child, does that first), or else to the panel's own
  // toggle.
  useEffect(() => {
    if (phone || !s.open) return;
    const active = document.activeElement;
    if (!active || active === document.body || active.matches("[data-ask-ai-toggle]")) {
      toggleRef.current?.focus();
    }
  }, [phone, s.open, s.focusRequest]);

  const hat = useBaseUrl("/img/ask-ai/hat.webp");
  return (
    <div className={styles.chat}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <Title className={styles.title}>
            <img className={styles.titleHat} src={hat} alt="" width={64} height={60} />
            {ASK_AI_NAME}
          </Title>
          <AboutAnswers />
        </div>
        <div className={styles.headerActions}>
          {phone || sideFixed ? null : <SideButton />}
          {available ? (
            <IconButton
              label="New chat"
              onClick={newChat}
              disabled={empty}
              className={styles.newChat}
            >
              <SquarePen aria-hidden="true" />
            </IconButton>
          ) : null}
          {/* Closes the panel: lucide's X, so it does not repeat the
              navbar's toggle beside it. */}
          {phone ? (
            <Drawer.Close
              className={clsx(styles.iconButton, styles.toggle)}
              aria-label={`Close ${ASK_AI_NAME}`}
              title={`Close ${ASK_AI_NAME}`}
            >
              <X aria-hidden="true" />
            </Drawer.Close>
          ) : (
            <IconButton
              label={`Close ${ASK_AI_NAME}`}
              onClick={closeFromPanel}
              className={styles.toggle}
              buttonRef={toggleRef}
            >
              <X aria-hidden="true" />
            </IconButton>
          )}
        </div>
      </header>
      <Body state={s} phone={phone} />
    </div>
  );
}

/**
 * The info button beside the panel's name. Its popover says that answers can
 * be wrong and that some were saved ahead of time: it opens on hover with a
 * mouse, and on a click or tap.
 */
function AboutAnswers(): React.JSX.Element {
  return (
    <InfoTip label={`About ${ASK_AI_NAME}'s answers`}>
      Answers can be wrong. Check them against the chapter. Suggested questions
      may show a saved answer, written by AI ahead of time.
    </InfoTip>
  );
}

function Body({ state, phone }: { state: AskState; phone: boolean }): React.JSX.Element {
  if (!state.status) {
    return (
      <div className={styles.center}>
        {state.statusState === "error" ? (
          <p className={styles.quiet}>
            {ASK_AI_NAME} is not available right now. Try again later.
          </p>
        ) : (
          <p className={clsx(styles.quiet, styles.thinking)}>Loading</p>
        )}
      </div>
    );
  }
  if (!state.status.available) {
    return (
      <div className={styles.center}>
        <p className={styles.quiet}>
          {ASK_AI_NAME} is not available right now. Try again later.
        </p>
      </div>
    );
  }
  // A reader who is not signed in can read the saved answers to suggested
  // questions (store.ts), and signs in to ask anything else.
  return <Conversation state={state} phone={phone} guest={!state.status.user} />;
}

/* Suggested questions */

/** The icon beside a question's label: a practice question's, or a
 *  flashcard's. */
function QuestionIcon({ id }: { id: string | null | undefined }): React.JSX.Element {
  const Icon = id && cardChapter(id) ? Layers : ScrollText;
  return <Icon aria-hidden="true" />;
}

/** A question as a sentence names it: its label, or a flashcard's title in
 *  quotation marks. */
function nameOf({ kind, label }: QuestionAttachment): string {
  return kind === "flashcard" ? `"${label}"` : label;
}

/** The presets for a question: multiple-choice questions, simulations, and
 *  flashcards have them. */
function presetsOf(question: QuestionAttachment | null): AnyPreset[] {
  switch (question?.kind) {
    case "multiple-choice":
      return presetsFor({ question: question.id, calculation: question.calculation ?? false });
    case "simulation":
      return SIMULATION_PRESETS;
    case "flashcard":
      return flashcardPresets(question.calculation ?? false);
    default:
      return [];
  }
}

/** Whether only a live answer can answer a question's presets, as with a
 *  simulation or a flashcard with no saved answers, so a reader who is not
 *  signed in signs in to ask one. */
function isLiveOnly(state: AskState, question: QuestionAttachment): boolean {
  return state.unsaved.includes(question.id);
}

/** Whether some of a question's presets are not asked yet. */
function presetsLeft(state: AskState, question: QuestionAttachment): boolean {
  return presetsOf(question).some(
    (preset) => !state.used.includes(usedKey(question.id, preset.id)),
  );
}

/** A suggested question: a preset about a question, or a follow-up the
 *  model wrote. */
type Suggestion = { key: string; label: string; presetId?: string };

const asPreset =
  (question: QuestionAttachment) =>
  (preset: AnyPreset): Suggestion => ({
    key: usedKey(question.id, preset.id),
    label: preset.label,
    presetId: preset.id,
  });

function Suggestions({
  items,
  question = null,
  used = [],
  disabled,
  caption,
  signIn = false,
}: {
  items: Suggestion[];
  /** The question the presets in `items` are about. */
  question?: QuestionAttachment | null;
  used?: string[];
  disabled: boolean;
  /** Names the question the presets are about, in the heading above them. */
  caption?: string;
  /** For a reader who is not signed in: questions only a live answer can
   *  answer, which go to sign-in, kept in the message box for after. */
  signIn?: boolean;
}): React.JSX.Element | null {
  const headingId = useId();
  if (items.length === 0) return null;
  return (
    <div>
      {/* A small heading says these are suggested questions, and names the
          question they are about when it is not the chat's own. */}
      <p className={styles.suggestionsHeading} id={headingId}>
        {caption ? <QuestionIcon id={question?.id} /> : <Sparkles aria-hidden="true" />}
        {caption ? `Suggested questions about ${caption}` : "Suggested questions"}
      </p>
      {signIn ? (
        <p className={styles.suggestionsFor}>
          <LogIn aria-hidden="true" />
          Sign in to ask one of these
        </p>
      ) : null}
      <ul className={styles.suggestions} aria-labelledby={headingId}>
        {items.map((item) => {
          const done = used.includes(item.key);
          return (
            <li key={item.key}>
              <button
                type="button"
                className={styles.suggestion}
                disabled={disabled || done}
                data-used={done ? "" : undefined}
                title={done ? "Asked" : undefined}
                onClick={() =>
                  signIn
                    ? askAfterSignIn(item.label)
                    : item.presetId && question
                      ? askPreset(item.presetId, question)
                      : void ask({ text: item.label, suggested: true })
                }
              >
                {done ? (
                  <ArrowRight className={styles.suggestionIcon} role="img" aria-label="Asked:" />
                ) : (
                  <ArrowRight className={styles.suggestionIcon} aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * What to ask next, under the latest answer. Suggestions belong to the
 * practice question the reader is on (state.target), so they follow the
 * reader: scrolled well away from the question an answer was about, its
 * suggestions go, and they come back, with what was asked, when the reader
 * returns. On the same question: after a preset, its other presets, with
 * the asked ones marked as done; after the reader's own question, or once
 * every preset is asked, the three follow-ups the model wrote. On another
 * question with presets: that question's, under its label.
 */
function FollowUps({
  state,
  guest,
}: {
  state: AskState;
  guest: boolean;
}): React.JSX.Element | null {
  const count = state.messages.length;
  const answer = state.messages[count - 1];
  const asked = state.messages[count - 2];
  if (state.busy || answer?.role !== "assistant" || answer.state !== "done") return null;
  if (asked?.role !== "user") return null;

  const target = state.target;
  const about = asked.about;
  // The reader moved on to another question.
  if (target && target.id !== about) {
    if (!presetsLeft(state, target)) return null;
    return (
      <div className={styles.followUps}>
        <Suggestions
          items={presetsOf(target).map(asPreset(target))}
          question={target}
          used={state.used}
          disabled={state.busy}
          caption={nameOf(target)}
          signIn={guest && isLiveOnly(state, target)}
        />
      </div>
    );
  }
  // The question the answer was about is off screen, for now.
  if (about && !target) return null;

  if (target && asked.presetId && presetsLeft(state, target)) {
    return (
      <div className={styles.followUps}>
        <Suggestions
          items={presetsOf(target).map(asPreset(target))}
          question={target}
          used={state.used}
          disabled={state.busy}
          signIn={guest && isLiveOnly(state, target)}
        />
      </div>
    );
  }
  if (answer.followups.length === 0) return null;
  // Not signed in, the model's follow-ups lead to signing in.
  return (
    <div className={styles.followUps}>
      <Suggestions
        items={answer.followups.map((text) => ({ key: text, label: text }))}
        used={state.used}
        disabled={state.busy}
        signIn={guest}
      />
    </div>
  );
}

/* Where the reader is */

/** What the reader is most likely looking at (page.ts): a practice
 *  question, a section, or the chapter's opening. */
type Reading = {
  kind: "question" | "section";
  id: string | null;
  label: string;
  /** On a flashcard, whether it is turned over, so that the panel follows it:
   *  what it says over the suggested questions depends on it. */
  turned?: boolean;
};

/** What Ask AI will read with the next message, kept up to date as the
 *  reader scrolls, answers questions, and moves between pages. */
function useReading(): Reading | null {
  const location = useLocation();
  const { open } = useAskAI();
  const [reading, setReading] = useState<Reading | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const view = currentView();
        const { answerShown } = view?.focus?.id ? workOn(view.focus.id) : {};
        const next: Reading | null =
          view?.focus && view.focusLabel
            ? {
                kind: view.focus.kind,
                id: view.focus.id,
                label: view.focusLabel,
                turned: answerShown,
              }
            : null;
        setReading((previous) =>
          previous?.label === next?.label &&
          previous?.id === next?.id &&
          previous?.turned === next?.turned
            ? previous
            : next,
        );
        updateTarget(view);
      });
    };
    update();
    // The new page renders just after the location changes.
    const timer = window.setTimeout(update, 150);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("ask-ai-view", update);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("ask-ai-view", update);
    };
  }, [location.pathname, open]);
  return reading;
}

/* The conversation */

function Conversation({
  state,
  phone,
  guest,
}: {
  state: AskState;
  phone: boolean;
  /** Not signed in: suggested questions with saved answers, and a way to
   *  sign in in place of the message box. */
  guest: boolean;
}): React.JSX.Element {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stick = useRef(false);
  const reading = useReading();
  const screen = useAskScreenKind();
  const count = state.messages.length;
  const target = state.target;
  // A new chat starts with the presets for the question the reader is on,
  // unless they have highlighted text to ask about.
  const presets =
    target && state.quotes.length === 0 ? presetsOf(target).slice(0, FIRST_PRESETS) : [];

  // On a card that is face up, a line says that their answers give it away.
  const faceUp = target?.kind === "flashcard" && !workOn(target.id).answerShown;

  // The view stays at the end until the reader scrolls up, and returns to it
  // when they scroll back down. Only scrolling up lets go: by the time a
  // scroll event arrives, more of the conversation may have appeared below,
  // such as the suggested questions under a finished answer, and that gap
  // is not the reader's doing.
  const lastTop = useRef(0);
  const shown = useRef(state.chat);
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    if (count === 0) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 48) stick.current = true;
    else if (el.scrollTop < lastTop.current - 1) stick.current = false;
    lastTop.current = el.scrollTop;
  };

  // The end of the conversation, for the effects below. In the phone's half
  // sheet an answer is longer than the view, and following it to its end
  // would leave the reader at its last lines. There the view follows it only
  // until the question reaches the top, and never moves back up.
  const toEnd = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (!phone) {
      el.scrollTop = el.scrollHeight;
      return;
    }
    const asked = [...el.querySelectorAll<HTMLElement>("[data-asked]")].pop();
    const top = asked
      ? asked.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 8
      : el.scrollHeight;
    el.scrollTop = Math.max(el.scrollTop, Math.min(top, el.scrollHeight));
  }, [phone]);

  // A new question scrolls to the bottom; an answer coming in keeps the
  // view at the bottom only if the reader has not scrolled up to read.
  const last = state.messages[count - 1];
  useLayoutEffect(() => {
    // Another question's chat, which has nothing to do with where the reader
    // was in the last one.
    if (shown.current !== state.chat && scrollRef.current) scrollRef.current.scrollTop = 0;
    shown.current = state.chat;
    stick.current = count > 0;
  }, [count, state.chat]);
  useLayoutEffect(() => {
    if (stick.current) toEnd();
  }, [toEnd, count, state.chat, last?.role === "assistant" ? last.text : null, state.notice]);
  // Anything else that makes the conversation taller while the reader is at
  // its end keeps the end in view too: the buttons under a finished answer,
  // the suggested questions after it, and math or a table that lays out late.
  const intro = count === 0;
  useEffect(() => {
    const el = scrollRef.current;
    const content = el?.firstElementChild;
    if (!el || !content || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      if (stick.current) toEnd();
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [intro, toEnd]);

  return (
    <>
      <div className={styles.scroll} ref={scrollRef} onScroll={onScroll}>
        {count === 0 ? (
          <div className={styles.intro}>
            <p className={styles.lead}>
              {!guest && screen ? (
                <>
                  Ask about the {screen === "exam" ? "question" : "card"} on your
                  screen, or anything else in the book.
                </>
              ) : !guest ? (
                <>
                  Ask about anything in the book. {ASK_AI_NAME} reads what is on
                  your screen, practice questions included, so you can ask about
                  "this table" or "question 3".
                </>
              ) : target?.kind === "flashcard" && isLiveOnly(state, target) ? (
                <>
                  {ASK_AI_NAME} can explain a card in more detail, work through
                  an example, and tell you why it matters.
                </>
              ) : target && isLiveOnly(state, target) ? (
                <>
                  {ASK_AI_NAME} can explain what a simulation is about, work
                  through it with you, and check your responses.
                </>
              ) : target ? (
                <>Pick a question to read {ASK_AI_NAME}'s answer. No account needed.</>
              ) : (
                <>
                  {ASK_AI_NAME} answers questions about the book, reading what is
                  on your screen. On a multiple-choice question or a
                  simulation, you can read its answers to the suggested
                  questions without an account.
                </>
              )}
              {faceUp ? (
                <> Answers to the questions below give away the back of the card.</>
              ) : null}
            </p>
            {target ? (
              <Suggestions
                items={presets.map(asPreset(target))}
                question={target}
                disabled={state.busy}
                caption={nameOf(target)}
                signIn={guest && isLiveOnly(state, target)}
              />
            ) : null}
            <div className={styles.introArt} aria-hidden="true">
              <IntroBear />
            </div>
          </div>
        ) : (
          <div className={styles.messages}>
            {state.messages.map((message) =>
              message.role === "user" ? (
                <UserBubble key={message.key} message={message} />
              ) : (
                <AnswerBlock key={message.key} message={message} phone={phone} guest={guest} />
              ),
            )}
            <FollowUps state={state} guest={guest} />
          </div>
        )}
      </div>
      {guest ? (
        <GuestBar state={state} />
      ) : (
        <Composer state={state} phone={phone} reading={reading} />
      )}
    </>
  );
}

function UserBubble({ message }: { message: UserMessage }): React.JSX.Element {
  return (
    <div className={styles.userTurn} data-asked="">
      {message.question ? (
        <span className={styles.attachmentLabel}>
          <QuestionIcon id={message.question.id} />
          {message.question.label}
        </span>
      ) : null}
      {/* Where the reader was, when that changed since their last message. */}
      {message.whereText ? (
        <span className={styles.attachmentLabel} title="What you were reading">
          {message.where?.kind === "question" ? (
            <QuestionIcon id={message.about} />
          ) : (
            <BookOpen aria-hidden="true" />
          )}
          {message.whereText}
        </span>
      ) : null}
      {message.quotes.map((quote) => (
        <blockquote key={quote.key} className={styles.sentQuote}>
          {quote.text}
        </blockquote>
      ))}
      <div className={styles.userText}>{message.text}</div>
    </div>
  );
}

function AnswerBlock({
  message,
  phone,
  guest,
}: {
  message: AssistantMessage;
  phone: boolean;
  guest: boolean;
}): React.JSX.Element {
  // A link from the exam opens a tab of its own, so that it does not end the
  // test, as the links in the exam's explanations do.
  const exam = useIsExam();
  return (
    <div className={styles.answerTurn}>
      {message.state === "thinking" ? (
        <p className={clsx(styles.quiet, styles.thinking)}>Thinking</p>
      ) : message.text ? (
        <Answer
          text={message.text}
          streaming={message.state === "streaming"}
          marks={message.marks}
          onNavigate={phone && !exam ? () => closeAskAI() : undefined}
          newTab={exam}
        />
      ) : null}
      {message.state === "stopped" ? <p className={styles.quiet}>Stopped.</p> : null}
      {message.state === "refusal" ? (
        <p className={styles.quiet}>
          {ASK_AI_NAME} can't help with that one. Try a question about the
          book's topics.
        </p>
      ) : null}
      {message.state === "error" ? <p className={styles.error}>{message.error}</p> : null}
      {(message.id || message.saved) && (message.state === "done" || message.state === "stopped") ? (
        <AnswerActions message={message} canRate={!guest} />
      ) : null}
    </div>
  );
}

/** Copying an answer, and rating it, which needs an account. */
function AnswerActions({
  message,
  canRate,
}: {
  message: AssistantMessage;
  canRate: boolean;
}): React.JSX.Element {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: nothing to do.
    }
  };
  return (
    <>
      <div className={styles.actions}>
        <IconButton label={copied ? "Copied" : "Copy answer"} onClick={() => void copy()}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </IconButton>
        {canRate ? (
          <>
            <IconButton
              label="Good answer"
              pressed={message.rating === 1}
              className={message.rating === 1 ? styles.rated : undefined}
              onClick={() => void rate(message.key, message.rating === 1 ? 0 : 1)}
            >
              <ThumbsUp aria-hidden="true" />
            </IconButton>
            <IconButton
              label="Bad answer"
              pressed={message.rating === -1}
              className={message.rating === -1 ? styles.rated : undefined}
              onClick={() => void rate(message.key, message.rating === -1 ? 0 : -1)}
            >
              <ThumbsDown aria-hidden="true" />
            </IconButton>
          </>
        ) : null}
      </div>
      {message.feedback === "asking" ? <FeedbackForm message={message} /> : null}
      {message.feedback === "sent" ? (
        <p className={styles.quiet}>Thanks for the feedback.</p>
      ) : null}
    </>
  );
}

function FeedbackForm({ message }: { message: AssistantMessage }): React.JSX.Element {
  const [reason, setReason] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const ready = Boolean(reason || comment.trim());
  const send = () => {
    if (!ready) return;
    void rate(message.key, -1, {
      reason: reason ?? undefined,
      comment: comment.trim() || undefined,
    });
  };
  return (
    <div className={styles.feedback}>
      <div className={styles.feedbackHeader}>
        <p className={styles.feedbackPrompt} id={`feedback-${message.key}`}>
          What was wrong with it?
        </p>
        <button
          type="button"
          className={styles.feedbackClose}
          aria-label="Skip"
          title="Skip"
          onClick={() => closeFeedback(message.key)}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <div className={styles.reasons} role="group" aria-labelledby={`feedback-${message.key}`}>
        {FEEDBACK_REASONS.map((item) => (
          <button
            key={item}
            type="button"
            className={styles.reason}
            aria-pressed={reason === item}
            onClick={() => setReason(reason === item ? null : item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className={styles.commentRow}>
        <input
          type="text"
          className={styles.feedbackComment}
          maxLength={LIMITS.comment}
          placeholder="Add a comment (optional)"
          aria-label="Comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              send();
            }
          }}
        />
        <button type="button" className={styles.feedbackSend} disabled={!ready} onClick={send}>
          Send
        </button>
      </div>
    </div>
  );
}

/* Attachments and the message box */

function Attachments({
  state,
  removable = true,
  reading = null,
}: {
  state: AskState;
  removable?: boolean;
  reading?: Reading | null;
}): React.JSX.Element | null {
  // The reader took the context away: say so, with a way to put it back.
  if (state.contextOff) {
    return (
      <div className={styles.attachments}>
        <span className={styles.contextOff} role="status">
          Context removed
          {removable ? (
            <button type="button" className={styles.undo} onClick={restoreContext}>
              <Undo2 aria-hidden="true" />
              Undo
            </button>
          ) : null}
        </span>
        {state.quotes.map((quote) => (
          <QuoteChip key={quote.key} quote={quote} removable={removable} />
        ))}
      </div>
    );
  }
  const question = state.question && !state.questionSent ? state.question : null;
  // The question chip already says so when the reader is on that question.
  const where = reading && reading.id !== question?.id ? reading : null;
  if (!where && !question && state.quotes.length === 0) return null;
  // Either chip's x takes the whole context away (removeContext): the
  // chat's question and what the reader is on.
  const remove = (label: string) =>
    removable ? (
      <button
        type="button"
        className={styles.chipRemove}
        aria-label={`Remove ${label} from the context`}
        title="Remove from the context"
        onClick={removeContext}
      >
        <X aria-hidden="true" />
      </button>
    ) : null;
  return (
    <div className={styles.attachments}>
      {where ? (
        <span
          className={styles.reading}
          title={`${ASK_AI_NAME} reads what is on your screen, starting with this`}
        >
          {where.kind === "question" ? (
            <QuestionIcon id={where.id} />
          ) : (
            <BookOpen aria-hidden="true" />
          )}
          <span className={styles.chipText}>{where.label}</span>
          {remove(where.label)}
        </span>
      ) : null}
      {question ? (
        <span className={styles.chip}>
          <QuestionIcon id={question.id} />
          <span className={styles.chipText}>{question.label}</span>
          {remove(question.label)}
        </span>
      ) : null}
      {state.quotes.map((quote) => (
        <QuoteChip key={quote.key} quote={quote} removable={removable} />
      ))}
    </div>
  );
}

function QuoteChip({
  quote,
  removable,
}: {
  quote: AskState["quotes"][number];
  removable: boolean;
}): React.JSX.Element {
  return (
    <span className={styles.chip} title={quote.text}>
      <Quote aria-hidden="true" />
      <span className={styles.chipText}>{quote.text}</span>
      {removable ? (
        <button
          type="button"
          className={styles.chipRemove}
          aria-label="Remove the highlighted text"
          onClick={() => removeQuote(quote.key)}
        >
          <X aria-hidden="true" />
        </button>
      ) : null}
    </span>
  );
}

function resetTime(resetsAt: string): string {
  return new Date(resetsAt).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function Composer({
  state,
  phone,
  reading,
}: {
  state: AskState;
  phone: boolean;
  reading: Reading | null;
}): React.JSX.Element {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const usage = state.status?.usage ?? null;
  // Null when signed out or with no daily limit (admins).
  const left =
    usage && usage.limit !== null ? Math.max(0, usage.limit - usage.used) : null;

  useEffect(() => {
    if (!phone && state.open) inputRef.current?.focus();
  }, [state.focusRequest, state.open, phone]);

  // The box grows with its text, up to about eight lines.
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 192)}px`;
  }, [state.draft]);

  const submit = () => {
    if (!state.busy && state.draft.trim()) void ask({ text: state.draft });
  };
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className={styles.composer}>
      {state.notice ? (
        <div className={styles.notice} role="status">
          <span>
            {state.notice.message}
            {state.notice.kind === "limit" && usage
              ? ` More questions at ${resetTime(usage.resetsAt)}.`
              : null}
          </span>
          {state.notice.kind === "too-long" || state.notice.kind === "ended" ? (
            <button type="button" className={styles.textButton} onClick={newChat}>
              New chat
            </button>
          ) : (
            <IconButton label="Dismiss" onClick={dismissNotice}>
              <X aria-hidden="true" />
            </IconButton>
          )}
        </div>
      ) : null}
      <Attachments state={state} reading={reading} />
      <div className={styles.inputBox}>
        <textarea
          ref={inputRef}
          className={styles.input}
          rows={1}
          maxLength={LIMITS.message}
          placeholder={state.messages.length ? "Ask a follow-up" : "Ask a question"}
          aria-label="Your question"
          value={state.draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          data-base-ui-swipe-ignore="y"
        />
        {state.busy ? (
          <button
            type="button"
            className={clsx(styles.send, styles.stop)}
            aria-label="Stop the answer"
            title="Stop"
            onClick={stop}
          >
            <Square aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className={styles.send}
            aria-label="Send"
            title="Send"
            disabled={!state.draft.trim() || left === 0}
            onClick={submit}
          >
            <ArrowUp aria-hidden="true" />
          </button>
        )}
      </div>
      {/* The day's count, for a reader with a daily limit. The reminder
          that answers can be wrong is in the header's info popover. */}
      {left === null ? null : (
        <p className={styles.footnote}>
          {left === 0
            ? `No questions left today. More at ${resetTime(usage!.resetsAt)}.`
            : `${left} of ${usage!.limit ?? 0} questions left today.`}
        </p>
      )}
    </div>
  );
}

/**
 * In place of the message box, for a reader who is not signed in: why to
 * sign in, the two ways to, and, once they have read a few saved answers,
 * how many are left today. A notice from the store (a question only a live
 * answer gives, or the day's last saved answer read) shows above it.
 */
function GuestBar({ state }: { state: AskState }): React.JSX.Element {
  const left = guestAnswersLeft(state);
  return (
    <div className={styles.composer}>
      {state.notice ? (
        <div className={styles.notice} role="status">
          <span>{state.notice.message}</span>
          <IconButton label="Dismiss" onClick={dismissNotice}>
            <X aria-hidden="true" />
          </IconButton>
        </div>
      ) : null}
      <p className={styles.guestLead}>
        Sign in to ask your own questions. It is free, for up to{" "}
        {state.status?.limit ?? 0} a day.
      </p>
      <div className={styles.guestLinks}>
        <button type="button" onClick={() => goToSignIn("sign-in")}>
          <LogIn aria-hidden />
          Sign in
        </button>
        <button type="button" onClick={() => goToSignIn("sign-up")}>
          <UserPlus aria-hidden />
          Create an account
        </button>
      </div>
      {state.guestPlayed > 0 ? (
        <p className={styles.footnote}>
          {left} of {LIMITS.guestAnswers} answers left today without an account.
        </p>
      ) : null}
    </div>
  );
}
