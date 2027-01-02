import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import type { ExamSection } from "@cpabear/core/sections";
import CoverPattern from "./CoverPattern";
import styles from "./styles.module.css";

// An exam section's textbook. All six have one binding, with the section's bear
// on the cover, over a pattern that is filled for a core section and outlined
// for a discipline. A book opens a little under the mouse, or while it has the
// keyboard's focus or a finger on it.

export default function Book({
  exam: { id, code, name, discipline },
}: {
  exam: ExamSection;
}): React.JSX.Element {
  return (
    <span className={styles.book}>
      {/* From the back cover up; the cover and the first two leaves turn on the
          spine. */}
      <span className={styles.pages} />
      <span className={styles.leaf} />
      <span className={styles.leaf} />
      <span className={styles.cover}>
        <span className={styles.front}>
          <CoverPattern
            book={id}
            outlined={discipline}
            className={clsx(styles.pattern, discipline && styles.outlined)}
          />
          <span className={clsx("cpab-code", styles.code)}>{code}</span>{" "}
          <span className={styles.name}>{name}</span>
          <img
            className={styles.bear}
            src={useBaseUrl(`/img/home/sections/bear-${id}.webp`)}
            alt=""
            width={112}
            height={112}
          />
        </span>
        <span className={styles.inside} />
      </span>
    </span>
  );
}
