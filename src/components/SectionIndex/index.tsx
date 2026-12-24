import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { EXAM_SECTIONS, type ExamSection } from "@site/src/components/sections";
import styles from "./styles.module.css";

/** A page that leads to the six exam sections, each under its bear:
 *  /practice. */
export default function SectionIndex({
  title,
  lead,
  tabTitle,
  description,
  to,
  detail,
}: {
  title: string;
  lead: string;
  /** The title in the browser's tab and in search results. */
  tabTitle: string;
  description: string;
  to: (exam: ExamSection) => string;
  /** What the section holds: "53 chapters". */
  detail: (exam: ExamSection) => string;
}): React.JSX.Element {
  return (
    <Layout title={tabTitle} description={description}>
      <main className={styles.page}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
        <ul className={styles.sections}>
          {EXAM_SECTIONS.map((exam) => (
            <li key={exam.id}>
              <Link to={to(exam)} className={styles.section}>
                <img
                  className={styles.bear}
                  src={useBaseUrl(`/img/home/sections/bear-${exam.id}.webp`)}
                  alt=""
                  width={96}
                  height={96}
                />
                <span>
                  <span className={styles.name}>{exam.name}</span>
                  <span className={styles.detail}>{detail(exam)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
