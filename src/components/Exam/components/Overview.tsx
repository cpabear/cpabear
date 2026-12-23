import { FlagIcon } from "../icons";
import type { SessionState } from "../session";
import type { Question } from "../types";
import { Modal } from "./Modal";

interface OverviewProps {
  questions: Question[];
  session: SessionState;
  onGoTo: (itemIndex: number) => void;
  onClose: () => void;
}

/** Every question in the test at a glance: answered or not, flagged or not. */
export function Overview(props: OverviewProps) {
  const { questions, session } = props;
  const title = "Testlet 1 Overview";
  return (
    <Modal label={title} className="exam-window exam-overview">
      <div className="exam-window__titlebar">
        <span className="exam-window__title">{title}</span>
        <button
          type="button"
          className="exam-window__close"
          aria-label="Close overview"
          onClick={props.onClose}
        >
          ×
        </button>
      </div>
      <div className="exam-overview__body">
        <div className="exam-overview__head">
          <span>Question</span>
          <em>**Select a question number or its text to go to that question</em>
        </div>
        <ol className="exam-overview__list">
          {questions.map((question, i) => {
            const attempted = question.id in session.answers;
            const reminder = question.id in session.reminders;
            const classes = ["exam-overview__row"];
            if (i === session.itemIndex) classes.push("exam-overview__row--current");
            if (attempted) classes.push("exam-overview__row--attempted");
            return (
              <li key={question.id}>
                <button
                  type="button"
                  className={classes.join(" ")}
                  aria-current={i === session.itemIndex ? "true" : undefined}
                  onClick={() => {
                    props.onGoTo(i);
                    props.onClose();
                  }}
                >
                  <span className="exam-overview__number">
                    <span className="exam-sr-only">Question </span>
                    {i + 1}
                    <FlagIcon
                      className={`exam-overview__flag${reminder ? " exam-overview__flag--set" : ""}`}
                    />
                    <span className="exam-sr-only">
                      {attempted ? ", answered" : ", not answered"}
                      {reminder ? ", reminder set. " : ". "}
                    </span>
                  </span>
                  <span className="exam-overview__text">{question.summary}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </Modal>
  );
}
