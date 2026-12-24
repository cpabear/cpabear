import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import type { FlashcardCatalog } from "@site/plugins/flashcards";
import { chaptersOf, plural } from "@site/src/components/ChapterPicker/picks";
import SectionCode from "@site/src/components/SectionCode";
import { examSection } from "@site/src/components/sections";
import SampleCard from "./SampleCard";
import { countCards } from "./session";
import styles from "./index.module.css";

/** /flashcards: the six exam sections, each a small stack with a card of its
 *  own on top to turn over, over a link to the section's flashcards. */
export default function IndexPage({ catalog }: { catalog: FlashcardCatalog }): React.JSX.Element {
  const total = catalog.reduce((sum, section) => sum + countCards(chaptersOf(section)), 0);
  const all = `${(Math.floor(total / 100) * 100).toLocaleString("en-US")}`;
  return (
    <Layout
      title="Free CPA Exam Flashcards"
      description={`${all}+ free CPA exam flashcards for FAR, AUD, REG, BAR, ISC, and TCP, by chapter: key terms, rules, formulas, and journal entries. No paywall, no account.`}
    >
      <main className={styles.page} data-pagefind-ignore="all">
        <h1 className={styles.title}>Flashcards</h1>
        <p className={styles.lead}>
          More than {all} cards on the key ideas of every chapter, 100% free. Turn one over, or open
          a section to pick its chapters.
        </p>
        <ul className={styles.decks}>
          {catalog.map((section) => {
            const { code, name, flashcards } = examSection(section.id);
            return (
              <li key={section.id}>
                {section.sample ? <SampleCard section={section.id} card={section.sample} /> : null}
                <Link to={flashcards} className={styles.section}>
                  <strong>
                    <SectionCode>{code}</SectionCode>
                  </strong>{" "}
                  <span>{name}</span>
                  <span className={styles.detail}>{plural(countCards(chaptersOf(section)), "card")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </Layout>
  );
}
