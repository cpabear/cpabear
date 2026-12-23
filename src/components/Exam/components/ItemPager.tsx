import { FlagIcon } from "../icons";
import type { SessionState } from "../session";
import type { Question } from "../types";

interface ItemPagerProps {
  questions: Question[];
  session: SessionState;
  onGoTo: (itemIndex: number) => void;
}

/** The row of question numbers above the item. */
export function ItemPager({ questions, session, onGoTo }: ItemPagerProps) {
  return (
    <nav aria-label="Questions in this test">
      <ol className="exam-pager">
        {questions.map((question, i) => {
          const current = i === session.itemIndex;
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
