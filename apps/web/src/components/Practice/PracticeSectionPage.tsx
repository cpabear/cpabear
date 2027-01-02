import React, { useEffect, useMemo, useState } from "react";
import Layout from "@theme/Layout";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { Play } from "lucide-react";
import ChapterPicker, {
  PageHead,
  SectionTabs,
  pickerStyles as picker,
} from "@site/src/components/ChapterPicker";
import StartPanel from "@site/src/components/ChapterPicker/StartPanel";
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
import { newSeed } from "@cpabear/core/shuffle";
import PracticeOptions from "./PracticeOptions";
import {
  checkCount,
  countQuestions,
  readCount,
  sessionUrl,
  versionOf,
  type PracticeCatalog,
  type PracticeChapter,
} from "@cpabear/core/practice/session";
import {
  usePracticeKind,
  usePracticeLength,
  useRandomOrder,
  useTextbookQuestions,
  useTypedCount,
} from "./settings";
import styles from "./pages.module.css";

/** What Quick start opens, whatever the options say: a short run of
 *  multiple-choice questions from the whole section, at random. */
const QUICK = { kind: "mcq", textbook: true, count: 25, random: true } as const;

/** A section's practice page with chapters ticked, which its tabs carry from
 *  one exam section to the next. */
const pageUrl = (section: string, from: string) =>
  `${examSection(section).practice}${from ? `?from=${from}` : ""}`;

/**
 * /practice/<section>: how to practice (PracticeOptions.tsx), then what: any
 * chapters of the section, whole parts of the book, or all of it, from the same
 * index as the flashcards page (src/components/ChapterPicker). Beside them are
 * the two ways to start a session (SessionPage.tsx): with what is ticked, or at
 * once, with nothing to pick.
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
          bears="practice"
          section={sectionId}
          title={`Practice ${code}`}
          lead="Tick any chapters, whole parts, or the entire section. You can mix exam sections too."
        />
        <SectionTabs current={sectionId} picks={picks} to={(id) => pageUrl(id, from)} />
        <div className={picker.columns}>
          <div className={picker.main}>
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
          </div>
          <StartPanel
            quick={{
              to: sessionUrl(sectionId, {
                ...QUICK,
                seed,
                version: versionOf(catalog, [sectionId]),
              }),
              label: [`Start ${QUICK.count}`, "questions"],
              detail: `${QUICK.count} random multiple-choice questions from all of ${code}, right away.`,
              short: `${QUICK.count} random questions, all of ${code}`,
            }}
            own={{
              title: "Your own session",
              icon: Play,
              picked:
                chapters.length > 0
                  ? { name: picksName(catalog, picks), list: picksList(catalog, picks) }
                  : null,
              detail: stuck
                ? `enter 1 to ${number(all)} for the number of ${one}s`
                : `${drawn < all ? `${number(drawn)} of ` : ""}${plural(all, one)}${options.random ? ", shuffled" : ""}`,
              hint: "Tick chapters in the list, and they show up here.",
              shortHint: "Tick chapters to build one",
              to: all > 0 && !stuck ? start(from) : null,
              label: all > 0 && !stuck ? [`Start ${number(drawn)}`, drawn === 1 ? one : `${one}s`] : ["Start", ""],
              onClear: () => history.replace(pageUrl(sectionId, "")),
            }}
          />
        </div>
      </main>
    </Layout>
  );
}
