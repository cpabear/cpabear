import React, { useEffect, useId, useRef, type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { ArrowRight, Check, Minus, X, Zap, type LucideIcon } from "lucide-react";
import { BorderBeam } from "@site/src/components/magicui/border-beam";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import { EXAM_SECTIONS, examSection } from "@cpabear/core/sections";
import { chaptersOf, number, type Chapter, type Pick, type Section } from "@cpabear/core/picks";
import styles from "./styles.module.css";

// An index of the book to pick chapters from, shared by the flashcards page
// (/flashcards) and the practice pages (/practice/<section>). The reader ticks
// a whole exam section, a part of the book, or any chapters, and a dock at the
// foot of the window starts them. Quick start, under the title, starts the
// section at once, with nothing to tick. One of the two is the page's main
// button at a time, filled and with a light around its edge: Quick start until
// something is ticked, and the dock's from then on.

export { styles as pickerStyles };

/** The page's title, beside the exam section's bear. */
export function PageHead({
  bears,
  section,
  title,
  lead,
  quickStart,
  picking,
}: {
  /** The set of bears the page shows, a folder in static/img. */
  bears: "practice" | "flashcards";
  section: string;
  title: string;
  lead?: ReactNode;
  /** What Quick start opens, and what that is, in a few words. */
  quickStart: { to: string; detail: string };
  /** Something is ticked, so the dock's button is the one to press, and Quick
   *  start steps back to a quiet gray. */
  picking: boolean;
}): React.JSX.Element {
  const detailId = useId();
  const bear = useBaseUrl(`/img/${bears}/bear-${section}.webp`);
  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.title}>{withCodes(title)}</h1>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
        <div className={styles.quick}>
          <Link
            to={quickStart.to}
            className={clsx(
              styles.button,
              picking ? styles.quiet : styles.start,
              styles.quickButton,
            )}
            aria-describedby={detailId}
          >
            <Zap size={16} aria-hidden />
            Quick start
            {picking ? null : <Light />}
          </Link>
          <span id={detailId} className={styles.quickDetail}>
            {withCodes(quickStart.detail)}
          </span>
        </div>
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
  /** Changes the page's address in place, for a page that holds them all. */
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

/** What is ticked, and the buttons that start it. It slides up from the foot
 *  of the window with the first chapter ticked. */
export function Dock({
  name,
  detail,
  mark,
  onClear,
  children,
}: {
  /** What is ticked, or null for nothing. */
  name: string | null;
  detail: string;
  /** A picture of it, before its name. */
  mark?: ReactNode;
  onClear: () => void;
  /** The buttons that start it. */
  children: ReactNode;
}): React.JSX.Element {
  const open = name !== null;
  return (
    <div className={styles.dock} data-open={open ? "" : undefined} inert={!open}>
      {open ? mark : null}
      <p className={styles.dockText} role="status">
        {open ? (
          <>
            <span className={styles.dockName}>{withCodes(name)}</span>{" "}
            <span className={styles.dockCount}>{detail}</span>
          </>
        ) : null}
      </p>
      <button
        type="button"
        className={clsx("cpab-tap", styles.button, styles.clear)}
        onClick={onClear}
      >
        <X size={16} aria-hidden />
        Clear
      </button>
      {children}
    </div>
  );
}

/** The dock's main button, filled, with a light that moves around its edge. */
export function StartButton({
  to,
  icon: Icon,
  children,
}: {
  /** What it opens, or null while there is nothing to start. */
  to: string | null;
  icon: LucideIcon;
  children: ReactNode;
}): React.JSX.Element {
  const className = clsx(styles.button, styles.start);
  const label = (
    <>
      <Icon size={16} aria-hidden />
      {children}
    </>
  );
  return to === null ? (
    <span className={className} aria-disabled="true">
      {label}
    </span>
  ) : (
    <Link to={to} className={className}>
      {label}
      <Light />
    </Link>
  );
}

/** The light that moves around the edge of the page's main button. */
function Light() {
  return (
    <BorderBeam
      className={styles.beam}
      size={64}
      duration={5}
      borderWidth={2}
      colorFrom="transparent"
      colorTo="var(--cpab-highlight)"
    />
  );
}
