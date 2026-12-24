import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import type { PracticeIndexProps } from "@site/plugins/practice-pages";
import { EXAM_SECTIONS, type ExamSection } from "@site/src/components/sections";
import { plural, useCount } from "./counts";
import styles from "./pages.module.css";

/** /practice: the six exam sections, each leading to its practice page. */
export default function PracticeIndex({ sections }: PracticeIndexProps): React.JSX.Element {
  const count = useCount();
  return (
    <Layout
      title="Practice questions"
      description="Practice questions for all six sections of the CPA exam, chapter by chapter."
    >
      <main className={styles.page}>
        <h1 className={styles.title}>Practice</h1>
        <ul className={styles.sections}>
          {EXAM_SECTIONS.map((exam) => {
            const section = sections.find(({ id }) => id === exam.id);
            return (
              <li key={exam.id}>
                <SectionLink exam={exam} questions={section ? count(section.counts) : 0} />
              </li>
            );
          })}
        </ul>
      </main>
    </Layout>
  );
}

function SectionLink({ exam, questions }: { exam: ExamSection; questions: number }) {
  return (
    <Link to={exam.practice} className={styles.section}>
      <img
        className={styles.bear}
        src={useBaseUrl(`/img/home/sections/bear-${exam.id}.webp`)}
        alt=""
        width={96}
        height={96}
      />
      <span>
        <span className={styles.sectionName}>{exam.name}</span>
        <span className={styles.sectionCount}>{plural(questions, "question")}</span>
      </span>
    </Link>
  );
}
