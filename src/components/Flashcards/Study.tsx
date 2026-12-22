import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useHistory } from "@docusaurus/router";
import { Drawer } from "@base-ui/react/drawer";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  ListOrdered,
  NotebookPen,
  Shuffle,
  X,
  type LucideIcon,
} from "lucide-react";
import type { DeckPageProps } from "@site/plugins/flashcards";
import CardText from "./CardText";
import { number, type CardKind, type StudyCard } from "./cards";
import Outline, { showCurrent } from "./Outline";
import styles from "./styles.module.css";

/**
 * One card at a time: its front, which turns over to its answer, with links
 * to the cards before and after it and to every card in the outline. The
 * outline stands beside the card on desktop and opens in a bottom sheet on
 * phones. Each card has its own address (DeckPage.tsx), so the links and the
 * keys below all go through the browser's history.
 *
 * Keys: Space or Enter turns the card, and the left and right arrows move to
 * the card before or after. On touch screens, a swipe left moves on and a
 * swipe right goes back.
 */

/** How far a card is swiped, in pixels, before letting go moves on. */
const SWIPE = 70;
/** How long a swiped card takes to leave, in milliseconds. */
const LEAVE_MS = 150;

const KINDS: Record<CardKind, { name: string; icon: LucideIcon }> = {
  recall: { name: "Key idea", icon: Lightbulb },
  problem: { name: "Open-ended question", icon: NotebookPen },
};

type StudyProps = {
  deck: DeckPageProps["deck"];
  order: StudyCard[];
  index: number;
  shuffled: boolean;
  /** The address of a card in this order, or of the deck. */
  urlOf: (card: StudyCard) => string;
  /** This card's address with the cards shuffled, or back in order. */
  shuffleUrl: string;
};

export default function Study({
  deck,
  order,
  index,
  shuffled,
  urlOf,
  shuffleUrl,
}: StudyProps): React.JSX.Element {
  const card = order[index];
  const [sheetOpen, setSheetOpen] = useState(false);

  // The card comes in from the side the reader is moving toward.
  const last = useRef(index);
  const from = index < last.current ? "left" : "right";
  useEffect(() => {
    last.current = index;
  }, [index]);

  // The outline's sheet closes when the reader picks a card in it, or goes
  // back or forward. Picking one moves focus on to the card.
  const history = useHistory();
  const stage = useRef<HTMLDivElement>(null);
  const picked = useRef(false);
  useEffect(() => {
    if (history.action === "POP") setSheetOpen(false);
  }, [history, card.id]);

  // Long outlines scroll to keep the current card's name in view.
  const outline = useRef<HTMLElement>(null);
  useEffect(() => showCurrent(outline.current), [card.id, shuffled]);

  const list = <Outline cards={order} current={card.id} grouped={!shuffled} urlOf={urlOf} />;

  return (
    <div className={clsx(styles.page, styles.studyPage)} data-pagefind-ignore="all">
      <aside ref={outline} className={styles.outlineColumn}>
        <p className={styles.outlineTitle}>All cards</p>
        {list}
      </aside>

      <main className={styles.study}>
        <div className={styles.studyBar}>
          <Link
            to={deck.url}
            className={styles.iconButton}
            aria-label={`Close, and go to the ${deck.title} deck`}
            title="Close"
          >
            <X size={20} aria-hidden />
          </Link>
          <div className={styles.progress}>
            <div className={styles.progressText}>
              <span className={styles.progressTitle}>{deck.title}</span>
              <span>
                {number(index + 1)} of {number(order.length)}
              </span>
            </div>
            <div className={styles.progressTrack} aria-hidden>
              <div
                className={styles.progressFill}
                style={{ width: `${((index + 1) / order.length) * 100}%` }}
              />
            </div>
          </div>
          <Shuffler to={shuffleUrl} shuffled={shuffled} />
          <OutlineSheet
            open={sheetOpen}
            onOpenChange={(open) => {
              picked.current = false;
              setSheetOpen(open);
            }}
            onPick={() => {
              picked.current = true;
              setSheetOpen(false);
            }}
            focusAfter={() => (picked.current ? stage.current : true)}
          >
            {list}
          </OutlineSheet>
        </div>

        <Card
          key={card.id}
          card={card}
          stage={stage}
          position={`card ${index + 1} of ${order.length}`}
          from={from}
          previousUrl={index > 0 ? urlOf(order[index - 1]) : null}
          nextUrl={index + 1 < order.length ? urlOf(order[index + 1]) : null}
          deckUrl={deck.url}
          keys={!sheetOpen}
        />
      </main>
    </div>
  );
}

