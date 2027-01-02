import React, { useEffect, useMemo, useState } from "react";
import Layout from "@theme/Layout";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { Layers, Shuffle } from "lucide-react";
import type { FlashcardCatalog } from "@cpabear/core/flashcards/types";
import ChapterPicker, {
  PageHead,
  SectionTabs,
  pickerStyles as styles,
} from "@site/src/components/ChapterPicker";
import StartPanel, { StartSetting } from "@site/src/components/ChapterPicker/StartPanel";
import {
  number,
  picksList,
  picksName,
  plural,
  readPicks,
  togglePicks,
  writePicks,
} from "@cpabear/core/picks";
import { examSection } from "@cpabear/core/sections";
import Switch from "@site/src/components/Switch";
import { newSeed } from "@cpabear/core/shuffle";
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
  const cards = countCards(chapters);

  // A shuffled order needs a seed, picked once the page is in the browser.
  const [seed, setSeed] = useState<number | null>(null);
  useEffect(() => setSeed(newSeed()), []);
  const shuffle = useShuffle();
  const start = (list: string) => studyUrl(list, shuffle ? seed : null);
  const shuffleSetting = (onPage: boolean) => (
    <StartSetting icon={Shuffle} label="Shuffle" onPage={onPage}>
      <Switch on={shuffle} onChange={setShuffle} />
    </StartSetting>
  );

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
        />
        <SectionTabs
          current={section.id}
          picks={picks}
          to={(exam) => pickerUrl(exam, deck)}
        />
        <div className={styles.columns}>
          <div className={styles.main}>
            {shuffleSetting(true)}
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
          </div>
          <StartPanel
            quick={{
              to: studyUrl(section.id, seed),
              label: ["Study all", "cards"],
              detail: `All ${plural(total, `${code} card`)}, shuffled, right away.`,
              short: `All ${plural(total, `${code} card`)}, shuffled`,
            }}
            own={{
              title: "Your own deck",
              icon: Layers,
              picked:
                chapters.length > 0
                  ? { name: picksName(catalog, picks), list: picksList(catalog, picks) }
                  : null,
              detail: `${plural(cards, "card")}${shuffle ? ", shuffled" : ""}`,
              hint: "Tick chapters in the list, and they show up here.",
              shortHint: "Tick chapters to build one",
              to: chapters.length > 0 ? start(deck) : null,
              label: chapters.length > 0 ? [`Study ${number(cards)}`, cards === 1 ? "card" : "cards"] : ["Study", ""],
              onClear: () => history.replace(pickerUrl(section.id, "")),
              setting: shuffleSetting(false),
            }}
          />
        </div>
      </main>
    </Layout>
  );
}
