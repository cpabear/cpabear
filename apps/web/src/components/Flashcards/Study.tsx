import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useHistory, useLocation } from "@docusaurus/router";
import { Drawer } from "@base-ui/react/drawer";
import {
  ChevronLeft,
  ChevronRight,
  ListOrdered,
  PanelLeftClose,
  PanelLeftOpen,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
import type { CardText as Sides } from "@cpabear/core/flashcards/types";
import CardText, { settingOf } from "./CardText";
import { chapters } from "./data";
import Outline from "./Outline";
import Scrubber from "./Scrubber";
import { pageBottom } from "@site/src/components/AskAI/sheet";
import { ASK_AI_NAME, toggleAskAI, useAskAI } from "@site/src/components/AskAI/store";
import { noteCard } from "@site/src/components/SiteData/collect";
import { number } from "@cpabear/core/picks";
import type { StudyCard } from "@cpabear/core/flashcards/session";
import { useAskAi, useKeptTurned } from "./useAskAi";
import styles from "./study.module.css";

/**
 * One card at a time, with nothing around it: its text alone, in the middle
 * of the window. A click on the card turns it over, and another turns it
 * back. Dragging it aside, with the mouse or a finger, from the card or
 * anywhere around it, goes to the card before or after, and so do a click to
 * its left or right and the buttons in the dock under it. The dock also holds
 * the progress bar (Scrubber.tsx) and, at its left, the button that shows or
 * hides the sidebar, the outline of every card (Outline.tsx), the shuffle
 * button, and a link to the card's place in the book. On phones the outline is
 * a bottom sheet. Ask AI opens from the right end of the dock, on that side of
 * the window, and reads the card on screen (useAskAi.ts).
 *
 * Every card has its own address (packages/core/src/flashcards/session.ts), but a session is one step in
 * the browser's history: moving to a card replaces the address. So Back
 * leaves the session, and Forward returns to the card the reader left, with
 * the same side up (useTurned).
 *
 * Keys: Space or Enter turns the card, and the left and right arrows move to
 * the card before or after, except while the reader is in the Ask AI panel.
 */

/** Whether the sidebar shows, kept from one visit to the next. */
const SIDEBAR_KEY = "cpabear-flashcards-sidebar";
/** How far a card is dragged, in pixels, before letting go moves on. A quick
 *  flick, within FLICK_MS, needs less. */
const DRAG = 70;
const FLICK = 30;
const FLICK_MS = 250;
/** How long a dragged card takes to leave, in milliseconds. */
const LEAVE_MS = 150;
/** An answer that would start lower than this share of the window is scrolled
 *  up to start at the other. */
const ANSWER_LOW = 0.6;
const ANSWER_AT = 0.35;

type StudyProps = {
  order: StudyCard[];
  index: number;
  shuffled: boolean;
  /** The address of a card in this order. */
  urlOf: (card: StudyCard) => string;
  /** This card's address with the cards shuffled, or back in order. */
  shuffleUrl: () => string;
  /** Where the reader picks what to study, with this deck ticked. */
  pickerUrl: string;
};

function useSidebar(): [boolean, () => void] {
  // The study view only renders in the browser, so storage is there to read.
  const [shown, setShown] = useState(() => {
    try {
      return window.localStorage.getItem(SIDEBAR_KEY) === "shown";
    } catch {
      return false;
    }
  });
  const toggle = () => {
    setShown(!shown);
    try {
      window.localStorage.setItem(SIDEBAR_KEY, shown ? "hidden" : "shown");
    } catch {
      // Storage is off, so the choice lasts for this visit.
    }
  };
  return [shown, toggle];
}

/** Where the session's entry in the browser's history keeps which card is
 *  turned over. */
const TURNED = "cpabearTurned";
const readTurned = (): string | null => window.history.state?.[TURNED] ?? null;

/** Whether the card is turned over. A card the reader moves to opens face up,
 *  and one they return to with Back, Forward, or a reload has the side up that
 *  it had. That is kept beside the address rather than in it, so a shared link
 *  opens face up. */
function useTurned(card: StudyCard): [boolean, () => void] {
  const history = useHistory();
  const { key: entry } = useLocation();
  const keptCard = useKeptTurned();
  const [turned, setTurned] = useState(() => ({ entry, card: readTurned() ?? keptCard }));
  if (turned.entry !== entry) {
    // Shuffling changes the entry and stays on the card, as it is.
    const kept = turned.card === card.key ? turned.card : null;
    setTurned({ entry, card: history.action === "POP" ? readTurned() : kept });
  }
  const revealed = turned.card === card.key;

  // Every move writes the entry again without this, so it is written after
  // each one, and only when it says something else.
  useEffect(() => {
    const value = revealed ? card.key : null;
    if (readTurned() !== value) {
      window.history.replaceState({ ...window.history.state, [TURNED]: value }, "");
    }
  }, [card.key, entry, revealed]);

  const turn = useCallback(
    () => setTurned((now) => ({ ...now, card: now.card === card.key ? null : card.key })),
    [card.key],
  );
  return [revealed, turn];
}

/** A card's text. The chapters of the cards beside it load ahead. */
function useSides(order: StudyCard[], index: number) {
  const card = order[index];
  const [, loaded] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    setFailed(false);
    chapters.load(card.chapter.uid).then(
      () => live && loaded((n) => n + 1),
      () => live && setFailed(true),
    );
    for (const near of [order[index + 1], order[index + 2], order[index - 1]]) {
      if (near) chapters.load(near.chapter.uid).catch(() => {});
    }
    return () => {
      live = false;
    };
  }, [card, index, order]);
  return { sides: chapters.peek(card.chapter.uid)?.[card.id], failed };
}

