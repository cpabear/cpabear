import { useEffect, useRef } from "react";

import { FlagIcon, SmallRibbonIcon } from "../icons";
import type { ExamItem } from "../types";

interface ItemPagerProps {
  items: ExamItem[];
  itemIndex: number;
  isAttempted: (id: string) => boolean;
  hasReminder: (id: string) => boolean;
  onGoTo: (itemIndex: number) => void;
  /** In the book's look, a reminder is a ribbon on the number's corner, not a flag after it. */
  bookLook: boolean;
}

/** As many numbers as fit in one row. The exam's testlets have no more; a long
 *  practice set has, and its numbers are set in even rows. */
const ONE_ROW = 24;
/** As many as fit in rows without crowding out the question, or a flag beside a
 *  number of three digits. More are set in one row that scrolls sideways, as on
 *  a phone. */
const IN_ROWS = 99;

/** The question numbers above the item. On a phone, one row that scrolls sideways. */
export function ItemPager({
  items,
  itemIndex,
  isAttempted,
  hasReminder,
  onGoTo,
  bookLook,
}: ItemPagerProps) {
  const list = useRef<HTMLOListElement>(null);
  const layout =
    items.length > IN_ROWS ? " exam-pager--long" : items.length > ONE_ROW ? " exam-pager--rows" : "";

  // Keeps the current number in the middle of the row where it scrolls.
  useEffect(() => {
    const row = list.current;
    const item = row?.children[itemIndex] as HTMLElement | undefined;
    if (!row || !item) return;
    row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2;
  }, [itemIndex]);

  return (
    <nav className="exam-pages" aria-label="Questions in this test">
      <ol ref={list} className={`exam-pager${layout}`}>
        {items.map(({ id }, i) => {
          const current = i === itemIndex;
          const attempted = isAttempted(id);
          const reminder = hasReminder(id);
          const classes = ["exam-pager__link"];
          if (current) classes.push("exam-pager__link--current");
          if (attempted) classes.push("exam-pager__link--attempted");
          if (reminder) classes.push("exam-pager__link--flagged");
          return (
            <li key={id} className="exam-pager__item">
              <button
                type="button"
                className={classes.join(" ")}
                aria-current={current ? "true" : undefined}
                onClick={() => onGoTo(i)}
              >
                <span className="exam-sr-only">Question </span>
                {i + 1}
                <span className="exam-sr-only">
                  {attempted ? ", answered" : ", not answered"}
                  {reminder ? ", reminder set" : ""}
                </span>
                {bookLook && reminder && <SmallRibbonIcon className="exam-number-mark" />}
              </button>
              {!bookLook && (
                <FlagIcon
                  className="exam-pager__flag"
                  style={{ visibility: reminder ? "visible" : "hidden" }}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
