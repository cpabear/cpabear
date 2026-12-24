import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { ArrowRight } from "lucide-react";
import type { PracticePageProps } from "@site/plugins/practice-pages";
import { EXAM_SECTIONS, examSection } from "@site/src/components/sections";
import PracticeOptions from "./PracticeOptions";
import { useCount } from "./counts";
import styles from "./pages.module.css";

/**
 * /practice/<section>, from the navbar's Practice menu: how practice sets
 * open, and every chapter of the section by part of the book, each a link to
 * its practice set with the number of questions the set opens with.
 */
export default function PracticeSectionPage({ section }: PracticePageProps): React.JSX.Element {
  const { code, name } = examSection(section.id);
  const count = useCount();
  return (
    <Layout
      title={`${code} practice questions`}
      description={`Practice questions for ${name} (${code}) on the CPA exam, chapter by chapter.`}
    >
      <main className={styles.page}>
        <nav className={styles.tabs} aria-label="Exam sections">
          {EXAM_SECTIONS.map((tab) => (
            <Link
              key={tab.id}
              to={tab.practice}
              className={clsx(styles.tab, tab.id === section.id && styles.tabCurrent)}
              aria-current={tab.id === section.id ? "page" : undefined}
              title={tab.name}
            >
              {tab.code}
            </Link>
          ))}
        </nav>
        <h1 className={styles.title}>{name}</h1>
        <PracticeOptions />

        {section.parts.map((part) => (
          <section key={part.label} className={styles.part} aria-label={part.label}>
            <h2 className={styles.partTitle}>{part.label}</h2>
            <ul className={styles.chapters}>
              {part.chapters.map((chapter) => (
                <li key={chapter.url}>
                  <Link to={chapter.url} className={styles.row}>
                    <span>{chapter.title}</span>
                    <span className={styles.rowEnd}>
                      <span className={styles.count}>
                        {count(chapter)}
                        <span className={styles.hidden}> questions</span>
                      </span>
                      <ArrowRight size={15} className={styles.arrow} aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className={styles.note}>
          The exam view is not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
        </p>
      </main>
    </Layout>
  );
}
