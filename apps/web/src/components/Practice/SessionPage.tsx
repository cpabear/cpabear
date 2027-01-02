import React, {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { HtmlClassNameProvider } from "@docusaurus/theme-common";
import { getAskState, onLeaveToSignIn } from "@site/src/components/AskAI/store";
import { examSection } from "@cpabear/core/sections";
import { findChapter, indexes } from "./data";
import { useExamScreen, useOpenInExamView, useSwitchView } from "./examScreen";
import { keepWork, useKeptWork } from "./keptWork";
import { useQuestionStore } from "./questionStore";
import { usePracticeRecord } from "./record";
import {
  questionSession,
  readPlace,
  readQuestion,
  readSession,
  sessionExam,
  sessionItems,
  type PracticeCatalog,
  type Session,
  type SessionItem,
} from "@cpabear/core/practice/session";
import SessionBook from "./SessionBook";
import { showExam, usePracticeView } from "./settings";
import styles from "./pages.module.css";

/** The exam's screen loads with the first test the reader opens in it. */
const ExamShell = lazy(() => import("@site/src/components/Exam/ExamShell"));

/** How many questions ahead of the reader's to load. */
const AHEAD = 4;

/**
 * /practice/session: questions drawn from the chapters its address names
 * (packages/core/src/practice/session.ts), in the exam view or the study view, as a chapter's practice set
 * is (PracticeSet.tsx). A session can hold a whole exam section, so its
 * questions load chapter by chapter as the reader nears them. The question the
 * reader is on goes after the # of the address, so a reload, a bookmark, and
 * the reader's history go back to it. An address may also name one question
 * alone, which is how a question is shared.
 */
export default function SessionPage({ catalog }: { catalog: PracticeCatalog }): React.JSX.Element {
  const isBrowser = useIsBrowser();
  const { search } = useLocation();
  // The static page has no query, and neither may the first render over it.
  const question = isBrowser ? readQuestion(search) : null;
  const drawn = useMemo(
    () => (isBrowser && !question ? readSession(catalog, search) : null),
    [catalog, isBrowser, question, search],
  );
  const [found, setFound] = useState<Found | null>(null);
  const one = found?.question === question ? found : null;
  const session = question ? (one?.session ?? null) : drawn;
  return (
    // The class that marks the practice sets' pages, which the reader settings
    // and the script in the head look for.
    <HtmlClassNameProvider className="plugin-id-practice">
      <Layout
        title={question ?? session?.title ?? "Practice session"}
        description="Practice questions for the CPA exam."
        noFooter
      >
        <Head>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <main className={styles.session} data-pagefind-ignore="all">
          {!isBrowser ? null : session ? (
            <PracticeSession key={session.url} session={session} />
          ) : question && !one ? (
            <Finding key={question} catalog={catalog} question={question} onFound={setFound} />
          ) : one?.lost ? (
            <Lost />
          ) : (
            <Nothing />
          )}
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}

/** A question on its own, once it has been looked for. */
type Found = {
  question: string;
  /** Null when there is no such question. */
  session: Session | null;
  /** It could not be looked for. */
  lost: boolean;
};

/** Finds the chapter of a question that an address names alone. */
function Finding({
  catalog,
  question,
  onFound,
}: {
  catalog: PracticeCatalog;
  question: string;
  onFound: (found: Found) => void;
}): null {
  useOpenInExamView();
  useEffect(() => {
    let current = true;
    findChapter(question).then(
      (uid) =>
        current &&
        onFound({ question, session: uid ? questionSession(catalog, question, uid) : null, lost: false }),
      () => current && onFound({ question, session: null, lost: true }),
    );
    return () => {
      current = false;
    };
  }, [catalog, question, onFound]);
  return null;
}

function Lost(): React.JSX.Element {
  return (
    <div className={styles.message}>
      <p role="alert">The questions could not be loaded. Try reloading the page.</p>
    </div>
  );
}

/** An address that names no chapter, or a choice with no questions in it. */
function Nothing(): React.JSX.Element {
  useEffect(() => showExam(false), []);
  return (
    <div className={styles.message}>
      <h1>Nothing to practice here</h1>
      <p>
        This address has no questions in it. <Link to="/practice">Choose what to practice</Link>.
      </p>
    </div>
  );
}

function PracticeSession({ session }: { session: Session }): React.JSX.Element {
  const history = useHistory();
  const [items, setItems] = useState<SessionItem[] | null>(null);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    let current = true;
    const exams = session.picks.map((pick) => pick.exam);
    Promise.all(exams.map(async (exam) => [exam, await indexes.load(exam)] as const)).then(
      (loaded) => current && setItems(sessionItems(session, new Map(loaded))),
      () => current && setLost(true),
    );
    return () => {
      current = false;
    };
  }, [session]);

  const { questions, request, failed, reader } = useQuestionStore(session.options);
  const exam = useMemo(
    () => (items?.length ? { title: session.title, items } : null),
    [items, session.title],
  );
  const total = useMemo(() => {
    if (!items?.length) return null;
    const tbs = items.filter((item) => item.kind === "tbs").length;
    return { mcq: items.length - tbs, tbs };
  }, [items]);

  /** The question the page goes to: the one its address names, or coming back
   *  from the exam view, or from signing in to Ask AI. */
  const keptPlace = useKeptWork<string>("place");
  const [target, setTarget] = useState(
    () => keptPlace ?? readPlace(window.location.hash.slice(1)),
  );
  const place = useRef(target);
  const record = usePracticeRecord(session.url, total, () => place.current);
  /** The reader is on this question now. */
  const moveTo = useCallback(
    (id: string) => {
      if (id === place.current) return;
      place.current = id;
      // Not through the router, which would scroll the page to it. On the first
      // question the address says nothing.
      const hash = id === items?.[0]?.id ? "" : `#${id}`;
      window.history.replaceState(window.history.state, "", session.url + hash);
    },
    [items, session.url],
  );
  const screen = useExamScreen({
    loading: items === null && !lost,
    hasTest: exam !== null,
    showQuestion: setTarget,
  });
  const switchView = useSwitchView();
  const { onQuestionChange: remember } = screen;
  const onQuestionChange = useCallback(
    (id: string) => {
      remember(id);
      moveTo(id);
      const at = items?.findIndex((item) => item.id === id) ?? -1;
      const near = items?.slice(Math.max(at - 1, 0), at + 1 + AHEAD) ?? [];
      request(near.map((item) => item.chapter));
    },
    [items, moveTo, remember, request],
  );
  const questionOf = useCallback((id: string) => questions.get(id)?.exam ?? null, [questions]);

  // The page is made once the reader opens it, and stays, with its answers.
  const view = usePracticeView();
  const [bookOpened, setBookOpened] = useState(false);
  if (view === "book" && !bookOpened) setBookOpened(true);
  useEffect(() => {
    if (view !== "book") return;
    return onLeaveToSignIn(() => {
      const on = getAskState().target ?? getAskState().question;
      if (on) keepWork("place", on.id);
    });
  }, [view]);

  if (items?.length === 0) return <Nothing />;
  return (
    <>
      {lost ? <Lost /> : null}
      {bookOpened && items && total ? (
        <SessionBook
          session={session}
          items={items}
          total={total}
          questions={questions}
          request={request}
          failed={failed}
          target={target}
          testOpened={screen.opened}
          onResult={record}
          onPlace={screen.shown ? null : moveTo}
        />
      ) : null}
      {reader}
      {screen.opened && exam
        ? createPortal(
            <Suspense fallback={null}>
              <ExamShell
                exam={exam}
                questionOf={questionOf}
                failed={failed}
                visible={screen.shown}
                startAt={place.current ?? undefined}
                onQuestionChange={onQuestionChange}
                onResult={record}
                onSwitchView={() => switchView("book")}
                onClose={() => history.push(examSection(sessionExam(session)).practice)}
              />
            </Suspense>,
            document.body,
          )
        : null}
    </>
  );
}
