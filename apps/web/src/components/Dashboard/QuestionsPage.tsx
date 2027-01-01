import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useHistory, useLocation } from "@docusaurus/router";
import {
  STUDY_API,
  type AdminQuestion,
  type AdminQuestionList,
  type AskedFilter,
} from "@cpabear/core/account/study";
import { Reader } from "./adminActions";
import { request } from "./api";
import { SearchField } from "./bookLists";
import Shell from "./Shell";
import { dayLabel, formatTime, Message, plural, styles, Tabs } from "./shared";
import { EntryBones, SearchBones, Skeleton, TabBones } from "./Skeletons";
import { Chapter, FileLink, placeOf, Text } from "./study";
import css from "./study.module.css";

// /admin/questions: what readers asked Ask AI, newest first, with the answers
// and how readers rated them, from /api/admin/questions (worker/adminStudy.ts).
// It opens on the questions readers wrote themselves. The address names one
// reader's (?user=<id>) or one chat (?chat=<id>), in order, with the saved
// answers in it. Saved answers that no live question followed are only counted,
// on /admin/usage.

const SEARCH_DELAY = 300;

const FILTERS: { value: AskedFilter; label: string }[] = [
  { value: "typed", label: "Custom" },
  { value: "followup", label: "Follow-ups" },
  { value: "suggested", label: "Suggested" },
  { value: "all", label: "All" },
];

const WAYS: Record<AdminQuestion["how"], string> = {
  typed: "Custom",
  followup: "Follow-up",
  suggested: "Suggested",
  saved: "Suggested, saved answer",
};

export default function QuestionsPage(): React.JSX.Element {
  return (
    <Shell
      page="questions"
      title="Ask AI questions"
      lead="What readers asked Ask AI, newest first, with the answers and how readers rated them. Custom questions are in their own words, and follow-ups are picked from the ones Ask AI offers under an answer."
      description="What readers ask Ask AI, for the book's admins."
      wide
      skeleton={
        <>
          <Skeleton>
            <SearchBones />
            <TabBones widths={["3.25rem", "4.5rem", "4.5rem", "1.25rem"]} />
          </Skeleton>
          <EntryBones label="Loading what readers asked" who />
        </>
      }
    >
      <Questions />
    </Shell>
  );
}

