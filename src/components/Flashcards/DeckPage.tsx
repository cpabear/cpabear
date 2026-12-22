import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useLocation } from "@docusaurus/router";
import { ArrowLeft, Shuffle } from "lucide-react";
import type { DeckPageProps } from "@site/plugins/flashcards";
import { examSection } from "@site/src/components/sections";
import { deckLine, ideaCards, loadProblemCards, shuffled, type StudyCard } from "./cards";
import Outline from "./Outline";
import Study from "./Study";
import styles from "./styles.module.css";

/**
 * /flashcards/<chapter> (a prototype): one chapter's deck.
 *
 * The page's address holds the whole state. Without a card it shows the
 * deck's outline, every card by name, and `?card=<id>` studies that card
 * (Study.tsx). Moving to a card is a link, so each one goes into the
 * browser's history, and Back, Forward, a reload, and a shared link all lead
 * to the card they should. `?shuffle=<seed>` puts the cards in the order the
 * seed decides.
 */

/** The address of the deck, or of one of its cards. */
function deckUrl(deck: DeckPageProps["deck"], card: StudyCard | null, seed: number | null): string {
  const params = new URLSearchParams();
  if (card) params.set("card", card.id);
  if (seed) params.set("shuffle", String(seed));
  const query = params.toString();
  return query ? `${deck.url}?${query}` : deck.url;
}

const newSeed = () => 1 + Math.floor(Math.random() * 9999);

function readSeed(value: string | null): number | null {
  return value && /^[1-9]\d{0,8}$/.test(value) ? Number(value) : null;
}

export default function DeckPage({ deck }: DeckPageProps): React.JSX.Element {
  const { code } = examSection(deck.exam);
  const isBrowser = useIsBrowser();
  const { search } = useLocation();

  // The key ideas come with the page; the open-ended questions load after.
  const ideas = useMemo(() => ideaCards(deck), [deck]);
  const [problems, setProblems] = useState<StudyCard[] | "loading" | "failed">(
    deck.problemIds.length > 0 ? "loading" : [],
  );
  useEffect(() => {
    if (deck.problemIds.length === 0) {
      setProblems([]);
      return;
    }
    let live = true;
    setProblems("loading");
    loadProblemCards(deck).then(
      (cards) => live && setProblems(cards),
      () => live && setProblems("failed"),
    );
    return () => {
      live = false;
    };
  }, [deck]);
  const cards = useMemo(
    () => (Array.isArray(problems) ? [...ideas, ...problems] : ideas),
    [ideas, problems],
  );

  // The static page has no query, so it renders the outline, as the first
  // render in the browser must too.
  const params = new URLSearchParams(isBrowser ? search : "");
  const seed = readSeed(params.get("shuffle"));
  const order = useMemo(() => (seed ? shuffled(cards, seed) : cards), [cards, seed]);
  const wanted = params.get("card");
  const index = wanted ? order.findIndex((card) => card.id === wanted) : -1;
  // A shuffled order needs every card, so a session waits for them all.
  const waiting = wanted !== null && problems === "loading";
  const current = index >= 0 && !waiting ? order[index] : null;

  // A shuffle button on the static page would need a seed there, so the
  // outline page picks one once it is in the browser.
  const [nextSeed, setNextSeed] = useState<number | null>(null);
  useEffect(() => setNextSeed(newSeed()), [search]);

  return (
    <Layout
      title={current ? `${current.title} - ${deck.title} flashcards` : `${deck.title} flashcards`}
      description={`Flashcards for ${deck.title}.`}
      noFooter
    >
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      {current ? (
        <Study
          deck={deck}
          order={order}
          index={index}
          shuffled={seed !== null}
          urlOf={(card) => deckUrl(deck, card, seed)}
          shuffleUrl={deckUrl(deck, current, seed ? null : nextSeed)}
        />
      ) : (
        <main className={clsx(styles.page, styles.deckPage)} data-pagefind-ignore="all">
          <Link to={`/flashcards?section=${deck.exam}`} className={styles.backLink}>
            <ArrowLeft size={14} aria-hidden />
            {code} flashcards
          </Link>
          <header className={styles.header}>
            <h1 className={styles.title}>{deck.title}</h1>
            <p className={styles.lead}>
              Flashcards for the <Link to={deck.chapterUrl}>{deck.title}</Link> chapter:{" "}
              {deckLine(deck)}.
            </p>
          </header>
          {waiting ? (
            <p className={styles.message}>Loading cards...</p>
          ) : (
            <>
              {cards.length > 0 ? (
                <div className={styles.startActions}>
                  <Link to={deckUrl(deck, cards[0], null)} className={styles.primary}>
                    Start
                  </Link>
                  <Link
                    to={deckUrl(deck, nextSeed ? shuffled(cards, nextSeed)[0] : cards[0], nextSeed)}
                    className={styles.secondary}
                  >
                    <Shuffle size={15} aria-hidden />
                    Shuffle
                  </Link>
                </div>
              ) : null}
              <Outline cards={cards} urlOf={(card) => deckUrl(deck, card, null)} />
              {problems === "loading" ? (
                <p className={styles.message}>Loading the open-ended questions...</p>
              ) : problems === "failed" ? (
                <p className={styles.message}>
                  The open-ended questions could not be loaded. Try reloading the page.
                </p>
              ) : null}
            </>
          )}
        </main>
      )}
    </Layout>
  );
}
