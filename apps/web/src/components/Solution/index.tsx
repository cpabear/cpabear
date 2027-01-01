import React, { type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./styles.module.css";

/**
 * An answer behind a "Show answer" toggle, with no box around it. Chapters
 * put the solution of a practice problem in <Solution>, and an open-ended
 * practice question (src/components/PracticeQuestion) has its answer in one.
 *
 * The toggle is a native <details>, so it works before the page's scripts
 * load, and the answer is in the page for search and for a reader's
 * browser to find.
 */
export default function Solution({
  children,
}: {
  children?: ReactNode;
}): React.JSX.Element {
  return (
    <details className={styles.answer}>
      <summary className={styles.toggle}>
        <span className={styles.show}>Show answer</span>
        <span className={styles.hide}>Hide answer</span>
        <ChevronDown className={styles.chevron} aria-hidden />
      </summary>
      <div className={styles.answerText}>{children}</div>
    </details>
  );
}
