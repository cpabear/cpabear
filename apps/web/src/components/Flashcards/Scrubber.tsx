import React, { useMemo, useRef, useState } from "react";
import { number } from "@cpabear/core/picks";
import type { StudyCard } from "@cpabear/core/flashcards/session";
import styles from "./study.module.css";

/**
 * The progress bar, which works like a video's: pointing at any place on it
 * names the card there, and a click goes to that card. On touch screens a
 * drag along it does the same, and letting go moves. It is a slider to a
 * keyboard and a screen reader: the arrow keys move a card at a time (as they
 * do everywhere on the page), Page Up and Page Down ten, and Home and End go
 * to the first and last.
 *
 * Small gaps mark where a chapter starts, or in a single chapter, a heading.
 */
export default function Scrubber({
  order,
  index,
  shuffled,
  onPick,
}: {
  order: StudyCard[];
  index: number;
  shuffled: boolean;
  onPick: (index: number, byKey: boolean) => void;
}): React.JSX.Element {
  const count = order.length;
  const rail = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState<number | null>(null);

  const chapters = order.some((card) => card.chapter !== order[0].chapter);
  const breaks = useMemo(() => {
    if (shuffled) return [];
    const nameOf = (card: StudyCard) => (chapters ? card.chapter.uid : card.group);
    return order.flatMap((card, i) => (i > 0 && nameOf(card) !== nameOf(order[i - 1]) ? [i] : []));
  }, [chapters, order, shuffled]);

  const indexAt = (x: number) => {
    const { left, width } = rail.current!.getBoundingClientRect();
    return Math.min(count - 1, Math.max(0, Math.floor(((x - left) / width) * count)));
  };
  const point = (event: React.PointerEvent) => setAt(indexAt(event.clientX));

  const onKeyDown = (event: React.KeyboardEvent) => {
    const to = { Home: 0, End: count - 1, PageUp: index - 10, PageDown: index + 10 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    onPick(Math.min(count - 1, Math.max(0, to)), true);
  };

  const pointed = at === null ? null : order[at];
  const middle = at === null ? 0 : ((at + 0.5) / count) * 100;
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Card"
      aria-valuemin={1}
      aria-valuemax={count}
      aria-valuenow={index + 1}
      aria-valuetext={`${number(index + 1)} of ${number(count)}, ${order[index].title}`}
      className={styles.scrubber}
      data-pointed={pointed ? "" : undefined}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        point(event);
      }}
      onPointerMove={point}
      onPointerUp={(event) => {
        if (event.button !== 0 || at === null) return;
        onPick(indexAt(event.clientX), false);
        if (event.pointerType !== "mouse") setAt(null);
      }}
      onPointerLeave={() => setAt(null)}
      onPointerCancel={() => setAt(null)}
    >
      <div ref={rail} className={styles.rail} data-many={breaks.length > 24 ? "" : undefined}>
        <div className={styles.fill} style={{ width: `${((index + 1) / count) * 100}%` }} />
        {at === null ? null : (
          <div
            className={styles.pointed}
            style={{ left: `${(at / count) * 100}%`, width: `${100 / count}%` }}
          />
        )}
        {breaks.map((i) => (
          <span key={i} className={styles.gap} style={{ left: `${(i / count) * 100}%` }} />
        ))}
      </div>
      {pointed ? (
        // Shifted left by its own place along the bar, so it never runs past
        // either end.
        <div
          className={styles.tip}
          style={{ left: `${middle}%`, transform: `translateX(-${middle}%)` }}
          aria-hidden
        >
          <span className={styles.tipNumber}>{number(at! + 1)}</span>
          <span>
            {pointed.title}
            {chapters ? <span className={styles.tipChapter}>{pointed.chapter.title}</span> : null}
          </span>
        </div>
      ) : null}
    </div>
  );
}
