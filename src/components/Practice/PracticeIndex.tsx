import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { examSection } from "@site/src/components/sections";
import type { PracticeIndexProps } from "@site/plugins/practice-pages";
import { SectionIcon, plural, styles, totalsLine } from ".";

/** /practice: the six exam sections, each linking to its practice page. */
export default function PracticeIndex({ sections }: PracticeIndexProps): React.JSX.Element {
  const total = sections.reduce(
    (sum, s) =>
      sum + s.totals.multipleChoice + s.totals.review + s.totals.problems + s.totals.exercises + s.totals.sets,
    0,
  );
  return (
    <Layout title="Practice questions" description="Practice questions for all six sections of the CPA exam, chapter by chapter.">
      <main className={styles.page}>
        <header className={styles.header}>
          <h1 className={styles.title}>Practice</h1>
          <p className={styles.lead}>
            {plural(total, "practice question")} across the six exam sections: in the
            chapters, at the end of the sections they test, and in practice sets kept
            apart from the book. Pick a section to see its questions chapter by chapter.
          </p>
        </header>
        <ul className={styles.chapters}>
          {sections.map((section) => {
            const { code, name, practice } = examSection(section.id);
            return (
              <li key={section.id} className={styles.chapter}>
                <SectionIcon id={section.id} />
                <div className={styles.chapterText}>
                  <Link to={practice} className={styles.chapterTitle}>
                    {name} ({code})
                  </Link>
                  <span className={styles.chapterMeta}>
                    {plural(section.totals.chapters, "chapter")} with {totalsLine(section.totals, true)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </main>
    </Layout>
  );
}
