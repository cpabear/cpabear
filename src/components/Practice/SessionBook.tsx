import React, { cloneElement, useEffect, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { layoutTables } from "@site/src/clientModules/tableLayout";
import { plural } from "@site/src/components/ChapterPicker/picks";
import type { QuestionResult } from "@site/src/components/Exam/ExamShell";
import { withCodes } from "@site/src/components/SectionCode";
import { examSection } from "@site/src/components/sections";
import type { SessionQuestion } from "./questionStore";
import { sessionExam, type PracticeChapter, type Session, type SessionItem } from "./session";
import Simulation from "./Simulation";
import { StudyViewSwitch } from "./ViewSwitch";
import styles from "./pages.module.css";

/** Questions added to the page at a time, as the reader nears its end. */
const STEP = 8;

/**
 * A practice session in the study view: its questions one after another on
 * a page like a chapter's, where Ask AI and the reader settings work. It grows
 * as the reader goes down it, since a session can have over a thousand.
 */
export default function SessionBook({
  session,
  items,
  total,
  questions,
  request,
  failed,
  target,
  testOpened,
  onResult,
  onPlace,
}: {
  session: Session;
  items: SessionItem[];
  total: { mcq: number; tbs: number };
  questions: ReadonlyMap<string, SessionQuestion>;
  request: (chapters: PracticeChapter[]) => void;
  failed: boolean;
  /** A question to go to. */
  target: string | null;
  /** The reader has a test under way in the exam view. */
  testOpened: boolean;
  onResult: (result: QuestionResult) => void;
  /** Called with the question the reader has scrolled to, or null while the
   *  exam covers the page. */
  onPlace: ((id: string) => void) | null;
}): React.JSX.Element {
  const [count, setCount] = useState(STEP);
  const shown = items.slice(0, count);
  const waiting = shown.some((item) => !questions.has(item.id));
  useEffect(() => request(shown.map((item) => item.chapter)), [count, request]);
  useEffect(() => layoutTables(), [count, questions]);

  // The next questions join the page before the reader gets to its end.
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (waiting || count >= items.length || !end.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setCount((before) => before + STEP),
      { rootMargin: "0px 0px 1200px" },
    );
    observer.observe(end.current);
    return () => observer.disconnect();
  }, [waiting, count, items.length]);

  // To the question the address names, or the one the reader was on in the exam
  // view.
  const went = useRef<string | null>(null);
  useEffect(() => {
    if (!target || went.current === target) return;
    const at = items.findIndex((item) => item.id === target);
    if (at >= count) setCount(at + STEP);
    else if (!waiting) {
      went.current = target;
      document.getElementById(target)?.scrollIntoView();
    }
  }, [target, items, count, waiting]);

  // As the reader scrolls, the question at the reading line, a third of the way
  // down the window, is the one they are on.
  useEffect(() => {
    if (!onPlace) return undefined;
    let timer: number | undefined;
    const look = () => {
      timer = undefined;
      // Not before the page has gone where it was asked to.
      if (target && went.current !== target) return;
      const line = window.innerHeight * 0.3;
      let [low, high] = [0, items.length];
      while (low < high) {
        const middle = (low + high) >> 1;
        const top = document.getElementById(items[middle].id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) low = middle + 1;
        else high = middle;
      }
      onPlace(items[Math.max(low - 1, 0)].id);
    };
    const onScroll = () => (timer ??= window.setTimeout(look, 250));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [onPlace, items, target]);

  const { random } = session.options;
  const several = session.picks.flatMap((pick) => pick.chapters).length > 1;
  const kinds = [
    total.mcq > 0 ? plural(total.mcq, "multiple-choice question") : null,
    total.tbs > 0 ? plural(total.tbs, "simulation") : null,
  ].filter(Boolean);
  const { practice } = examSection(sessionExam(session));

  return (
    <article>
      <div className="theme-doc-markdown markdown">
        <h1>{withCodes(session.title)}</h1>
        <StudyViewSwitch testOpened={testOpened} />
        <p>
          {kinds.join(" and ")}
          {random ? ", in random order" : null}.{" "}
          <Link to={practice}>Choose something else to practice</Link>.
        </p>
        {shown.map((item, i) => {
          const heading =
            several && !random && item.chapter.uid !== shown[i - 1]?.chapter.uid ? (
              <h2>{item.chapter.title}</h2>
            ) : null;
          return (
            <React.Fragment key={item.id}>
              {heading}
              <Item
                item={item}
                question={questions.get(item.id)}
                badge={`Question ${i + 1}`}
                onResult={onResult}
              />
            </React.Fragment>
          );
        })}
        <div ref={end}>
          {waiting ? (
            <p className={styles.loading} role="status">
              {failed ? "Some questions could not be loaded. Try reloading the page." : "Loading"}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function Item({
  item,
  question,
  badge,
  onResult,
}: {
  item: SessionItem;
  question: SessionQuestion | undefined;
  badge: string;
  onResult: (result: QuestionResult) => void;
}) {
  if (!question) return null;
  if (question.kind === "tbs") {
    return (
      <Simulation
        question={question.exam}
        badge={badge}
        onResult={(score) => onResult({ questionId: item.id, kind: "tbs", ...score })}
      />
    );
  }
  return cloneElement(question.element, {
    badge,
    onAnswer: (correct) =>
      onResult({ questionId: item.id, kind: "mcq", correct: correct ? 1 : 0, total: 1 }),
  });
}