/** Notes each card the reader turns over, and how long its front was up. */
function useNoted(card: StudyCard, revealed: boolean): void {
  /** When the front came up, or null while the back is. */
  const front = useRef<{ card: string; since: number } | null>(null);
  useEffect(() => {
    if (!revealed) front.current = { card: card.key, since: performance.now() };
    else if (front.current?.card === card.key) {
      noteCard(card.key, performance.now() - front.current.since);
      front.current = null;
    }
  }, [card.key, revealed]);
}

export default function Study({
  order,
  index,
  shuffled,
  urlOf,
  shuffleUrl,
  pickerUrl,
}: StudyProps): React.JSX.Element {
  const history = useHistory();
  const card = order[index];
  const { sides, failed } = useSides(order, index);
  const [revealed, turn] = useTurned(card);
  useAskAi(card, revealed);
  useNoted(card, revealed);
  const [sidebar, toggleSidebar] = useSidebar();
  const [sheetOpen, setSheetOpen] = useState(false);
  const previousUrl = index > 0 ? urlOf(order[index - 1]) : null;
  const nextUrl = index + 1 < order.length ? urlOf(order[index + 1]) : null;

  const [swipe, dragArea] = useSwipe(card.key, previousUrl, nextUrl);

  // The card comes in from the side the reader is moving toward.
  const [move, setMove] = useState<{ index: number; from: "left" | "right" }>({ index, from: "right" });
  if (move.index !== index) setMove({ index, from: index < move.index ? "left" : "right" });

  // A new card takes focus (Card, below). A reader moving along the progress
  // bar with the keyboard keeps it there instead.
  const holder = useRef<HTMLElement | null>(null);
  const goByKey = useCallback(
    (url: string) => {
      holder.current = document.activeElement?.closest<HTMLElement>("[role='slider']") ?? null;
      history.replace(url);
    },
    [history],
  );

  // Picking a card in the sheet moves focus on to the card.
  const stage = useRef<HTMLDivElement>(null);
  const picked = useRef(false);

  useEffect(() => {
    if (sheetOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (ignoreKey(event)) return;
      if (event.key === " " || event.key === "Enter") {
        // On a button or a link, these keys press it.
        if ((event.target as HTMLElement | null)?.closest("button, a, summary")) return;
        event.preventDefault();
        turn();
      } else if (event.key === "ArrowRight" && nextUrl) {
        event.preventDefault();
        goByKey(nextUrl);
      } else if (event.key === "ArrowLeft" && previousUrl) {
        event.preventDefault();
        goByKey(previousUrl);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goByKey, nextUrl, previousUrl, sheetOpen, turn]);

  const outline = { order, index, shuffled, urlOf };
  // Where the book teaches this card: the heading it tests, once it loads.
  const [place, heading] = sides?.section ?? [null, null];
  const SidebarIcon = sidebar ? PanelLeftClose : PanelLeftOpen;
  const sidebarLabel = sidebar ? "Hide the list of cards" : "Show the list of cards";

  return (
    <div className={styles.frame} data-pagefind-ignore="all">
      <div className={styles.page} data-sidebar={sidebar ? "" : undefined}>
        {sidebar ? (
          <aside className={styles.sidebar}>
            <Outline {...outline} />
          </aside>
        ) : null}

        <main className={styles.main}>
          <div
            className={styles.table}
            data-dragging={swipe.dx !== 0 || swipe.leaving ? "" : undefined}
            {...dragArea}
          >
            <Side to={previousUrl} side="left" />
            {sides ? (
              <Card
                key={card.key}
                card={card}
                sides={sides}
                stage={stage}
                position={`Card ${number(index + 1)} of ${number(order.length)}`}
                from={move.from}
                holder={holder}
                revealed={revealed}
                onTurn={turn}
                swipe={swipe}
              />
            ) : (
              <p className={styles.waiting}>
                {failed ? "This card could not be loaded. Try reloading the page." : "Loading..."}
              </p>
            )}
            <Side to={nextUrl} side="right" />
          </div>

          <div className={styles.dock}>
            <Scrubber
              order={order}
              index={index}
              shuffled={shuffled}
              onPick={(to, byKey) => {
                if (to !== index) (byKey ? goByKey : history.replace)(urlOf(order[to]));
              }}
            />
            <div className={styles.tools}>
              <button
                type="button"
                className={clsx(styles.iconButton, styles.sidebarButton)}
                aria-label={sidebarLabel}
                title={sidebarLabel}
                aria-expanded={sidebar}
                onClick={toggleSidebar}
              >
                <SidebarIcon size={19} aria-hidden />
              </button>
              <Sheet
                open={sheetOpen}
                onOpenChange={(open) => {
                  picked.current = false;
                  setSheetOpen(open);
                }}
                focusAfter={() => (picked.current ? stage.current : true)}
              >
                <Outline
                  {...outline}
                  onPick={() => {
                    picked.current = true;
                    setSheetOpen(false);
                  }}
                />
              </Sheet>
              <button
                type="button"
                className={clsx(styles.iconButton, shuffled && styles.iconButtonOn)}
                aria-label="Shuffle the cards"
                aria-pressed={shuffled}
                title={shuffled ? "Put the cards in order" : "Shuffle the cards"}
                onClick={() => history.replace(shuffleUrl())}
              >
                <Shuffle size={18} aria-hidden />
              </button>
              <p className={styles.place}>
                <Link
                  to={place ? `${card.chapter.url}#${place}` : card.chapter.url}
                  className={styles.placeName}
                  title={`Read ${heading ?? card.chapter.title} in the book`}
                >
                  {card.chapter.title}
                </Link>
                <span className={styles.placeCount}>
                  {number(index + 1)} of {number(order.length)}
                </span>
              </p>
            </div>

            <div className={styles.moves}>
              {previousUrl ? (
                <Link to={previousUrl} replace rel="prev" className={styles.move} title="Left arrow key">
                  <ChevronLeft size={18} aria-hidden />
                  Previous
                </Link>
              ) : (
                <span className={styles.move} data-off="" aria-hidden>
                  <ChevronLeft size={18} />
                  Previous
                </span>
              )}
              <button type="button" className={styles.turn} onClick={turn} title="Space bar">
                {revealed ? "Hide answer" : "Show answer"}
              </button>
              {nextUrl ? (
                <Link to={nextUrl} replace rel="next" className={styles.move} title="Right arrow key">
                  Next
                  <ChevronRight size={18} aria-hidden />
                </Link>
              ) : (
                <Link to={pickerUrl} className={styles.move}>
                  Finish
                  <ChevronRight size={18} aria-hidden />
                </Link>
              )}
            </div>

            <AskButton />
          </div>
        </main>
      </div>
    </div>
  );
}

/** Opens and closes the Ask AI panel, which reads the card on screen. */
function AskButton() {
  const { open } = useAskAI();
  return (
    <button
      type="button"
      className={clsx("cpab-tap", styles.ask)}
      title={open ? `Close ${ASK_AI_NAME}` : `${ASK_AI_NAME} about this card`}
      aria-expanded={open}
      aria-controls="ask-ai-panel"
      data-ask-ai-control=""
      data-ask-ai-toggle="flashcards"
      onClick={toggleAskAI}
    >
      <Sparkles size={16} aria-hidden />
      {ASK_AI_NAME}
    </button>
  );
}

/** The space beside the card, a link to the card on that side. The buttons
 *  in the dock do the same, so it is left out of the tab order. With no card
 *  on that side it is not a link, and under the mouse it says why. */
function Side({ to, side }: { to: string | null; side: "left" | "right" }) {
  if (!to) {
    return (
      <span className={styles.side} data-side={side} data-end="" aria-hidden>
        <span className={styles.endLabel}>{side === "left" ? "First card" : "Last card"}</span>
      </span>
    );
  }
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <Link
      to={to}
      replace
      className={styles.side}
      data-side={side}
      tabIndex={-1}
      aria-hidden
      draggable={false}
    >
      <Icon size={28} strokeWidth={1.5} />
    </Link>
  );
}

/** Phones: the outline in a bottom sheet, like the reader settings. */
function Sheet({
  open,
  onOpenChange,
  focusAfter,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** What takes focus once the sheet closes; true is the button. */
  focusAfter: () => HTMLElement | true | null;
  children: React.ReactNode;
}) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Trigger
        className={clsx(styles.iconButton, styles.sheetButton)}
        aria-label="Show the list of cards"
      >
        <ListOrdered size={19} aria-hidden />
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className={styles.backdrop} />
        <Drawer.Viewport className={styles.viewport}>
          <Drawer.Popup className={styles.sheet} finalFocus={focusAfter}>
            <div className={styles.handle} aria-hidden />
            <Drawer.Content className={styles.sheetContent}>
              <div className={styles.sheetHeader}>
                <Drawer.Title className={styles.sheetTitle}>All cards</Drawer.Title>
                <Drawer.Close className={styles.iconButton} aria-label="Close the list of cards">
                  <X size={19} aria-hidden />
                </Drawer.Close>
              </div>
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

/** Keys typed into a field, held down, or with a modifier are not shortcuts,
 *  and neither are keys pressed in a dialog or the Ask AI panel. */
function ignoreKey(event: KeyboardEvent): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return true;
  if (event.repeat || event.defaultPrevented) return true;
  return !!(event.target as HTMLElement | null)?.closest(
    "input, textarea, select, [contenteditable='true'], [role='dialog'], #ask-ai-panel",
  );
}

