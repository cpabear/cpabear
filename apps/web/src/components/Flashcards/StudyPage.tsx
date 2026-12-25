import React, { useEffect, useMemo, useState } from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useLocation } from "@docusaurus/router";
import type { FlashcardCatalog, SectionOutline } from "@cpabear/core/flashcards/types";
import { outlines } from "./data";
import {
  cardsOf,
  pickerUrl,
  studyUrl,
} from "@cpabear/core/flashcards/session";
import { picksName, readPicks, writePicks } from "@cpabear/core/picks";
import { newSeed, readSeed, shuffled } from "@cpabear/core/shuffle";
import Study from "./Study";
import styles from "./study.module.css";

/**
 * /flashcards/study (a prototype): the cards of the chapters in `deck`, one
 * at a time (Study.tsx).
 *
 * The page's address holds the deck, its order, and the card (packages/core/src/flashcards/session.ts), so
 * a reload, a shared link, and Back and Forward all open the card they left.
 * Moving to a card replaces the address, so Back leaves the session.
 */

/** The outlines of the exam sections the reader picked from: null while they
 *  load. */
function useOutlines(exams: string[]) {
  const [, loaded] = useState(0);
  const [failed, setFailed] = useState(false);
  const wanted = exams.join(",");
  useEffect(() => {
    let live = true;
    setFailed(false);
    Promise.all(wanted.split(",").filter(Boolean).map(outlines.load)).then(
      () => live && loaded((n) => n + 1),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [wanted]);
  const found = new Map<string, SectionOutline>();
  for (const exam of exams) {
    const outline = outlines.peek(exam);
    if (outline) found.set(exam, outline);
  }
  return { ready: found.size === exams.length ? found : null, failed };
}

export default function StudyPage({ catalog }: { catalog: FlashcardCatalog }): React.JSX.Element {
  const isBrowser = useIsBrowser();
  const { search } = useLocation();
  // The static page has no query, so it shows no card, as the first render in
  // the browser must too.
  const params = new URLSearchParams(isBrowser ? search : "");
  const wantedDeck = params.get("deck");
  const picks = useMemo(() => readPicks(catalog, wantedDeck), [catalog, wantedDeck]);
  const deck = useMemo(
    () =>
      writePicks(catalog, new Set(picks.flatMap((pick) => pick.chapters.map((chapter) => chapter.uid)))),
    [catalog, picks],
  );
  const { ready, failed } = useOutlines(picks.map((pick) => pick.exam));

  const isReady = ready !== null;
  // The outlines' files do not change once loaded, so `isReady` stands for
  // them here.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const cards = useMemo(() => (ready ? cardsOf(picks, ready) : []), [picks, isReady]);
  const seed = readSeed(params.get("shuffle"));
  const order = useMemo(() => (seed ? shuffled(cards, seed, (card) => card.key) : cards), [cards, seed]);

  // Without a card, or with one that is not in the deck, it opens on the
  // first.
  const wanted = params.get("card");
  const index = Math.max(0, wanted ? order.findIndex((card) => card.key === wanted) : 0);
  const current = order[index];

  const name = picksName(catalog, picks);
  const back = pickerUrl(picks[0]?.exam ?? "far", deck);
  return (
    <Layout
      title={current ? `${current.title} - ${name} flashcards` : "Flashcards"}
      description="Flashcards for the CPA exam, by chapter."
      noFooter
    >
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      {current ? (
        <Study
          order={order}
          index={index}
          shuffled={seed !== null}
          urlOf={(card) => studyUrl(deck, seed, card)}
          shuffleUrl={() => studyUrl(deck, seed ? null : newSeed(), current)}
          pickerUrl={back}
        />
      ) : (
        <main className={styles.message} data-pagefind-ignore="all">
          {failed ? (
            <p>The cards could not be loaded. Try reloading the page.</p>
          ) : isBrowser && picks.length === 0 ? (
            <p>
              No cards are picked. <Link to="/flashcards">Choose what to study</Link>.
            </p>
          ) : null}
        </main>
      )}
    </Layout>
  );
}
