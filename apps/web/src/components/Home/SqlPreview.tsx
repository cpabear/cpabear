import Link from "@docusaurus/Link";
import { ArrowRight, BookOpen } from "lucide-react";
import SqlBlock from "@site/src/components/SqlBlock";
import bearJoiningTables from "../../../../../videos/pictures/sql-table-join.webp";
import { SectionHeading, useHomeContent } from "./shared";
import styles from "./styles.module.css";

// The runnable SQL of the ISC chapters (src/components/SqlBlock), with a query
// to change and run. The bear is the one beside the chapters' text, from the
// videos' pictures.

export default function SqlPreview() {
  const { db, code, html } = useHomeContent().query;
  return (
    <div className={styles.sql}>
      <SectionHeading id="sql" title="Learn SQL by running it">
        ISC asks what a query returns, and whether it is the right one. In its
        textbook&apos;s SQL chapters, you can change a query and run it on the
        page, with nothing to install. Try one here.
      </SectionHeading>

      <div className={styles.sqlGrid}>
        <img
          className={styles.sqlBear}
          src={bearJoiningTables}
          alt=""
          width={875}
          height={849}
          loading="lazy"
        />
        <div className={styles.sqlBlock}>
          <SqlBlock db={db} code={code} html={html} />
        </div>
      </div>

      <div className={styles.more}>
        <Link to="/textbooks/isc/data-management/sql-queries" className={styles.moreLink}>
          <BookOpen size={18} aria-hidden="true" />
          <span>Read the first SQL chapter</span>
          <ArrowRight size={18} className={styles.moreArrow} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
