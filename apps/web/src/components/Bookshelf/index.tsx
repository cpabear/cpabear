import React from "react";
import clsx from "clsx";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { plural } from "@site/src/components/ChapterPicker/picks";
import { useHomeContent } from "@site/src/components/Home/shared";
import SectionIndex from "@site/src/components/SectionIndex";
import CoverPattern from "./CoverPattern";
import styles from "./styles.module.css";

// /textbook, the way into all six sections of the book: a shelf of six books,
// one for each, in one binding with the section's bear on the cover, over a
// pattern that is filled for a core section and outlined for a discipline. A
// book opens a little under the mouse, or while it has the keyboard's focus or
// a finger on it.

export default function Bookshelf({
  title,
  tabTitle,
  lead,
  description,
}: {
  title: string;
  /** The title in the browser's tab and in search results. */
  tabTitle: string;
  lead: string;
  description: string;
}): React.JSX.Element {
  const { counts } = useHomeContent();
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <SectionIndex
      title={title}
      tabTitle={tabTitle}
      lead={lead}
      description={description}
      to={(exam) => exam.textbook}
      detail={(exam) => [plural(counts.chapters[exam.id], "chapter")]}
      picture={({ id, code, name }, outlined) => (
        <span className={styles.book}>
          {/* From the back cover up; the cover and the first two leaves turn
              on the spine. */}
          <span className={styles.pages} />
          <span className={styles.leaf} />
          <span className={styles.leaf} />
          <span className={styles.cover}>
            <span className={styles.front}>
              <CoverPattern
                book={id}
                outlined={outlined}
                className={clsx(styles.pattern, outlined && styles.outlined)}
              />
              <span className={clsx("cpab-code", styles.code)}>{code}</span>{" "}
              <span className={styles.name}>{name}</span>
              <img
                className={styles.bear}
                src={withBaseUrl(`/img/home/sections/bear-${id}.webp`)}
                alt=""
                width={112}
                height={112}
              />
            </span>
            <span className={styles.inside} />
          </span>
        </span>
      )}
    />
  );
}
