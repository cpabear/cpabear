import React, { useEffect, useMemo, useState } from "react";
import Layout from "@theme/Layout";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { Layers, Shuffle } from "lucide-react";
import type { FlashcardCatalog } from "@cpabear/core/flashcards/types";
import ChapterPicker, {
  Dock,
  PageHead,
  SectionTabs,
  StartButton,
  pickerStyles as styles,
} from "@site/src/components/ChapterPicker";
import {
  picksName,
  plural,
  readPicks,
  togglePicks,
  writePicks,
} from "@cpabear/core/picks";
import { examSection } from "@cpabear/core/sections";
import Switch from "@site/src/components/Switch";
import { newSeed } from "@cpabear/core/shuffle";
import { Hand } from "./SectionCard";
import { countCards, pickerUrl, studyUrl } from "@cpabear/core/flashcards/session";
import { setShuffle, useShuffle } from "./settings";

/**
 * /flashcards/<section>: what to study, from the index of the book
 * (src/components/ChapterPicker), which the practice pages share. The page's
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
  const cards = plural(countCards(chapters), "card");

  // A shuffled order needs a seed, picked once the page is in the browser.
  const [seed, setSeed] = useState<number | null>(null);
  useEffect(() => setSeed(newSeed()), []);
  const shuffle = useShuffle();
  const start = (list: string) => studyUrl(list, shuffle ? seed : null);

  const total = countCards(section.parts.flatMap((part) => part.chapters));
  return (
    <Layout
      title={`Free ${code} CPA Flashcards`}
      description={`${total.toLocaleString("en-US")} free ${code} flashcards for the CPA exam, by chapter: the key rules, formulas, and entries of ${name}. No paywall, no account.`}
      noFooter
    >
      <main className={styles.page} data-pagefind-ignore="all">
        <PageHead
          bears="flashcards"
          section={section.id}
          title={`${code} flashcards`}
          lead="The key ideas of every chapter, all free: a term or a short question on the front and its answer on the back. Study the whole section, a few chapters, or just one."
          quickStart={{
            to: studyUrl(section.id, seed),
            detail: `All ${plural(total, "card")}, shuffled`,
          }}
          picking={chapters.length > 0}
        />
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
          to={start}
        />
        <Dock
          name={chapters.length > 0 ? picksName(catalog, picks) : null}
          detail={cards}
          mark={<Hand cards={chapters.length} />}
          onClear={() => history.replace(pickerUrl(section.id, ""))}
        >
          <label className={styles.option}>
            <Shuffle size={16} aria-hidden />
            Shuffle
            <Switch on={shuffle} onChange={setShuffle} />
          </label>
          <StartButton to={chapters.length > 0 ? start(deck) : null} icon={Layers}>
            <span>
              Study
              {chapters.length > 0 ? <span className={styles.startCount}> {cards}</span> : null}
            </span>
          </StartButton>
        </Dock>
      </main>
    </Layout>
  );
}
