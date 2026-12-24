import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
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
import { examSection } from "@site/src/components/sections";
import { newSeed } from "@site/src/components/shuffle";
import SampleCard, { Hand } from "./SampleCard";
import { countCards, pickerUrl, studyUrl } from "./session";

/**
 * /flashcards/<section>: what to study, from the index of the book
 * (src/components/ChapterPicker), with a card to turn over beside the title, so
 * it does not look like the practice pages, which share the index. The page's
 * address holds the chapters ticked, from one section or several, so they are
 * still there when the reader comes back.
 */
export default function PickerPage({
  catalog,
  sectionId,
}: {
  catalog: FlashcardCatalog;
  sectionId: string;
}): React.JSX.Element {
  const { code, name } = examSection(sectionId);
  const section = catalog.find((s) => s.id === sectionId)!;
  const history = useHistory();
  const isBrowser = useIsBrowser();
  const { search } = useLocation();

  // The static page has no query, so the first render in the browser must
  // not read it either.
  const picks = useMemo(
    () => readPicks(catalog, isBrowser ? new URLSearchParams(search).get("deck") : null),
    [catalog, isBrowser, search],
  );
  const chapters = picks.flatMap((pick) => pick.chapters);
  const picked = new Set(chapters.map((chapter) => chapter.uid));
  const deck = writePicks(catalog, picked);

  // A shuffled order needs a seed, picked once the page is in the browser.
  const [seed, setSeed] = useState<number | null>(null);
  useEffect(() => setSeed(newSeed()), []);

  const total = countCards(section.parts.flatMap((part) => part.chapters));
  return (
    <Layout
      title={`Free ${code} CPA Flashcards`}
      description={`${total.toLocaleString("en-US")} free ${code} flashcards for the CPA exam, by chapter: the key rules, formulas, and entries of ${name}. No paywall, no account.`}
      noFooter
    >
      <main className={styles.page} data-pagefind-ignore="all">
        <PageHead
          section={section.id}
          title={`${code} flashcards`}
          lead="The key ideas of every chapter, all free: a term or a short question on the front and its answer on the back. Study the whole section, a few chapters, or just one."
        >
          {section.sample ? (
            <SampleCard key={section.id} section={section.id} card={section.sample} />
          ) : null}
        </PageHead>
        <SectionTabs
          current={section.id}
          picks={picks}
          to={(exam) => pickerUrl(exam, deck)}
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
