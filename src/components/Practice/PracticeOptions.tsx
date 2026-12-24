import React, { useId } from "react";
import {
  setPracticeView,
  setTextbookQuestions,
  usePracticeView,
  useTextbookQuestions,
  type PracticeView,
} from "./settings";
import styles from "./pages.module.css";

const VIEWS: { id: PracticeView; label: string; title: string }[] = [
  {
    id: "exam",
    label: "Exam view",
    title: "A full screen like the CPA exam's, with a clock, a calculator, and a spreadsheet",
  },
  {
    id: "book",
    label: "CPA Bear view",
    title: "One page in the book's own design, with Ask AI",
  },
];

/** How practice sets open, on one line of each section's practice page: the
 *  view, and whether they include the chapter's own questions. */
export default function PracticeOptions(): React.JSX.Element {
  const view = usePracticeView();
  const withTextbook = useTextbookQuestions();
  const labelId = useId();
  return (
    <div className={styles.options}>
      <div className={styles.views} role="group" aria-label="View">
        {VIEWS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={styles.view}
            title={option.title}
            aria-pressed={view === option.id}
            onClick={() => setPracticeView(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <label className={styles.switchRow}>
        <span id={labelId}>Include questions from the textbook</span>
        <button
          type="button"
          role="switch"
          className={styles.switch}
          aria-checked={withTextbook}
          aria-labelledby={labelId}
          onClick={() => setTextbookQuestions(!withTextbook)}
        />
      </label>
    </div>
  );
}
