import { useEffect, useRef } from "react";

import { FlagIcon } from "../icons";
import type { SessionState } from "../session";
import type { Question } from "../types";

interface ItemPagerProps {
  questions: Question[];
  session: SessionState;
  onGoTo: (itemIndex: number) => void;
}

/** As many numbers as fit in one row. The exam's testlets have no more; a long
 *  practice set has, and its numbers are set in even rows. */
const ONE_ROW = 24;

/** The question numbers above the item. On a phone, one row that scrolls sideways. */
export function ItemPager({ questions, session, onGoTo }: ItemPagerProps) {
  const list = useRef<HTMLOListElement>(null);
  const { itemIndex } = session;

  // Keeps the current number in the middle of the row where it scrolls.
  useEffect(() => {
    const row = list.current;
    const item = row?.children[itemIndex] as HTMLElement | undefined;
    if (!row || !item) return;
    row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2;
  }, [itemIndex]);

  return (
    <nav className="exam-pages" aria-label="Questions in this test">
      <ol ref={list} className={`exam-pager${questions.length > ONE_ROW ? " exam-pager--rows" : ""}`}>
        {questions.map((question, i) => {
          const current = i === itemIndex;
          const attempted = question.id in session.answers;
          const reminder = question.id in session.reminders;
          const classes = ["exam-pager__link"];
          if (current) classes.push("exam-pager__link--current");
          if (attempted) classes.push("exam-pager__link--attempted");
          return (
            <li key={question.id} className="exam-pager__item">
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
              </button>
              <FlagIcon
                className="exam-pager__flag"
                style={{ visibility: reminder ? "visible" : "hidden" }}
              />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
