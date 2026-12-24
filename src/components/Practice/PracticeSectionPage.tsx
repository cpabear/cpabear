import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import ChapterPicker, {
  Dock,
  PageHead,
  SectionTabs,
  pickerStyles as picker,
} from "@site/src/components/ChapterPicker";
import {
  number,
  picksName,
  plural,
  readPicks,
  togglePicks,
  writePicks,
} from "@site/src/components/ChapterPicker/picks";
import { examSection } from "@site/src/components/sections";
import { newSeed } from "@site/src/components/shuffle";
import PracticeOptions from "./PracticeOptions";
import {
  checkCount,
  countQuestions,
  readCount,
  sessionUrl,
  versionOf,
  type PracticeCatalog,
  type PracticeChapter,
} from "./session";
import {
  usePracticeKind,
  usePracticeLength,
  useRandomOrder,
  useTextbookQuestions,
  useTypedCount,
} from "./settings";
import styles from "./pages.module.css";

/** A section's practice page with chapters ticked, which its tabs carry from
 *  one exam section to the next. */
const pageUrl = (section: string, from: string) =>
  `${examSection(section).practice}${from ? `?from=${from}` : ""}`;

/**
 * /practice/<section>, from the navbar's Practice menu: how to practice
 * (PracticeOptions.tsx), then what: any chapters of the section, whole parts of
 * the book, or all of it, from the same index as the flashcards page
 * (src/components/ChapterPicker). Start opens a session (SessionPage.tsx).
 */
export default function PracticeSectionPage({
  catalog,
  sectionId,
}: {
  catalog: PracticeCatalog;
  sectionId: string;
}): React.JSX.Element {
  const { code, name } = examSection(sectionId);
  const section = catalog.find((s) => s.id === sectionId)!;
  const history = useHistory();
  const isBrowser = useIsBrowser();
  const { search } = useLocation();
  // The static page has no query, and neither may the first render over it.
  const picks = useMemo(
    () => readPicks(catalog, isBrowser ? new URLSearchParams(search).get("from") : null),
    [catalog, isBrowser, search],
  );
  const chapters = picks.flatMap((pick) => pick.chapters);
  const picked = new Set(chapters.map((chapter) => chapter.uid));
  const from = writePicks(catalog, picked);

  // The draw and the order, picked anew each time the page opens.
  const [seed, setSeed] = useState(1);
  useEffect(() => setSeed(newSeed()), []);
  const length = usePracticeLength();
  const typed = useTypedCount();
  const options = {
    kind: usePracticeKind(),
    textbook: useTextbookQuestions(),
    count: readCount(length === "custom" ? typed.trim() : length),
    random: useRandomOrder(),
    seed,
  };
  /** The session's address. It says which questions there are now, so that it
   *  opens the same ones later. */
  const start = (list: string) => {
    const exams = readPicks(catalog, list).map((pick) => pick.exam);
    return sessionUrl(list, { ...options, version: versionOf(catalog, exams) });
  };
  const count = (list: PracticeChapter[]) => {
    const { mcq, tbs } = countQuestions(list, options);
    return mcq + tbs;
  };

  const all = count(chapters);
  const drawn = Math.min(options.count ?? all, all);
  const one = options.kind === "tbs" ? "simulation" : "question";
  /** The number typed is not one this choice of chapters can give. */
  const stuck = length === "custom" && all > 0 && checkCount(typed, all).state !== "ok";
  return (
    <Layout
      title={`Free ${code} CPA Practice Questions and TBS`}
      description={`Free ${code} CPA practice questions and task-based simulations, by chapter, with an explanation for every answer. All of ${name}, with no paywall.`}
      noFooter
    >
      <main className={picker.page}>
        <PageHead
          section={sectionId}
          title={`Practice ${code}`}
          lead="Tick any chapters, whole parts, or the entire section. You can mix exam sections too."
        />
        <SectionTabs current={sectionId} picks={picks} to={(id) => pageUrl(id, from)} />
        <PracticeOptions available={all} unit={`${one}s`} />
        <ChapterPicker
          section={section}
          picked={picked}
          onToggle={(list) =>
            history.replace(pageUrl(sectionId, writePicks(catalog, togglePicks(picked, list))))
          }
          count={count}
          unit={`${one}s`}
          verb="Practice"
          to={start}
        />
        <p className={styles.note}>
          The exam view is not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
        </p>
        <Dock
          name={chapters.length > 0 ? picksName(catalog, picks) : null}
          detail={
            stuck
              ? `Enter 1 to ${number(all)}`
              : drawn < all
                ? `${number(drawn)} of ${plural(all, one)}`
                : plural(all, one)
          }
          onClear={() => history.replace(pageUrl(sectionId, ""))}
        >
          {all > 0 && !stuck ? (
            <Link to={start(from)} className={clsx(picker.button, picker.start)}>
              Start
            </Link>
          ) : (
            <span className={clsx(picker.button, picker.start)} aria-disabled="true">
              Start
            </span>
          )}
        </Dock>
      </main>
    </Layout>
  );
}
