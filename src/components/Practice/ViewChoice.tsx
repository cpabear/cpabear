import React, { useId } from "react";
import { setPracticeView, usePracticeView, type PracticeView } from "./view";
import styles from "./styles.module.css";

const VIEWS: { id: PracticeView; label: string; text: string }[] = [
  {
    id: "exam",
    label: "Exam view",
    text: "A full screen laid out like the CPA exam's, with a clock, a calculator, and a spreadsheet. It is not affiliated with or endorsed by the AICPA, NASBA, or Prometric.",
  },
  {
    id: "book",
    label: "CPA Bear view",
    text: "The questions as one page in the book's own design, with explanations as you answer and Ask AI. It has no clock, calculator, or spreadsheet.",
  },
];

/**
 * The view practice sets open in, on each section's practice page. Desktop
 * only: phones have no room for the exam's screen (view.ts).
 */
export default function ViewChoice(): React.JSX.Element {
  const view = usePracticeView();
  const id = useId();
  return (
    <div className={styles.viewChoice}>
      <div id={id} className={styles.viewLabel}>
        Open practice sets in
      </div>
      <div className={styles.viewOptions} role="group" aria-labelledby={id}>
        {VIEWS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={styles.viewOption}
            aria-pressed={view === option.id}
            onClick={() => setPracticeView(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className={styles.viewText}>{VIEWS.find((option) => option.id === view)?.text}</p>
    </div>
  );
}
