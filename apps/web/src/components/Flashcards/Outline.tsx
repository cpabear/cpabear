import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { useHistory } from "@docusaurus/router";
import { ChevronDown } from "lucide-react";
import { number } from "@cpabear/core/picks";
import type { StudyCard } from "@cpabear/core/flashcards/session";
import styles from "./study.module.css";

// Every card of the session by name, each a link to it. One chapter's cards
// are listed under its main headings. With more chapters, each folds open to
// its own, and the one the reader is in is open. Shuffled cards are one list,
// in their order. The sidebar shows it on desktop, and a bottom sheet on
// phones.

type Group = { name: string; start: number; cards: StudyCard[] };

/** Splits the cards where the name changes. */
function groupsOf(cards: StudyCard[], start: number, nameOf: (card: StudyCard) => string): Group[] {
  const groups: Group[] = [];
  cards.forEach((card, i) => {
    const last = groups[groups.length - 1];
    if (last?.name === nameOf(card)) last.cards.push(card);
    else groups.push({ name: nameOf(card), start: start + i, cards: [card] });
  });
  return groups;
}

export default function Outline({
  order,
  index,
  shuffled,
  urlOf,
  onPick,
}: {
  order: StudyCard[];
  index: number;
  shuffled: boolean;
  urlOf: (card: StudyCard) => string;
  onPick?: () => void;
}): React.JSX.Element {
  const history = useHistory();
  const box = useRef<HTMLElement>(null);
  const current = order[index];

  const chapters = useMemo(
    () => (shuffled ? [] : groupsOf(order, 0, (card) => card.chapter.uid)),
    [order, shuffled],
  );
  const folds = chapters.length > 1;

  // The reader can fold any chapter open or closed; moving on to another
  // chapter opens that one alone.
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set([current.chapter.uid]));
  const [last, setLast] = useState(current.chapter.uid);
  if (last !== current.chapter.uid) {
    setLast(current.chapter.uid);
    setOpen(new Set([current.chapter.uid]));
  }
  const fold = (uid: string) => {
    const next = new Set(open);
    if (!next.delete(uid)) next.add(uid);
    setOpen(next);
  };

  // A long outline scrolls just enough to show the current card's name.
  useEffect(() => showCurrent(box.current), [current.key, shuffled]);

  // One handler for all the links, which can be over a thousand.
  const onClick = (event: React.MouseEvent) => {
    const link = (event.target as HTMLElement).closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onPick?.();
    history.replace(link.getAttribute("href")!);
  };

  const rows = (cards: StudyCard[], start: number) => (
    <ol className={styles.outlineList}>
      {cards.map((card, i) => (
        <Row
          key={card.key}
          url={urlOf(card)}
          title={card.title}
          position={start + i + 1}
          current={card === current}
        />
      ))}
    </ol>
  );
  const headed = (cards: StudyCard[], start: number) =>
    groupsOf(cards, start, (card) => card.group).map((group) => (
      <div key={group.start} className={styles.outlineGroup}>
        <p className={styles.outlineLabel}>{group.name}</p>
        {rows(group.cards, group.start)}
      </div>
    ));

  return (
    <nav
      ref={box}
      className={styles.outline}
      style={{ "--places": Math.max(2, String(order.length).length) } as React.CSSProperties}
      aria-label="All cards"
      onClick={onClick}
    >
      {shuffled
        ? rows(order, 0)
        : !folds
          ? headed(order, 0)
          : chapters.map(({ name: uid, start, cards }) => (
              <div key={uid} className={styles.outlineChapter}>
                <button
                  type="button"
                  className={clsx(styles.fold, uid === current.chapter.uid && styles.foldCurrent)}
                  aria-expanded={open.has(uid)}
                  onClick={() => fold(uid)}
                >
                  <span>{cards[0].chapter.title}</span>
                  <ChevronDown size={15} aria-hidden />
                </button>
                {open.has(uid) ? rows(cards, start) : null}
              </div>
            ))}
    </nav>
  );
}

const Row = memo(function Row({
  url,
  title,
  position,
  current,
}: {
  url: string;
  title: string;
  position: number;
  current: boolean;
}) {
  return (
    <li>
      <a href={url} className={styles.outlineLink} aria-current={current ? "true" : undefined}>
        <span className={styles.outlineNumber}>{number(position)}</span>
        <span>{title}</span>
      </a>
    </li>
  );
});

/** Scrolls a box just enough to show the current card's name in it, without
 *  moving the page. */
function showCurrent(box: HTMLElement | null): void {
  const link = box?.querySelector<HTMLElement>("[aria-current]");
  if (!box || !link) return;
  const frame = box.getBoundingClientRect();
  const { top, bottom } = link.getBoundingClientRect();
  if (top < frame.top || bottom > frame.bottom) {
    box.scrollTop += top - frame.top - box.clientHeight / 3;
  }
}
