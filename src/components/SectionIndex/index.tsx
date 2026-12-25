import React, { type ReactNode } from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { EXAM_SECTIONS, type ExamSection } from "@site/src/components/sections";
import styles from "./styles.module.css";

// The layout /textbook and /practice share: the six exam sections on two
// shelves, the core sections over the disciplines, each a picture of what the
// page holds (a book, a clipboard) over what it counts.

const SHELVES = [
  {
    label: "Core sections",
    note: "Everyone takes all three.",
    exams: EXAM_SECTIONS.slice(0, 3),
    discipline: false,
  },
  { label: "Disciplines", note: "You choose one.", exams: EXAM_SECTIONS.slice(3), discipline: true },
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
  /** What stands on the shelf for a section, as wide as its place there. Its
   *  sizes are in em, a twelfth of that width. */
  picture: (exam: ExamSection, discipline: boolean) => ReactNode;
  /** What the section holds, a line for each: "39 chapters". */
  detail: (exam: ExamSection) => string[];
}): React.JSX.Element {
  return (
    <Layout title={tabTitle} description={description}>
      <main className={styles.page}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
        <div className={styles.shelves}>
          {SHELVES.map(({ label, note, exams, discipline }) => (
            <section key={label} className={styles.shelf} aria-label={label}>
              <h2 className={styles.label}>
                {label} <span>{note}</span>
              </h2>
              <ul className={styles.items}>
                {exams.map((exam) => (
                  <li key={exam.id}>
                    <Link to={to(exam)} className={styles.link}>
                      <span className={styles.picture}>{picture(exam, discipline)}</span>
                      {/* On phones, a picture is too small for the name. */}
                      <span className={styles.caption}>{exam.name}</span>
                      <span className={styles.detail}>
                        {detail(exam).map((line) => (
                          <span key={line}>{line} </span>
                        ))}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
