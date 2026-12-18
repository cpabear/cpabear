import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { ArrowRight } from "lucide-react";
import { EXAM_SECTIONS, examSection } from "@site/src/components/sections";
import type { PracticeTotals } from "@site/plugins/practice-pages";
import styles from "./styles.module.css";

// Parts shared by the practice pages (PracticeIndex.tsx and
// PracticeSectionPage.tsx), which plugins/practice-pages.ts adds.

const number = (n: number) => n.toLocaleString("en-US");

/** "1 question", "12 questions". */
export function plural(n: number, one: string, many = `${one}s`): string {
  return `${number(n)} ${n === 1 ? one : many}`;
}

/** "a, b, and c". */
function list(items: string[]): string {
  if (items.length <= 2) return items.join(" and ");
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

/** What questions a section or a chapter has, leaving out the kinds it has
 *  none of: "32 multiple-choice questions (8 in the review set) and 2
 *  open-ended questions". A section's review questions are in its
 *  chapters' review sets, and its practice set questions in its chapters'
 *  practice sets. */
export function totalsLine(
  totals: Omit<PracticeTotals, "chapters" | "sets"> & { sets?: number },
  section = false,
): string {
  const parts: string[] = [];
  const mcq = totals.multipleChoice + totals.review;
  if (mcq > 0) {
    const review =
      totals.review > 0
        ? ` (${number(totals.review)} in ${section ? "the chapters' review sets" : "the review set"})`
        : "";
    parts.push(`${plural(mcq, "multiple-choice question")}${review}`);
  }
  if (totals.problems > 0) parts.push(plural(totals.problems, "open-ended question"));
  if (totals.exercises > 0) parts.push(plural(totals.exercises, "review exercise"));
  if (totals.sets) parts.push(`${plural(totals.sets, "question")} in practice sets`);
  return list(parts);
}

/** The six sections as a row of links, each with its icon and code. */
export function SectionTabs({ current }: { current?: string }) {
  return (
    <nav className={styles.tabs} aria-label="Exam sections">
      {EXAM_SECTIONS.map(({ id, code, name, icon: Icon, practice }) => (
        <Link
          key={id}
          to={practice}
          className={clsx(styles.tab, id === current && styles.tabCurrent)}
          aria-current={id === current ? "page" : undefined}
          title={name}
        >
          <Icon size={16} aria-hidden />
          {code}
        </Link>
      ))}
    </nav>
  );
}

/** A text link with an arrow icon after it. */
export function ArrowLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className={styles.arrowLink}>
      {children}
      <ArrowRight size={14} aria-hidden />
    </Link>
  );
}

export function SectionIcon({ id, size = 20 }: { id: string; size?: number }) {
  const { icon: Icon } = examSection(id);
  return <Icon size={size} aria-hidden className={styles.sectionIcon} />;
}

export { styles };
