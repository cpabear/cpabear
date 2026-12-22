import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import type { StudyCard } from "./cards";
import styles from "./styles.module.css";

// Every card of the deck by name, each a link to it: under the chapter's
// main headings in the book's order, or in one list when the cards are
// shuffled. The deck's page shows it, and so does the study view, beside the
// card on desktop and in a bottom sheet on phones.

type Group = { label: string | null; start: number; cards: StudyCard[] };

function groupsOf(cards: StudyCard[], grouped: boolean): Group[] {
  if (!grouped) return [{ label: null, start: 0, cards }];
  const groups: Group[] = [];
  cards.forEach((card, i) => {
    const last = groups[groups.length - 1];
    if (last?.label === card.group) last.cards.push(card);
    else groups.push({ label: card.group, start: i, cards: [card] });
  });
  return groups;
}

export default function Outline({
  cards,
  current = null,
  grouped = true,
  urlOf,
}: {
  cards: StudyCard[];
  /** The ID of the card the reader is on. */
  current?: string | null;
  grouped?: boolean;
  urlOf: (card: StudyCard) => string;
}): React.JSX.Element {
  return (
    <nav aria-label="All cards">
      {groupsOf(cards, grouped).map((group) => (
        <div key={group.start} className={styles.outlineGroup}>
          {group.label ? <p className={styles.outlineLabel}>{group.label}</p> : null}
          <ol className={styles.outlineList} start={group.start + 1}>
            {group.cards.map((card, i) => (
              <li key={card.id}>
                <Link
                  to={urlOf(card)}
                  className={clsx(styles.outlineLink, card.id === current && styles.outlineCurrent)}
                  aria-current={card.id === current ? "true" : undefined}
                >
                  <span className={styles.outlineNumber}>{group.start + i + 1}</span>
                  <span>{card.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}

/** Scrolls a box just enough to show the current card's name in it, without
 *  moving the page. */
export function showCurrent(box: HTMLElement | null): void {
  const link = box?.querySelector<HTMLElement>("[aria-current]");
  if (!box || !link) return;
  const frame = box.getBoundingClientRect();
  const { top, bottom } = link.getBoundingClientRect();
  if (top < frame.top || bottom > frame.bottom) {
    box.scrollTop += top - frame.top - box.clientHeight / 3;
  }
}
