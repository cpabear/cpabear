import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { Shuffle } from "lucide-react";
import type { FlashcardCatalog } from "@site/plugins/flashcards";
import ChapterPicker, {
  Dock,
  PageHead,
  SectionTabs,
  pickerStyles as styles,
} from "@site/src/components/ChapterPicker";
import {
  picksName,
  plural,
  readPicks,
  togglePicks,
  writePicks,
} from "@site/src/components/ChapterPicker/picks";
import { newSeed } from "@site/src/components/shuffle";
import SampleCard, { Hand } from "./SampleCard";
import { countCards, pickerUrl, studyUrl } from "./session";

/**
 * /flashcards (a prototype): what to study, from the index of the book
 * (src/components/ChapterPicker), with a card to turn over beside the title, so
 * it does not look like the practice pages, which share the index. The page's address holds the section on show
 * and the chapters ticked, from one section or several, so they are still
 * there when the reader comes back.
 */
export default function PickerPage({ catalog }: { catalog: FlashcardCatalog }): React.JSX.Element {
  const history = useHistory();
  const isBrowser = useIsBrowser();
  const { search, key: entry } = useLocation();

  // The static page has no query, so the first render in the browser must
  // not read it either.
  const params = new URLSearchParams(isBrowser ? search : "");
  const picks = useMemo(
    () => readPicks(catalog, isBrowser ? new URLSearchParams(search).get("deck") : null),
    [catalog, isBrowser, search],
  );
  const chapters = picks.flatMap((pick) => pick.chapters);
  const picked = new Set(chapters.map((chapter) => chapter.uid));
  const deck = writePicks(catalog, picked);
  const wanted = params.get("section") ?? picks[0]?.exam;
  const section = catalog.find((s) => s.id === wanted) ?? catalog[0];

  // A shuffled order needs a seed, picked once the page is in the browser.
  const [seed, setSeed] = useState<number | null>(null);
  useEffect(() => setSeed(newSeed()), []);

  // The navbar's menu opens a section on this same page, from its top.
  useEffect(() => {
    if (history.action === "PUSH") window.scrollTo({ top: 0 });
  }, [entry, history]);

  return (
    <Layout title="Flashcards" description="Flashcards for the CPA exam, by chapter." noFooter>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page} data-pagefind-ignore="all">
        <PageHead
          section={section.id}
          title="Flashcards"
          lead="The key ideas of every chapter, a term or a short question on the front and its answer on the back. Study a whole section, a few chapters, or just one."
        >
          {section.sample ? (
            <SampleCard key={section.id} section={section.id} card={section.sample} />
          ) : null}
        </PageHead>
        <SectionTabs
          current={section.id}
          picks={picks}
          to={(exam) => pickerUrl(exam, deck)}
          replace
        />
        <ChapterPicker
          section={section}
          picked={picked}
          onToggle={(list) =>
            history.replace(
              pickerUrl(section.id, writePicks(catalog, togglePicks(picked, list))),
            )
          }
          count={countCards}
          unit="cards"
          stacks
          verb="Study"
          to={(list) => studyUrl(list, null)}
        />
        <Dock
          name={chapters.length > 0 ? picksName(catalog, picks) : null}
          detail={plural(countCards(chapters), "card")}
          mark={<Hand cards={chapters.length} />}
          onClear={() => history.replace(pickerUrl(section.id, ""))}
        >
          <Link to={studyUrl(deck, seed)} className={styles.button}>
            <Shuffle size={15} aria-hidden />
            Shuffle
          </Link>
          <Link to={studyUrl(deck, null)} className={clsx(styles.button, styles.start)}>
            Study
          </Link>
        </Dock>
      </main>
    </Layout>
  );
}
