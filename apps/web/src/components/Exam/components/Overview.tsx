import { FlagIcon } from "../icons";
import type { ExamItem } from "../types";
import { Modal } from "./Modal";

interface OverviewProps {
  items: ExamItem[];
  itemIndex: number;
  isAttempted: (id: string) => boolean;
  hasReminder: (id: string) => boolean;
  onGoTo: (itemIndex: number) => void;
  onClose: () => void;
}

/** Every question in the test at a glance: answered or not, flagged or not. */
export function Overview(props: OverviewProps) {
  const { items, itemIndex } = props;
  return (
    <Modal
      label="Overview"
      className="exam-window exam-overview"
      onEscape={props.onClose}
      onClickOutside={props.onClose}
    >
      <div className="exam-window__titlebar">
        <span className="exam-window__title">Overview</span>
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
          <em>Select a question number or its text to go to that question</em>
        </div>
        <ol className="exam-overview__list">
          {items.map(({ id, summary }, i) => {
            const attempted = props.isAttempted(id);
            const reminder = props.hasReminder(id);
            const classes = ["exam-overview__row"];
            if (i === itemIndex) classes.push("exam-overview__row--current");
            if (attempted) classes.push("exam-overview__row--attempted");
            return (
              <li key={id}>
                <button
                  type="button"
                  className={classes.join(" ")}
                  aria-current={i === itemIndex ? "true" : undefined}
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
                  <span className="exam-overview__text">{summary}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </Modal>
  );
}