/** Shuffles the cards, or puts them back in order, and stays on this one, so
 *  it adds no step to the history. */
function Shuffler({ to, shuffled }: { to: string; shuffled: boolean }) {
  const history = useHistory();
  return (
    <button
      type="button"
      className={clsx(styles.iconButton, shuffled && styles.iconButtonOn)}
      aria-label="Shuffle the cards"
      aria-pressed={shuffled}
      title={shuffled ? "Put the cards in order" : "Shuffle the cards"}
      onClick={() => history.replace(to)}
    >
      <Shuffle size={18} aria-hidden />
    </button>
  );
}

/** Phones: the outline in a bottom sheet, like the reader settings. */
function OutlineSheet({
  open,
  onOpenChange,
  onPick,
  focusAfter,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The reader chose a card in the list. */
  onPick: () => void;
  /** What takes focus once the sheet closes; true is the button. */
  focusAfter: () => HTMLElement | true | null;
  children: React.ReactNode;
}) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Trigger
        className={clsx(styles.iconButton, styles.outlineButton)}
        aria-label="Show all cards"
        title="All cards"
      >
        <ListOrdered size={20} aria-hidden />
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
                  <X size={20} aria-hidden />
                </Drawer.Close>
              </div>
              <SheetList onPick={onPick}>{children}</SheetList>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

/** The sheet's list, which opens at the current card. */
function SheetList({ onPick, children }: { onPick: () => void; children: React.ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => showCurrent(list.current), []);
  return (
    <div
      ref={list}
      className={styles.sheetList}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) onPick();
      }}
    >
      {children}
    </div>
  );
}

