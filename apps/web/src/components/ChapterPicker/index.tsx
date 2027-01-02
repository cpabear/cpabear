import React, { useEffect, useRef, type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { ArrowRight, Check, Minus } from "lucide-react";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import { EXAM_SECTIONS, examSection } from "@cpabear/core/sections";
import { chaptersOf, number, type Chapter, type Pick, type Section } from "@cpabear/core/picks";
import styles from "./styles.module.css";

// An index of the book to pick chapters from, shared by the flashcards pages
// (/flashcards/<section>) and the practice pages (/practice/<section>). The
// reader ticks a whole exam section, a part of the book, or any chapters. A
// panel beside the index (StartPanel.tsx) starts them, or the section at once.

export { styles as pickerStyles };

/** The page's title, beside the exam section's bear. */
export function PageHead({
  bears,
  section,
  title,
  lead,
}: {
  /** The set of bears the page shows, a folder in static/img. */
  bears: "practice" | "flashcards";
  section: string;
  title: string;
  lead?: ReactNode;
}): React.JSX.Element {
  const bear = useBaseUrl(`/img/${bears}/bear-${section}.webp`);
  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.title}>{withCodes(title)}</h1>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </div>
      <img key={section} className={styles.bear} src={bear} alt="" width={112} height={112} />
    </header>
  );
}

/** The six sections. A dot marks one with chapters ticked, so ones out of
 *  sight are not forgotten. */
export function SectionTabs({
  current,
  picks,
  to,
}: {
  current: string;
  picks: Pick<Chapter>[];
  to: (section: string) => string;
}): React.JSX.Element {
  return (
    <nav className={styles.tabs} aria-label="Exam sections">
      {EXAM_SECTIONS.map((tab) => (
        <Link
          key={tab.id}
          to={to(tab.id)}
          className={clsx("cpab-tap", styles.tab, tab.id === current && styles.tabCurrent)}
          aria-current={tab.id === current ? "page" : undefined}
          title={tab.name}
        >
          <SectionCode>{tab.code}</SectionCode>
          {picks.some((pick) => pick.exam === tab.id) ? (
            <span className={styles.tabDot} role="img" aria-label="has chapters picked" />
          ) : null}
        </Link>
      ))}
    </nav>
  );
}

/** An exam section's chapters by part of the book, each with a checkbox, what
 *  it holds, and a link that starts it alone. */
export default function ChapterPicker<C extends Chapter>({
  section,
  picked,
  onToggle,
  count,
  unit,
  stacks = false,
  verb,
  to,
}: {
  section: Section<C>;
  picked: ReadonlySet<string>;
  /** Ticks the chapters, or clears them when they are all ticked. */
  onToggle: (chapters: C[]) => void;
  count: (chapters: C[]) => number;
  /** What is counted, for screen readers: "cards". */
  unit: string;
  /** Draws each count on a small stack of cards. */
  stacks?: boolean;
  /** The link's word: "Study". */
  verb: string;
  /** The link that starts a chapter, or the section, alone. */
  to: (list: string) => string;
}): React.JSX.Element {
  const { code, name } = examSection(section.id);
  const all = chaptersOf(section);
  const tick = (chapters: C[], label: ReactNode) => (
    <Tick chapters={chapters} picked={picked} onToggle={() => onToggle(chapters)}>
      {label}
    </Tick>
  );
  const end = (chapters: C[], list: string, label: string) => {
    const n = count(chapters);
    return (
      <span className={styles.rowEnd}>
        <span
          className={clsx(styles.count, stacks && styles.stack)}
          data-none={n === 0 ? "" : undefined}
        >
          {number(n)}
          <span className={styles.hidden}> {unit}</span>
        </span>
        {n > 0 ? (
          <Link to={to(list)} className={styles.go} aria-label={`${verb} ${label}`}>
            {verb}
            <ArrowRight size={15} aria-hidden />
          </Link>
        ) : null}
      </span>
    );
  };
  return (
    <>
      <div className={clsx(styles.row, styles.whole)}>
        {tick(all, withCodes(`All of ${name} (${code})`))}
        {end(all, section.id, name)}
      </div>
      {section.parts.map((part) => (
        <section key={part.label} className={styles.part} aria-label={part.label}>
          <div className={styles.partHead}>{tick(part.chapters, part.label)}</div>
          <ul className={styles.chapters}>
            {part.chapters.map((chapter) => (
              <li key={chapter.uid} className={styles.row}>
                {tick([chapter], chapter.title)}
                {end([chapter], chapter.uid, chapter.title)}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

/** A checkbox for one chapter, or for a group of them, which shows a dash
 *  while only some are ticked. */
function Tick({
  chapters,
  picked,
  onToggle,
  children,
}: {
  chapters: Chapter[];
  picked: ReadonlySet<string>;
  onToggle: () => void;
  children: ReactNode;
}) {
  const count = chapters.filter((chapter) => picked.has(chapter.uid)).length;
  const on = count === chapters.length;
  const some = count > 0 && !on;
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (input.current) input.current.indeterminate = some;
  }, [some]);
  return (
    <label className={styles.tick}>
      <input
        ref={input}
        type="checkbox"
        className={styles.input}
        checked={on}
        onChange={onToggle}
      />
      <span className={styles.box} data-on={on || some ? "" : undefined} aria-hidden>
        {on ? <Check size={12} strokeWidth={3} /> : some ? <Minus size={12} strokeWidth={3} /> : null}
      </span>
      <span>{children}</span>
    </label>
  );
}
