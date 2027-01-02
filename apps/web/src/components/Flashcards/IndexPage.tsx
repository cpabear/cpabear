import React from "react";
import Layout from "@theme/Layout";
import type { FlashcardCatalog } from "@cpabear/core/flashcards/types";
import { chaptersOf, plural } from "@cpabear/core/picks";
import { examSection } from "@cpabear/core/sections";
import page from "@site/src/components/SectionIndex/page.module.css";
import { SectionCard } from "./SectionCard";
import { countCards } from "@cpabear/core/flashcards/session";
import styles from "./index.module.css";

/** /flashcards: the six exam sections, each a small stack of cards that leads
 *  to the section's flashcards. */
export default function IndexPage({ catalog }: { catalog: FlashcardCatalog }): React.JSX.Element {
  const total = catalog.reduce((sum, section) => sum + countCards(chaptersOf(section)), 0);
  const all = `${(Math.floor(total / 100) * 100).toLocaleString("en-US")}`;
  return (
    <Layout
      title="Free CPA Exam Flashcards"
      description={`${all}+ free CPA exam flashcards for FAR, AUD, REG, BAR, ISC, and TCP, by chapter: key terms, rules, formulas, and journal entries. No paywall, no account.`}
    >
      <main className={page.page} data-pagefind-ignore="all">
        <h1 className={page.title}>Flashcards</h1>
        <p className={page.lead}>
          More than {all} cards on the key ideas of every chapter, 100% free. Open a section to
          study all of it, or pick its chapters.
        </p>
        <ul className={styles.decks}>
          {catalog.map((section) => (
            <li key={section.id}>
              <SectionCard
                exam={examSection(section.id)}
                detail={plural(countCards(chaptersOf(section)), "card")}
              />
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