/** Keys typed into a field, held down, or with a modifier are not shortcuts. */
function ignoreKey(event: KeyboardEvent): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return true;
  if (event.repeat || event.defaultPrevented) return true;
  return !!(event.target as HTMLElement | null)?.closest(
    "input, textarea, select, [contenteditable='true'], [role='dialog']",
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

type Drag = { id: number; x: number; y: number; dx: number; active: boolean };

function Card({
  card,
  stage,
  position,
  from,
  previousUrl,
  nextUrl,
  deckUrl,
  keys,
}: {
  card: StudyCard;
  stage: React.RefObject<HTMLDivElement | null>;
  position: string;
  from: "left" | "right";
  previousUrl: string | null;
  nextUrl: string | null;
  deckUrl: string;
  /** False while the outline's sheet covers the card. */
  keys: boolean;
}) {
  const history = useHistory();
  const [revealed, setRevealed] = useState(false);
  const turn = useCallback(() => setRevealed((shown) => !shown), []);
  const { name, icon: Icon } = KINDS[card.kind];

  // A new card takes focus, so the keys and a screen reader start from it,
  // and the page scrolls back up to its top. Turning it moves focus to the
  // answer, and back.
  const answer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (stage.current && stage.current.getBoundingClientRect().top < 0) window.scrollTo({ top: 0 });
  }, [stage]);
  useEffect(() => {
    (revealed ? answer : stage).current?.focus({ preventScroll: true });
  }, [revealed, stage]);

  useEffect(() => {
    if (!keys) return;
    const onKey = (event: KeyboardEvent) => {
      if (ignoreKey(event)) return;
      if (event.key === " " || event.key === "Enter") {
        // On a button or a link, these keys press it.
        if ((event.target as HTMLElement | null)?.closest("button, a, summary")) return;
        event.preventDefault();
        turn();
      } else if (event.key === "ArrowRight" && nextUrl) {
        event.preventDefault();
        history.push(nextUrl);
      } else if (event.key === "ArrowLeft" && previousUrl) {
        event.preventDefault();
        history.push(previousUrl);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [history, keys, nextUrl, previousUrl, turn]);

  // Swiping on a touch screen. A mostly vertical move is left to scrolling,
  // and with no card on that side, the card gives a little and springs back.
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<"left" | "right" | null>(null);
  const targetOf = (moved: number) => (moved < 0 ? nextUrl : previousUrl);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragged.current = false;
    if (event.pointerType === "mouse" || leaving) return;
    if (scrollsSideways(event.target, event.currentTarget)) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, active: false };
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const moveX = event.clientX - d.x;
    const moveY = event.clientY - d.y;
    if (!d.active) {
      if (Math.abs(moveX) < 8 && Math.abs(moveY) < 8) return;
      if (Math.abs(moveY) > Math.abs(moveX)) {
        drag.current = null;
        return;
      }
      d.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    d.dx = targetOf(moveX) ? moveX : moveX / 5;
    setDx(d.dx);
  };
  const onPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.active) return;
    dragged.current = true;
    const target = targetOf(d.dx);
    if (event.type === "pointerup" && target && Math.abs(d.dx) > SWIPE) {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setLeaving(d.dx < 0 ? "left" : "right");
      window.setTimeout(() => history.push(target), still ? 0 : LEAVE_MS);
    } else {
      setDx(0);
    }
  };

  const onFrontClick = (event: React.MouseEvent) => {
    if (dragged.current || leaving || (event.target as HTMLElement).closest("a")) return;
    // Selecting text on the card does not turn it.
    if (window.getSelection()?.toString()) return;
    setRevealed(true);
  };

  const transform = leaving
    ? `translateX(${leaving === "right" ? 110 : -110}%)`
    : dx
      ? `translateX(${dx}px)`
      : undefined;
  const meta = (
    <div className={styles.cardMeta}>
      <Icon size={15} aria-hidden />
      {name}
      {card.kind === "problem" ? <span className={styles.cardId}>{card.id}</span> : null}
    </div>
  );

  return (
    <>
      <div
        ref={stage}
        tabIndex={-1}
        role="group"
        aria-label={`${name}, ${position}`}
        className={styles.stage}
        data-from={from}
        data-dragging={dx !== 0 && !leaving ? "" : undefined}
        data-leaving={leaving ? "" : undefined}
        style={{ transform }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div className={styles.flipper} data-flipped={revealed}>
          <div className={clsx(styles.face, styles.front)} inert={revealed} onClick={onFrontClick}>
            {meta}
            <CardText
              text={card.front}
              className={clsx(styles.frontText, card.kind === "recall" && styles.frontLarge)}
            />
          </div>
          <div
            ref={answer}
            tabIndex={-1}
            role="group"
            aria-label="Answer"
            className={clsx(styles.face, styles.back)}
            inert={!revealed}
          >
            {meta}
            <CardText text={card.front} className={styles.echo} />
            <CardText text={card.back} className={styles.answer} />
            <a href={card.bookUrl} target="_blank" rel="noopener" className={styles.bookLink}>
              <BookOpen size={14} aria-hidden />
              {card.bookSection ? `Read ${card.bookSection} in the book` : "Read it in the book"}
            </a>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <div className={styles.moves}>
          {previousUrl ? (
            <Link to={previousUrl} rel="prev" className={styles.secondary} aria-label="Previous card">
              <ChevronLeft size={18} aria-hidden />
              <span className={styles.moveLabel}>Previous</span>
            </Link>
          ) : (
            <span className={styles.secondary} aria-hidden data-off="">
              <ChevronLeft size={18} />
              <span className={styles.moveLabel}>Previous</span>
            </span>
          )}
          <button
            type="button"
            className={revealed ? styles.secondary : styles.primary}
            onClick={turn}
          >
            {revealed ? "Hide answer" : "Show answer"}
          </button>
          {nextUrl ? (
            <Link
              to={nextUrl}
              rel="next"
              className={revealed ? styles.primary : styles.secondary}
              aria-label="Next card"
            >
              <span className={styles.moveLabel}>Next</span>
              <ChevronRight size={18} aria-hidden />
            </Link>
          ) : (
            <Link to={deckUrl} className={revealed ? styles.primary : styles.secondary}>
              Finish
            </Link>
          )}
        </div>
        <p className={clsx(styles.hint, styles.keys)}>
          Space turns the card. The left and right arrow keys move between cards.
        </p>
        <p className={clsx(styles.hint, styles.touchOnly)}>Swipe left or right to move between cards.</p>
      </div>
    </>
  );
}
