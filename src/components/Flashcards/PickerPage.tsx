import React, { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { ArrowRight, Check, Minus, Shuffle } from "lucide-react";
import type { FlashcardCatalog, FlashcardChapter } from "@site/plugins/flashcards";
import { EXAM_SECTIONS, examSection } from "@site/src/components/sections";
import {
  chaptersOf,
  countCards,
  newSeed,
  number,
  pickerUrl,
  plural,
  readDeck,
  studyUrl,
  writeDeck,
} from "./session";
import styles from "./picker.module.css";

/**
 * /flashcards (a prototype): what to study. The reader ticks a whole exam
 * section, a part of the book, or any chapters, from one section or several,
 * and a dock at the foot of the window starts them. A chapter's own Study
 * link starts it alone. The page's address holds the section on show and the
 * chapters ticked, so they are still there when the reader comes back.
 */

export default function PickerPage({ catalog }: { catalog: FlashcardCatalog }): React.JSX.Element {
  const history = useHistory();
  const isBrowser = useIsBrowser();
  const { search, key: entry } = useLocation();

  // The static page has no query, so the first render in the browser must
  // not read it either.
  const params = new URLSearchParams(isBrowser ? search : "");
  const picks = useMemo(
    () => readDeck(catalog, isBrowser ? new URLSearchParams(search).get("deck") : null),
    [catalog, isBrowser, search],
  );
  const picked = useMemo(
    () => new Set(picks.flatMap((pick) => pick.chapters.map((chapter) => chapter.uid))),
    [picks],
  );
  const wanted = params.get("section") ?? picks[0]?.exam;
  const section = catalog.find((s) => s.id === wanted) ?? catalog[0];
  const { code, name } = examSection(section.id);
  const all = chaptersOf(section);

  // The navbar's menu opens a section on this same page, from its top.
  useEffect(() => {
    if (history.action === "PUSH") window.scrollTo({ top: 0 });
  }, [entry, history]);

  const show = (exam: string) => history.replace(pickerUrl(exam, writeDeck(catalog, picked)));
  /** Ticks the chapters, or clears them when they are all ticked. */
  const toggle = (chapters: FlashcardChapter[]) => {
    const next = new Set(picked);
    const clear = chapters.every((chapter) => next.has(chapter.uid));
    for (const { uid } of chapters) {
      if (clear) next.delete(uid);
      else next.add(uid);
    }
    history.replace(pickerUrl(section.id, writeDeck(catalog, next)));
  };

  return (
    <Layout title="Flashcards" description="Flashcards for the CPA exam, by chapter." noFooter>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page} data-pagefind-ignore="all">
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Flashcards</h1>
            <p className={styles.lead}>
              The key ideas of every chapter, a question on the front and its answer on the back.
              Study a whole section, a few chapters, or just one.
            </p>
          </div>
          <img
            key={section.id}
            className={styles.bear}
            src={useBaseUrl(`/img/home/sections/bear-${section.id}.webp`)}
            alt=""
            width={112}
            height={112}
          />
        </header>

        <nav className={styles.tabs} aria-label="Exam sections">
          {EXAM_SECTIONS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={clsx(styles.tab, tab.id === section.id && styles.tabCurrent)}
              aria-pressed={tab.id === section.id}
              title={tab.name}
              onClick={() => show(tab.id)}
            >
              {tab.code}
              {picks.some((pick) => pick.exam === tab.id) ? (
                <span className={styles.tabDot} role="img" aria-label="has chapters picked" />
              ) : null}
            </button>
          ))}
        </nav>

        <div className={clsx(styles.row, styles.whole)}>
          <Tick chapters={all} picked={picked} onToggle={toggle}>
            All of {name} ({code})
          </Tick>
          <RowEnd cards={countCards(all)} deck={section.id} name={name} />
        </div>

        {section.parts.map((part) => (
          <section key={part.label} className={styles.part} aria-label={part.label}>
            <div className={styles.partHead}>
              <Tick chapters={part.chapters} picked={picked} onToggle={toggle}>
                {part.label}
              </Tick>
            </div>
            <ul className={styles.chapters}>
              {part.chapters.map((chapter) => (
                <li key={chapter.uid} className={styles.row}>
                  <Tick chapters={[chapter]} picked={picked} onToggle={toggle}>
                    {chapter.title}
                  </Tick>
                  <RowEnd cards={chapter.cards} deck={chapter.uid} name={chapter.title} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <Dock
          deck={writeDeck(catalog, picked)}
          chapters={picks.flatMap((pick) => pick.chapters)}
          onClear={() => history.replace(pickerUrl(section.id, ""))}
        />
      </main>
    </Layout>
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
  chapters: FlashcardChapter[];
  picked: ReadonlySet<string>;
  onToggle: (chapters: FlashcardChapter[]) => void;
  children: React.ReactNode;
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
        onChange={() => onToggle(chapters)}
      />
      <span className={styles.box} data-on={on || some ? "" : undefined} aria-hidden>
        {on ? <Check size={12} strokeWidth={3} /> : some ? <Minus size={12} strokeWidth={3} /> : null}
      </span>
      <span>{children}</span>
    </label>
  );
}

/** The end of a row: how many cards it has, and in its place while the row
 *  is hovered or focused, a link that studies it alone. */
function RowEnd({ cards, deck, name }: { cards: number; deck: string; name: string }) {
  return (
    <span className={styles.rowEnd}>
      <span className={styles.count}>
        {number(cards)}
        <span className={styles.hidden}> cards</span>
      </span>
      <Link to={studyUrl(deck, null)} className={styles.study} aria-label={`Study ${name}`}>
        Study
        <ArrowRight size={15} aria-hidden />
      </Link>
    </span>
  );
}

/** What is ticked, and the buttons that start it. It slides up from the foot
 *  of the window with the first chapter ticked. */
function Dock({
  deck,
  chapters,
  onClear,
}: {
  deck: string;
  chapters: FlashcardChapter[];
  onClear: () => void;
}) {
  const open = chapters.length > 0;
  // A shuffled order needs a seed, picked once the page is in the browser.
  const [seed, setSeed] = useState<number | null>(null);
  useEffect(() => setSeed(newSeed()), []);
  return (
    <div className={styles.dock} data-open={open ? "" : undefined} inert={!open}>
      <p className={styles.dockText} role="status">
        {open ? (
          <>
            <span className={styles.dockName}>
              {chapters.length === 1 ? chapters[0].title : plural(chapters.length, "chapter")}
            </span>{" "}
            <span className={styles.dockCount}>{plural(countCards(chapters), "card")}</span>
          </>
        ) : null}
      </p>
      <button type="button" className={clsx(styles.button, styles.clear)} onClick={onClear}>
        Clear
      </button>
      <Link to={studyUrl(deck, seed)} className={styles.button}>
        <Shuffle size={15} aria-hidden />
        Shuffle
      </Link>
      <Link to={studyUrl(deck, null)} className={clsx(styles.button, styles.start)}>
        Study
      </Link>
    </div>
  );
}
