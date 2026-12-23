import { DoneIcon, LockIcon, PinIcon } from "../icons";

interface HeaderRibbonProps {
  title: string;
  testletCount: number;
  /** Index of the testlet in progress; equal to testletCount once all are submitted. */
  activeTestlet: number;
  /** Leaves for the same questions in the book's own design. */
  onSwitchView: () => void;
  onClose: () => void;
}

export function HeaderRibbon(props: HeaderRibbonProps) {
  const { title, testletCount, activeTestlet } = props;
  return (
    <header className="exam-ribbon">
      <div className="exam-ribbon__title" title={title}>{title}</div>
      <ol className="exam-ribbon__testlets">
        {Array.from({ length: testletCount }, (_, i) => {
          const status = i < activeTestlet ? "done" : i === activeTestlet ? "active" : "locked";
          const label = { done: "submitted", active: "in progress", locked: "locked" }[status];
          return (
            <li
              key={i}
              className={`exam-ribbon__testlet exam-ribbon__testlet--${status}`}
              aria-current={status === "active" ? "step" : undefined}
            >
              <span className="exam-ribbon__icon">
                {status === "done" ? <DoneIcon /> : status === "active" ? <PinIcon /> : <LockIcon />}
              </span>
              Testlet {i + 1}
              <span className="exam-sr-only">
                {" "}
                of {testletCount}, {label}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="exam-ribbon__actions">
        <button type="button" className="exam-ribbon__view" onClick={props.onSwitchView}>
          CPA Bear View
        </button>
        <button type="button" className="exam-ribbon__close" onClick={props.onClose}>
          Close Practice Test
        </button>
      </div>
    </header>
  );
}
