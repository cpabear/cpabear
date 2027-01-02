import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import type { ExamSection } from "@cpabear/core/sections";
import styles from "./stack.module.css";

/** An exam section's flashcards, to stand on a shelf beside its book and its
 *  clipboard (src/components/SectionIndex/ShelfItem.tsx): a small stack of
 *  cards, with the section's bear looking out from behind it. The stack fans
 *  out a little under the mouse, or while it has the keyboard's focus or a
 *  finger on it. */
export default function Stack({
  exam: { id, code, name },
}: {
  exam: ExamSection;
}): React.JSX.Element {
  return (
    <span className={styles.stack}>
      <img
        className={styles.bear}
        src={useBaseUrl(`/img/flashcards/bear-${id}.webp`)}
        alt=""
        width={96}
        height={96}
      />
      <span className={styles.under} />
      <span className={styles.under} />
      <span className={styles.card}>
        <span className={`cpab-code ${styles.code}`}>{code}</span>{" "}
        <span className={styles.name}>{name}</span>
      </span>
    </span>
  );
}
