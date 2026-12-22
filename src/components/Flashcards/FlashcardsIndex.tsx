import React, { useEffect, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import { ArrowRight } from "lucide-react";
import { EXAM_SECTIONS, examSection } from "@site/src/components/sections";
import type { FlashcardsIndexProps } from "@site/plugins/flashcards";
import { deckLine, plural } from "./cards";
import styles from "./styles.module.css";

/**
 * /flashcards (a prototype): the chapters' decks, by exam section and part
 * of the book.
 */

export default function FlashcardsIndex({ sections }: FlashcardsIndexProps): React.JSX.Element {
  const [current, setCurrent] = useState("far");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("section");
    if (wanted && sections.some((section) => section.id === wanted)) setCurrent(wanted);
  }, [sections]);

  const pick = (id: string) => {
    setCurrent(id);
    const url = new URL(window.location.href);
    url.searchParams.set("section", id);
    window.history.replaceState(window.history.state, "", url);
  };

  const section = sections.find((s) => s.id === current) ?? sections[0];
  const { name } = examSection(section.id);
  const decks = section.parts.flatMap((part) => part.decks);
  const cards = decks.reduce((sum, deck) => sum + deck.recall + deck.problems, 0);

  return (
    <Layout title="Flashcards" description="Flashcards for the CPA exam, by chapter.">
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page} data-pagefind-ignore="all">
        <header className={styles.header}>
          <p className={styles.kicker}>Prototype</p>
          <h1 className={styles.title}>Flashcards</h1>
          <p className={styles.lead}>
            Each deck holds a chapter's key ideas, and its open-ended questions with their
            answers. Read the front, answer it in your head, and turn the card over to check.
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
            {plural(decks.length, "deck")} with {plural(cards, "card")}
          </span>
        </p>

        {section.parts.map((part) => (
          <section key={part.label} className={styles.part}>
            <h2 className={styles.partTitle}>{part.label}</h2>
            <ul className={styles.decks}>
              {part.decks.map((deck) => (
                <li key={deck.uid} className={styles.deck}>
                  <div className={styles.deckText}>
                    <Link to={deck.url} className={styles.deckTitle}>
                      {deck.title}
                    </Link>
                    <span className={styles.deckMeta}>{deckLine(deck)}</span>
                  </div>
                  <Link to={deck.url} className={styles.arrowLink} aria-label={`Study ${deck.title}`}>
                    Study
                    <ArrowRight size={14} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