/** True where a sideways drag scrolls something in the card, such as a wide
 *  table, so it is not a swipe. */
function scrollsSideways(target: EventTarget | null, card: HTMLElement): boolean {
  let element = target as HTMLElement | null;
  while (element && element !== card) {
    if (element.scrollWidth > element.clientWidth + 1 && getComputedStyle(element).overflowX !== "visible") {
      return true;
    }
    element = element.parentElement;
  }
  return false;
}

type Drag = { id: number; at: number; x: number; y: number; dx: number; active: boolean };

/** How far the card is dragged aside, in pixels, or which way it is leaving. */
type Swipe = { dx: number; leaving: "left" | "right" | null };

/** Dragging the card aside, with the mouse or a finger, from anywhere between
 *  the navbar and the dock: the card or the space around it. A mostly vertical
 *  move is left to scrolling, and with no card on that side, the card gives a
 *  little and springs back. Returns the drag and the props of the element it
 *  starts in. */
function useSwipe(
  card: string,
  previousUrl: string | null,
  nextUrl: string | null,
): [Swipe, React.HTMLAttributes<HTMLElement>] {
  const history = useHistory();
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false);
  // A drag is the card's it began on, so the next one starts in its place.
  const [state, setState] = useState<Swipe & { card: string }>({ card, dx: 0, leaving: null });
  if (state.card !== card) setState({ card, dx: 0, leaving: null });
  const { dx, leaving } = state;
  // A reader who goes back while a dragged card is leaving has left it.
  const leave = useRef(0);
  useEffect(() => {
    drag.current = null;
    return () => window.clearTimeout(leave.current);
  }, [card]);
  const targetOf = (moved: number) => (moved < 0 ? nextUrl : previousUrl);

  const onPointerEnd = (event: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.active) return;
    const target = targetOf(d.dx);
    const enough = event.timeStamp - d.at < FLICK_MS ? FLICK : DRAG;
    if (event.type === "pointerup" && target && Math.abs(d.dx) > enough) {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setState({ card, dx: d.dx, leaving: d.dx < 0 ? "left" : "right" });
      leave.current = window.setTimeout(() => history.replace(target), still ? 0 : LEAVE_MS);
    } else {
      setState({ card, dx: 0, leaving: null });
    }
  };

  return [
    { dx, leaving },
    {
      onDragStart: (event) => event.preventDefault(),
      onPointerDown: (event) => {
        dragged.current = false;
        if (event.button !== 0 || leaving) return;
        if (scrollsSideways(event.target, event.currentTarget)) return;
        drag.current = {
          id: event.pointerId,
          at: event.timeStamp,
          x: event.clientX,
          y: event.clientY,
          dx: 0,
          active: false,
        };
      },
      onPointerMove: (event) => {
        const d = drag.current;
        if (!d || d.id !== event.pointerId) return;
        const moveX = event.clientX - d.x;
        const moveY = event.clientY - d.y;
        if (!d.active) {
          if (Math.abs(moveX) < 8 && Math.abs(moveY) < 8) return;
          // Either way it is no longer a click.
          dragged.current = true;
          if (Math.abs(moveY) > Math.abs(moveX)) {
            drag.current = null;
            return;
          }
          d.active = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }
        d.dx = targetOf(moveX) ? moveX : moveX / 5;
        setState({ card, dx: d.dx, leaving: null });
      },
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      // The click that ends a drag turns no card and follows no link. One from
      // the keyboard (detail is 0) is never a drag's.
      onClickCapture: (event) => {
        if ((dragged.current && event.detail > 0) || leaving) {
          event.preventDefault();
          event.stopPropagation();
        }
      },
    },
  ];
}

