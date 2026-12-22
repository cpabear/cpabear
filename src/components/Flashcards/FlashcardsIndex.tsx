import React, { useEffect, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import { ArrowRight } from "lucide-react";
import { EXAM_SECTIONS, examSection } from "@site/src/components/sections";
import type { FlashcardsIndexProps } from "@site/plugins/flashcards";
import { deckLine, deckSize, number, plural } from "./cards";
import { deckProgress, loadStore, type Store } from "./schedule";
import styles from "./styles.module.css";

/**
 * /flashcards (a prototype): a deck for every chapter, by exam section and
 * part of the book, with what this browser has studied and what is due.
 */

export default function FlashcardsIndex({ sections }: FlashcardsIndexProps): React.JSX.Element {
  const [current, setCurrent] = useState("far");
  const [store, setStore] = useState<Store | null>(null);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("section");
    if (wanted && sections.some((section) => section.id === wanted)) setCurrent(wanted);
    setStore(loadStore());
  }, [sections]);

  const pick = (id: string) => {
    setCurrent(id);
    const url = new URL(window.location.href);
    url.searchParams.set("section", id);
    window.history.replaceState(window.history.state, "", url);
  };

  const section = sections.find((s) => s.id === current) ?? sections[0];
  const { code, name } = examSection(section.id);
  const decks = section.parts.flatMap((part) => part.decks).filter((deck) => deckSize(deck) > 0);
  const cards = decks.reduce((sum, deck) => sum + deckSize(deck), 0);
  const due = store ? decks.reduce((sum, deck) => sum + deckProgress(store, deck.uid).due, 0) : 0;

  return (
    <Layout title="Flashcards" description="Flashcards for the CPA exam, a deck for every chapter.">
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page} data-pagefind-ignore="all">
        <header className={styles.header}>
          <p className={styles.kicker}>Prototype</p>
          <h1 className={styles.title}>Flashcards</h1>
          <p className={styles.lead}>
            A deck for every chapter: its key ideas, its open-ended questions with their
            answers, and its multiple-choice questions. Grade yourself after each card,
            and cards you know come back less often while cards you miss come back soon.
            Progress is saved in this browser.
          </p>
        </header>

        <nav className={styles.tabs} aria-label="Exam sections">
          {EXAM_SECTIONS.map(({ id, code: tabCode, name: tabName, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={clsx(styles.tab, id === section.id && styles.tabCurrent)}
              aria-pressed={id === section.id}
              title={tabName}
              onClick={() => pick(id)}
            >
              <Icon size={16} aria-hidden />
              {tabCode}
            </button>
          ))}
        </nav>

        <p className={styles.sectionLine}>
          <span className={styles.sectionName}>{name}</span>
          <span>
            {decks.length > 0
              ? `${plural(decks.length, "deck")} with ${plural(cards, "card")}`
              : `No ${code} decks yet`}
            {due > 0 ? (
              <>
                {"; "}
                <span className={styles.due}>{number(due)} due</span>
              </>
            ) : null}
          </span>
        </p>

        {section.parts.map((part) => {
          const shown = part.decks.filter((deck) => deckSize(deck) > 0);
          if (shown.length === 0) return null;
          return (
            <section key={part.label} className={styles.part}>
              <h2 className={styles.partTitle}>{part.label}</h2>
              <ul className={styles.decks}>
                {shown.map((deck) => {
                  const progress = store ? deckProgress(store, deck.uid) : null;
                  const size = deckSize(deck);
                  return (
                    <li key={deck.uid} className={styles.deck}>
                      <div className={styles.deckText}>
                        <Link to={deck.url} className={styles.deckTitle}>
                          {deck.title}
                        </Link>
                        <span className={styles.deckMeta}>{deckLine(deck)}</span>
                      </div>
                      <div className={styles.deckSide}>
                        {progress && progress.studied > 0 ? (
                          <span className={styles.deckProgress}>
                            {progress.due > 0 ? (
                              <span className={styles.due}>{number(progress.due)} due</span>
                            ) : null}
                            <span>
                              {number(Math.min(progress.studied, size))} of {number(size)} studied
                            </span>
                          </span>
                        ) : null}
                        <Link to={deck.url} className={styles.arrowLink} aria-label={`Study ${deck.title}`}>
                          Study
                          <ArrowRight size={14} aria-hidden />
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </main>
    </Layout>
  );
}
