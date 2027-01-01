import { useState } from "react";
import Link from "@docusaurus/Link";
import { ArrowRight, BookOpen } from "lucide-react";
import SqlBlock from "@site/src/components/SqlBlock";
import bearJoiningTables from "../../../../../videos/pictures/sql-table-join.webp";
import { SectionHeading, useHomeContent } from "./shared";
import styles from "./styles.module.css";

// The runnable SQL of the ISC chapters (src/components/SqlBlock), with a few
// questions that an auditor would ask of the sample database. Picking one puts
// its query in the block, and says what to change before running it again. The
// bear is the one beside the chapters' text, from the videos' pictures.

/** A text with its code, which is between backticks. */
const withCode = (text: string) =>
  text.split("`").map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

export default function SqlPreview() {
  const { queries } = useHomeContent();
  const [picked, setPicked] = useState(0);
  const { db, code, html } = queries[picked];
  return (
    <div className={styles.sql}>
      <SectionHeading id="sql" title="Learn SQL by running it">
        ISC asks what a query returns, and whether it is the right one. In the
        textbook&apos;s SQL chapters, you can change a query and run it on the
        page, with nothing to install. Try one here.
      </SectionHeading>

      <div className={styles.sqlGrid}>
        <div className={styles.sqlSide}>
          <img
            className={styles.sqlBear}
            src={bearJoiningTables}
            alt=""
            width={875}
            height={849}
            loading="lazy"
          />
          <ul className={styles.sqlQuestions} aria-label="Questions to try">
            {queries.map(({ question, next }, i) => (
              <li key={question}>
                <button
                  type="button"
                  className={styles.sqlQuestion}
                  aria-pressed={i === picked}
                  onClick={() => setPicked(i)}
                >
                  {question}
                </button>
                {i === picked && <p className={styles.sqlNext}>{withCode(next)}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.sqlBlock}>
          <SqlBlock key={picked} db={db} code={code} html={html} />
        </div>
      </div>

      <div className={styles.sqlMore}>
        <Link to="/textbook/isc/data-management/sql-queries" className={styles.connectorLink}>
          <BookOpen size={18} aria-hidden="true" />
          <span>Read the first SQL chapter</span>
          <ArrowRight size={18} className={styles.connectorArrow} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