function Questions(): React.JSX.Element {
  const history = useHistory();
  const params = new URLSearchParams(useLocation().search);
  const user = params.get("user") ?? "";
  const chat = params.get("chat") ?? "";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [how, setHow] = useState<AskedFilter>(user ? "all" : "typed");
  const [list, setList] = useState<AdminQuestionList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const seq = useRef(0);

  const load = useCallback(
    async (offset: number) => {
      const id = ++seq.current;
      setLoading(true);
      setError(null);
      const asked = new URLSearchParams({ offset: String(offset) });
      if (chat) asked.set("chat", chat);
      else {
        asked.set("how", how);
        if (user) asked.set("user", user);
        if (query.trim()) asked.set("q", query.trim());
      }
      const result = await request<AdminQuestionList>(`${STUDY_API.questions}?${asked}`);
      if (id !== seq.current) return;
      if (result.ok) {
        setList((before) =>
          offset > 0 && before
            ? { ...result.data, questions: [...before.questions, ...result.data.questions] }
            : result.data,
        );
      } else setError(result.message);
      setLoading(false);
    },
    [chat, user, query, how],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => void load(0), query ? SEARCH_DELAY : 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const questions = list?.questions ?? [];
  const one = chat ? questions[0]?.user : user ? list?.user : null;
  return (
    <>
      {chat || user ? (
        <div className={styles.toolbar}>
          {one ? <Reader user={one} /> : null}
          <button
            type="button"
            className={clsx(styles.textButton, styles.textButtonLink, styles.toolbarEnd)}
            onClick={() => history.push("/admin/questions")}
          >
            Show every reader
          </button>
        </div>
      ) : null}
      {chat ? null : (
        <>
          <div className={styles.toolbar}>
            <SearchField
              label="Search questions"
              placeholder="Search by words or a question's ID"
              value={query}
              onChange={setQuery}
            />
          </div>
          <Tabs label="Show" options={FILTERS} value={how} onChange={setHow} />
        </>
      )}

      {error ? <Message kind="error">{error}</Message> : null}
      {loading && questions.length === 0 ? (
        <EntryBones label="Loading what readers asked" who />
      ) : list === null ? null : questions.length === 0 ? (
        <p className={styles.empty}>
          {query.trim() ? "No questions match your search." : "No questions here."}
        </p>
      ) : (
        <div className={clsx(styles.spaced, styles.usage)} aria-busy={loading || undefined}>
          <Asked questions={questions} whole={chat !== ""} named={!user && !chat} tagged={how === "all" || chat !== ""} />
          <div className={styles.pager}>
            <span className={styles.count}>
              {questions.length < list.total
                ? `Showing ${questions.length.toLocaleString()} of ${plural(list.total, "question")}`
                : plural(list.total, "question")}
            </span>
            {questions.length < list.total ? (
              <button
                type="button"
                className={styles.button}
                onClick={() => void load(questions.length)}
                disabled={loading}
              >
                Show more
              </button>
            ) : null}
          </div>
        </div>
      )}
      {chat ? null : (
        <section className={css.files} aria-labelledby="questions-file">
          <h2 id="questions-file" className={styles.sectionTitle}>
            Everything in a file
          </h2>
          <ul>
            <li>
              <FileLink what="questions">Questions and answers</FileLink>
              Every question to Ask AI with its answer and rating, as CSV. A reader is a random ID,
              but what they typed may say who they are, so read it before you share it. For
              research, leave out the readers who wrote to us to be kept out of it.
            </li>
          </ul>
        </section>
      )}
    </>
  );
}

function Asked({
  questions,
  whole,
  named,
  tagged,
}: {
  questions: AdminQuestion[];
  /** They are one chat, from its start. */
  whole: boolean;
  /** Each says who asked it. */
  named: boolean;
  /** Each says how it was asked. */
  tagged: boolean;
}): React.JSX.Element {
  const days = useMemo(() => {
    const groups: { label: string; questions: AdminQuestion[] }[] = [];
    for (const question of questions) {
      const label = dayLabel(question.at);
      const last = groups.at(-1);
      if (last?.label === label) last.questions.push(question);
      else groups.push({ label, questions: [question] });
    }
    return groups;
  }, [questions]);
  return (
    <>
      {days.map((day) => (
        <section key={day.label} className={styles.day} aria-label={day.label}>
          <h2 className={styles.dayTitle}>{day.label}</h2>
          <ul className={styles.list}>
            {day.questions.map((question) => (
              <Question key={question.id} {...{ question, whole, named, tagged }} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function Question({
  question,
  whole,
  named,
  tagged,
}: {
  question: AdminQuestion;
  whole: boolean;
  named: boolean;
  tagged: boolean;
}): React.JSX.Element {
  const { user, about, picked, chapter, answer, rating, reason, comment } = question;
  // An answer is set out only once it is opened.
  const [open, setOpen] = useState(whole);
  return (
    <li className={clsx(styles.entry, css.row)}>
      <span className={styles.entryTime}>{formatTime(question.at)}</span>
      <div className={styles.entryText}>
        <span className={css.asked}>{question.text}</span>
        <span className={clsx(styles.entryMeta, css.meta)}>
          {named ? (
            <Link to={`/admin/questions?user=${encodeURIComponent(user.id)}`}>
              {user.name || user.email}
            </Link>
          ) : null}
          {tagged ? <span>{WAYS[question.how]}</span> : null}
          {chapter ? <Chapter chapter={chapter} /> : null}
          {about ? <Link to={placeOf(about)}>{about}</Link> : null}
          {picked === null ? null : <span>Had picked choice {picked + 1}</span>}
          {rating === null ? null : (
            <span className={rating > 0 ? css.right : css.wrong}>
              {rating > 0 ? "Rated up" : `Rated down${reason ? `: ${reason}` : ""}`}
            </span>
          )}
          {answer?.stopReason === "refusal" ? <span className={css.wrong}>Declined</span> : null}
          {answer?.stopReason === "stopped" ? <span>Stopped by the reader</span> : null}
          {whole ? null : (
            <Link to={`/admin/questions?chat=${encodeURIComponent(question.chat)}`}>Whole chat</Link>
          )}
        </span>
        {comment ? <p className={css.comment}>Their comment: {comment}</p> : null}
        {answer ? (
          <details
            className={css.answer}
            open={open}
            onToggle={(event) => setOpen(event.currentTarget.open)}
          >
            <summary>{open ? "Hide the answer" : "Show the answer"}</summary>
            {open ? (
              <div className={css.answerText}>
                <Text>{answer.text}</Text>
              </div>
            ) : null}
          </details>
        ) : (
          <span className={clsx(styles.entryMeta, css.meta)}>No answer was recorded</span>
        )}
      </div>
      <span />
    </li>
  );
}
