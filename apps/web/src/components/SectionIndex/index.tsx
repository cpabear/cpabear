import React, { type ReactNode } from "react";
import Layout from "@theme/Layout";
import { EXAM_SECTIONS, type ExamSection } from "@cpabear/core/sections";
import ShelfItem from "./ShelfItem";
import page from "./page.module.css";
import styles from "./styles.module.css";

// The layout /textbooks and /practice share: the six exam sections on two
// shelves, the core sections over the disciplines, each a picture of what the
// page holds (a book, a clipboard) over what it counts.

const SHELVES = [
  {
    label: "Core sections",
    note: "Everyone takes all three.",
    exams: EXAM_SECTIONS.filter((exam) => !exam.discipline),
  },
  {
    label: "Disciplines",
    note: "You choose one.",
    exams: EXAM_SECTIONS.filter((exam) => exam.discipline),
  },
];

export default function SectionIndex({
  title,
  tabTitle,
  lead,
  description,
  to,
  picture,
  detail,
}: {
  title: string;
  /** The title in the browser's tab and in search results. */
  tabTitle: string;
  lead: string;
  description: string;
  to: (exam: ExamSection) => string;
  /** What stands on the shelf for a section (see ShelfItem). */
  picture: (exam: ExamSection) => ReactNode;
  /** What the section holds, a line for each: "39 chapters". */
  detail: (exam: ExamSection) => string[];
}): React.JSX.Element {
  return (
    <Layout title={tabTitle} description={description}>
      <main className={page.page}>
        <h1 className={page.title}>{title}</h1>
        <p className={page.lead}>{lead}</p>
        <div className={styles.shelves}>
          {SHELVES.map(({ label, note, exams }) => (
            <section key={label} className={styles.shelf} aria-label={label}>
              <h2 className={styles.label}>
                {label} <span>{note}</span>
              </h2>
              <ul className={styles.items}>
                {exams.map((exam) => (
                  <ShelfItem
                    key={exam.id}
                    to={to(exam)}
                    picture={picture(exam)}
                    name={exam.name}
                    detail={detail(exam)}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