function Card({
  card,
  sides,
  stage,
  position,
  from,
  holder,
  revealed,
  onTurn,
  swipe,
}: {
  card: StudyCard;
  sides: Sides;
  stage: React.RefObject<HTMLDivElement | null>;
  position: string;
  from: "left" | "right";
  /** What takes focus with this card, when not the card. */
  holder: React.RefObject<HTMLElement | null>;
  revealed: boolean;
  onTurn: () => void;
  /** How far the reader has dragged it. */
  swipe: Swipe;
}) {
  // A new card takes focus, so the keys and a screen reader start from it,
  // and the page scrolls back up to its top. Turning it moves focus to the
  // answer, and back. The question sits over the answer, so when a long one
  // would leave the answer low in the window or below it, the page scrolls on
  // to the answer, with the end of the question still in view.
  const answer = useRef<HTMLDivElement>(null);
  const answerText = useRef<HTMLDivElement>(null);
  const shown = useRef(false);
  useEffect(() => {
    let top = 0;
    if (revealed && stage.current) {
      // Added up from offsets, since the card may be partway through its turn.
      let at = stage.current.getBoundingClientRect().top + window.scrollY;
      let element: HTMLElement | null = answerText.current;
      while (element && element !== stage.current) {
        at += element.offsetTop;
        element = element.offsetParent as HTMLElement | null;
      }
      // On phones, the window down to Ask AI's sheet while it is up.
      const height = pageBottom();
      if (at > height * ANSWER_LOW) top = at - height * ANSWER_AT;
    }
    const still = !shown.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    shown.current = true;
    window.scrollTo({ top, behavior: still ? "auto" : "smooth" });
  }, [revealed, stage]);
  useEffect(() => {
    const target = holder.current ?? (revealed ? answer : stage).current;
    holder.current = null;
    target?.focus({ preventScroll: true });
  }, [holder, revealed, stage]);

  // Under the mouse, the card lifts a little, as it does at the start of a
  // turn. Only a moving mouse lifts it, and a click or a drag sets it down
  // until the mouse has left, so the side just turned to lies flat.
  const [lift, setLift] = useState(false);
  const down = useRef(false);
  const setDown = () => {
    down.current = true;
    setLift(false);
  };

  // The card always turns the same way, like a page: its right edge comes up,
  // on the way to the answer and on the way back.
  const [turns, setTurns] = useState(revealed ? 1 : 0);
  if ((turns % 2 === 1) !== revealed) setTurns(turns + 1);

  const { dx, leaving } = swipe;
  const dragging = dx !== 0;
  if (dragging && lift) setLift(false);
  useEffect(() => {
    if (dragging) down.current = true;
  }, [dragging]);

  const onClick = (event: React.MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) return;
    setDown();
    onTurn();
  };

  const transform = leaving
    ? `translateX(${leaving === "right" ? 110 : -110}%)`
    : dragging
      ? `translateX(${dx}px)`
      : undefined;

  const centered = settingOf(sides.front) !== "prose" && settingOf(sides.back) !== "prose";

  return (
    <div
      ref={stage}
      tabIndex={-1}
      role="group"
      aria-label={position}
      className={styles.stage}
      data-from={from}
      data-dragging={dragging && !leaving ? "" : undefined}
      data-leaving={leaving ? "" : undefined}
      style={{ transform }}
      onClick={onClick}
      onPointerMove={(event) => {
        const moved = event.movementX !== 0 || event.movementY !== 0;
        // With a button down, the move may be the start of a drag.
        if (event.pointerType !== "mouse" || event.buttons !== 0 || !moved) return;
        if (!down.current) setLift(true);
      }}
      onPointerLeave={(event) => {
        // A drag takes the pointer to the space around the card.
        if (event.buttons !== 0) return;
        down.current = false;
        setLift(false);
      }}
    >
      <div
        className={styles.flipper}
        data-turned={revealed ? "" : undefined}
        data-lift={lift ? "" : undefined}
        style={{ "--turns": turns } as React.CSSProperties}
      >
        <div className={styles.face} inert={revealed}>
          <CardText text={sides.front} />
        </div>
        <div
          ref={answer}
          tabIndex={-1}
          role="group"
          aria-label="Answer"
          className={clsx(styles.face, styles.back)}
          inert={!revealed}
        >
          {/* The question again, over its answer. They line up: both centered,
              or both from the left. */}
          <CardText text={sides.front} setting="small" centered={centered} />
          <div ref={answerText}>
            <CardText text={sides.back} centered={centered} />
          </div>
        </div>
      </div>
    </div>
  );
}
