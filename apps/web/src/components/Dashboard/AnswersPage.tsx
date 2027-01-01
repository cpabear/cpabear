import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { Check } from "lucide-react";
import {
  STUDY_API,
  STUDY_DAYS,
  type AdminAnswers,
  type AdminAnswersTo,
  type AdminAttempt,
  type AdminAttemptList,
  type AnswerCounts,
  type AnswerKind,
  type AnswerSort,
  type QuestionStats,
  type StudyDays,
} from "@cpabear/core/account/study";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import { Reader } from "./adminActions";
import { request } from "./api";
import { SearchField, Select } from "./bookLists";
import Shell from "./Shell";
import { dayLabel, formatTime, Message, Pager, plural, styles, Tabs } from "./shared";
import { Bone, EntryBones, rowsOf, SearchBones, Skeleton, TabBones, vary } from "./Skeletons";
import { Chapter, FileLink, percent, placeOf, Text } from "./study";
import css from "./study.module.css";

// /admin/answers: how readers answer the multiple-choice questions and the
// simulations, from the data about how people use the site
// (worker/adminStudy.ts): each question with its answers counted, or every
// answer on its own, newest first. The address names one question
// (?question=<id>), with how often each choice was picked, or one reader
// (?user=<id>) or visit (?visit=<id>).

const SEARCH_DELAY = 300;

const PERIODS = STUDY_DAYS.map((days) => ({
  value: days,
  label: days === 0 ? "All time" : `Last ${days} days`,
}));

type Lists = "questions" | "attempts";
const LISTS: { value: Lists; label: string }[] = [
  { value: "questions", label: "By question" },
  { value: "attempts", label: "Every answer" },
];

const KINDS: Record<AnswerKind, string> = {
  answer: "Multiple choice",
  simulation: "Simulations",
};

export default function AnswersPage(): React.JSX.Element {
  return (
    <Shell
      page="answers"
      title="Practice answers"
      lead="How readers answer the practice questions and simulations, second tries included, in the chapters, practice sets, and sessions. These are the answers of readers who allow data about how they use the site, with or without an account."
      description="How readers answer the practice questions, for the book's admins."
      wide
      skeleton={
        <>
          <Skeleton>
            <TabBones widths={["5rem", "5.5rem", "5.5rem", "3.5rem"]} />
            <div className={styles.spaced}>
              <SearchBones />
            </div>
          </Skeleton>
          <StatsBones />
        </>
      }
    >
      <Answers />
    </Shell>
  );
}

function Answers(): React.JSX.Element {
  const params = new URLSearchParams(useLocation().search);
  const question = params.get("question");
  const user = params.get("user");
  const visit = params.get("visit");
  // One reader's answers show from the start, and the lists of everyone's for
  // the last month.
  const one = user || visit;
  const [chosen, setDays] = useState<Record<"one" | "all", StudyDays>>({ one: 0, all: 30 });
  const shown = one ? "one" : "all";
  const days = chosen[shown];
  const period = (
    <Tabs
      label="Period"
      options={PERIODS}
      value={days}
      onChange={(next) => setDays({ ...chosen, [shown]: next })}
    />
  );

  if (question) return <OneQuestion key={question} id={question} days={days} period={period} />;
  if (one) {
    return (
      <>
        {period}
        <Attempts key={`${user} ${visit}`} days={days} filter={user ? { user } : { visit: visit! }} />
      </>
    );
  }
  return <AllAnswers days={days} period={period} />;
}

/** Loads from `url` again whenever it changes. The last answer stays until the
 *  next one is here. */
function useLoaded<T>(url: string): { data: T | null; loading: boolean; error: string | null } {
  const [state, setState] = useState<{ data: T | null; loading: boolean; error: string | null }>({
    data: null,
    loading: true,
    error: null,
  });
  useEffect(() => {
    let current = true;
    setState((before) => ({ ...before, loading: true, error: null }));
    void request<T>(url).then((result) => {
      if (!current) return;
      setState((before) =>
        result.ok
          ? { data: result.data, loading: false, error: null }
          : { ...before, loading: false, error: result.message },
      );
    });
    return () => {
      current = false;
    };
  }, [url]);
  return state;
}

function AllAnswers({
  days,
  period,
}: {
  days: StudyDays;
  period: React.ReactNode;
}): React.JSX.Element {
  const [list, setList] = useState<Lists>("questions");
  const [kind, setKind] = useState<AnswerKind>("answer");
  const [exam, setExam] = useState<string | null>(null);
  const [sort, setSort] = useState<AnswerSort>("answers");
  const [query, setQuery] = useState("");
  const typed = useRested(query);
  const filter = useMemo(() => ({ kind, ...(exam ? { exam } : {}) }), [kind, exam]);

  return (
    <>
      <Tabs label="List" options={LISTS} value={list} onChange={setList} />
      <div className={styles.spaced}>{period}</div>
      <div className={clsx(styles.toolbar, styles.spaced)}>
        <div className={css.selects}>
          <Select label="Kind" value={kind} onChange={(next) => setKind(next as AnswerKind)}>
            {(Object.keys(KINDS) as AnswerKind[]).map((value) => (
              <option key={value} value={value}>
                {KINDS[value]}
              </option>
            ))}
          </Select>
          <Select label="Exam section" value={exam} onChange={setExam}>
            <option value="">All sections</option>
            {EXAM_SECTIONS.map(({ id, code }) => (
              <option key={id} value={id}>
                {code}
              </option>
            ))}
          </Select>
          {list === "questions" ? (
            <Select label="Order" value={sort} onChange={(next) => setSort(next as AnswerSort)}>
              <option value="answers">Most answered first</option>
              <option value="missed">Most missed first</option>
            </Select>
          ) : null}
        </div>
        {list === "questions" ? (
          <SearchField
            label="Search questions by ID"
            placeholder="Search by ID"
            value={query}
            onChange={setQuery}
          />
        ) : null}
      </div>
      {list === "questions" ? (
        <Stats
          key={`${days} ${kind} ${exam} ${sort} ${typed}`}
          query={{ days, sort, q: typed, ...filter }}
          kind={kind}
        />
      ) : (
        <Attempts days={days} filter={filter} />
      )}
      <Files />
    </>
  );
}

/** What is typed, after a short rest. */
function useRested(text: string): string {
  const [rested, setRested] = useState(text);
  useEffect(() => {
    const timer = window.setTimeout(() => setRested(text.trim()), SEARCH_DELAY);
    return () => window.clearTimeout(timer);
  }, [text]);
  return rested;
}

const queryOf = (values: Record<string, string | number>): string =>
  new URLSearchParams(Object.entries(values).map(([name, value]) => [name, String(value)])).toString();

/* Each question */

const seconds = (value: number | null): string => {
  if (value === null) return "";
  const whole = Math.round(value);
  return whole < 60 ? `${whole} sec` : `${Math.floor(whole / 60)} min ${whole % 60} sec`;
};

const STATS_HEAD = (
  <thead>
    <tr>
      <th scope="col">Question</th>
      {["Answers", "Readers", "Right at first", "Right in all", "Average time"].map((label) => (
        <th key={label} scope="col" className={styles.alignRight}>
          {label}
        </th>
      ))}
    </tr>
  </thead>
);

const FIGURES = ["Answers", "Questions", "Readers", "Right at first", "Right in all", "Average time"];

function StatsBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading the answers" className={styles.spaced}>
      <dl className={styles.figures}>
        {FIGURES.map((label) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className={styles.figure}>
                <Bone width="3.5rem" />
              </span>
              <span className={styles.figureNote}>
                {label === "Answers" ? <Bone width="5rem" /> : null}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <div className={clsx(styles.tableWrap, styles.desktopOnly)}>
        <table className={styles.table}>
          {STATS_HEAD}
          <tbody>
            {rowsOf(8).map((row) => (
              <tr key={row}>
                <td>
                  <span className={css.name}>
                    <Bone width="8rem" />
                    <Bone width={vary(row, "26rem", "22rem", "28rem")} />
                    <span className={css.chapter}>
                      <Bone width={vary(row, "8rem", "11rem")} />
                    </span>
                  </span>
                </td>
                {["2rem", "2rem", "2.5rem", "2.5rem", "3rem"].map((width, i) => (
                  <td key={i} className={styles.alignRight}>
                    <Bone width={width} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={clsx(styles.phoneList, styles.phoneOnly)}>
        {rowsOf(6).map((row) => (
          <div key={row} className={styles.phoneRow}>
            <Bone width="8rem" />
            <Bone width={vary(row, "90%", "75%")} />
            <span className={styles.phoneMeta}>
              <Bone width="5rem" />
              <Bone width="6rem" />
            </span>
          </div>
        ))}
      </div>
    </Skeleton>
  );
}

/** The numbers over a list, or over one question. */
function Figures({
  totals,
  questions,
}: {
  totals: AnswerCounts;
  questions?: number;
}): React.JSX.Element {
  const again = totals.answers - totals.firsts;
  const figures: [label: string, value: string, note?: string][] = [
    [
      "Answers",
      totals.answers.toLocaleString(),
      again > 0 ? `${again.toLocaleString()} after a first try` : undefined,
    ],
    ...(questions === undefined
      ? []
      : ([["Questions", questions.toLocaleString()]] as [string, string][])),
    ["Readers", totals.readers.toLocaleString()],
    ["Right at first", percent(totals.firstRight)],
    ["Right in all", percent(totals.right)],
    ["Average time", seconds(totals.seconds) || "Not known"],
  ];
  return (
    <dl className={styles.figures}>
      {figures.map(([label, value, note]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <span className={styles.figure}>{value}</span>
            {note ? <span className={styles.figureNote}>{note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Stats({
  query,
  kind,
}: {
  query: Record<string, string | number>;
  kind: AnswerKind;
}): React.JSX.Element {
  const [page, setPage] = useState(0);
  const { data, loading, error } = useLoaded<AdminAnswers>(
    `${STUDY_API.answers}?${queryOf({ ...query, page })}`,
  );
  if (!data) return error ? <Message kind="error">{error}</Message> : <StatsBones />;
  const number = clsx(styles.alignRight, styles.numeric, styles.nowrap);
  return (
    <div className={clsx(styles.spaced, styles.usage)} aria-busy={loading || undefined}>
      {error ? <Message kind="error">{error}</Message> : null}
      {data.questions.length === 0 ? (
        <p className={styles.empty}>No answers here.</p>
      ) : (
        <>
          <Figures totals={data.totals} questions={data.totals.questions} />
          <div className={clsx(styles.tableWrap, styles.desktopOnly)}>
            <table className={styles.table}>
              {STATS_HEAD}
              <tbody>
                {data.questions.map((question) => (
                  <tr key={question.id}>
                    <td>
                      <Name question={question} />
                    </td>
                    <td className={number}>{question.answers.toLocaleString()}</td>
                    <td className={number}>{question.readers.toLocaleString()}</td>
                    <td className={number}>{percent(question.firstRight)}</td>
                    <td className={number}>{percent(question.right)}</td>
                    <td className={number}>{seconds(question.seconds)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={clsx(styles.phoneList, styles.phoneOnly)}>
            {data.questions.map((question) => (
              <li key={question.id} className={styles.phoneRow}>
                <Name question={question} />
                <span className={styles.phoneMeta}>
                  <span>{plural(question.answers, "answer")}</span>
                  <span>{percent(question.firstRight)} right at first</span>
                  <span>{percent(question.right)} in all</span>
                  <span>{seconds(question.seconds)}</span>
                </span>
              </li>
            ))}
          </ul>
          <Pager
            page={data.page}
            pages={Math.ceil(data.totals.questions / data.pageSize)}
            busy={loading}
            label="Pages of questions"
            onChange={setPage}
          />
          <p className={styles.footnote}>
            A first try is a reader's first answer to a question on a visit to the site.{" "}
            {kind === "simulation" ? "Right is the share of a simulation's responses. " : null}
            The time is from the exam view, which shows one question at a time.
          </p>
        </>
      )}
    </div>
  );
}

const answersUrl = (name: "question" | "user" | "visit", id: string): string =>
  `/admin/answers?${name}=${encodeURIComponent(id)}`;

function Name({ question }: { question: QuestionStats }): React.JSX.Element {
  return (
    <span className={css.name}>
      <Link to={answersUrl("question", question.id)}>{question.id}</Link>
      <span>{question.text || "This question is no longer in the book."}</span>
      {question.chapter ? (
        <span className={clsx(css.chapter, css.meta)}>
          <Chapter chapter={question.chapter} />
        </span>
      ) : null}
    </span>
  );
}

/* One question */

function AllLink(): React.JSX.Element {
  return (
    <Link to="/admin/answers" className={clsx(styles.textButton, styles.textButtonLink)}>
      Show every question
    </Link>
  );
}

function OneQuestion({
  id,
  days,
  period,
}: {
  id: string;
  days: StudyDays;
  period: React.ReactNode;
}): React.JSX.Element {
  const { data, loading, error } = useLoaded<AdminAnswersTo>(
    `${STUDY_API.answers}?${queryOf({ question: id, days })}`,
  );
  const most = Math.max(1, data?.answers ?? 1);
  return (
    <>
      <div className={styles.toolbar}>
        <h2 className={styles.sectionTitle}>{id}</h2>
        <span className={clsx(css.chapter, css.meta)}>
          {data?.chapter ? <Chapter chapter={data.chapter} /> : null}
        </span>
        <span className={clsx(css.chapter, css.meta)}>
          <Link to={placeOf(id)}>On the site</Link>
        </span>
        <span className={styles.toolbarEnd}>
          <AllLink />
        </span>
      </div>
      {error ? <Message kind="error">{error}</Message> : null}
      {data ? (
        <div className={css.question}>
          <Text>{data.asks}</Text>
        </div>
      ) : null}
      {period}
      {data ? (
        <div className={clsx(styles.spaced, styles.usage)} aria-busy={loading || undefined}>
          <Figures totals={data} />
          <h3 className={styles.sectionTitle}>
            {data.kind === "answer" ? "What readers picked" : "Responses they got right"}
          </h3>
          <ul className={css.parts}>
            {data.parts.map(({ label, correct, count, firsts }, i) => (
              <li key={i} className={css.part}>
                <span className={css.partLabel}>
                  {correct === null ? null : correct ? (
                    <Check className={css.partMark} strokeWidth={3} role="img" aria-label="The answer:" />
                  ) : (
                    <span className={css.partMark} />
                  )}
                  {data.kind === "answer" ? <Text>{label}</Text> : label}
                </span>
                <span>
                  <span
                    className={css.bar}
                    data-correct={correct ? "" : undefined}
                    style={{ width: `${(count / most) * 100}%` }}
                  />
                </span>
                <span className={css.partCount}>
                  <strong>{percent(count / most)}</strong>
                  {plural(count, "answer")}, {firsts.toLocaleString()} at first
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : loading ? (
        <StatsBones />
      ) : null}
      <h3 className={styles.sectionTitle}>Every answer</h3>
      <Attempts days={days} filter={{ question: id }} />
    </>
  );
}

/* Every answer */

const PLACES = { textbook: "Textbook", set: "Practice set", session: "Session" } as const;
const DEVICES = { phone: "Phone", tablet: "Tablet", desktop: "Computer" } as const;
const tryName = (n: number): string =>
  ["First try", "Second try", "Third try"][n - 1] ?? `Try ${n}`;

function Attempts({
  days,
  filter,
}: {
  days: StudyDays;
  filter: Record<string, string>;
}): React.JSX.Element {
  const [list, setList] = useState<AdminAttemptList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const seq = useRef(0);
  const query = queryOf({ days, ...filter });

  const load = useCallback(
    async (offset: number) => {
      const id = ++seq.current;
      setLoading(true);
      setError(null);
      const result = await request<AdminAttemptList>(
        `${STUDY_API.attempts}?${query}&offset=${offset}`,
      );
      if (id !== seq.current) return;
      if (result.ok) {
        setList((before) =>
          offset > 0 && before
            ? { ...result.data, attempts: [...before.attempts, ...result.data.attempts] }
            : result.data,
        );
      } else setError(result.message);
      setLoading(false);
    },
    [query],
  );
  useEffect(() => {
    void load(0);
  }, [load]);

  const attempts = list?.attempts ?? [];
  const groups = useMemo(() => {
    const found: { label: string; attempts: AdminAttempt[] }[] = [];
    for (const attempt of attempts) {
      const label = dayLabel(attempt.at);
      const last = found.at(-1);
      if (last?.label === label) last.attempts.push(attempt);
      else found.push({ label, attempts: [attempt] });
    }
    return found;
  }, [attempts]);

  const one = filter.user || filter.visit;
  return (
    <>
      {one ? (
        <div className={clsx(styles.toolbar, styles.spaced)}>
          {list?.user ? <Reader user={list.user} /> : null}
          {filter.visit ? <span>One visit to the site, without an account</span> : null}
          <span className={styles.toolbarEnd}>
            <AllLink />
          </span>
        </div>
      ) : null}
      {error ? <Message kind="error">{error}</Message> : null}
      {list === null ? (
        loading ? (
          <EntryBones label="Loading every answer" who />
        ) : null
      ) : attempts.length === 0 ? (
        <p className={styles.empty}>No answers here.</p>
      ) : (
        <div className={clsx(styles.spaced, styles.usage)} aria-busy={loading || undefined}>
          {groups.map((group) => (
            <section key={group.label} className={styles.day} aria-label={group.label}>
              <h2 className={styles.dayTitle}>{group.label}</h2>
              <ul className={styles.list}>
                {group.attempts.map((attempt) => (
                  <OneAttempt
                    key={attempt.id}
                    attempt={attempt}
                    named={!one}
                    about={!filter.question}
                  />
                ))}
              </ul>
            </section>
          ))}
          <div className={styles.pager}>
            <span className={styles.count}>
              {attempts.length < list.total
                ? `Showing ${attempts.length.toLocaleString()} of ${plural(list.total, "answer")}`
                : plural(list.total, "answer")}
            </span>
            {attempts.length < list.total ? (
              <button
                type="button"
                className={styles.button}
                onClick={() => void load(attempts.length)}
                disabled={loading}
              >
                Show more
              </button>
            ) : null}
          </div>
        </div>
      )}
    </>
  );
}

function OneAttempt({
  attempt,
  named,
  about,
}: {
  attempt: AdminAttempt;
  /** It says whose it is. */
  named: boolean;
  /** It says which question it is to. */
  about: boolean;
}): React.JSX.Element {
  const { user, right, total, kind, choice } = attempt;
  const all = right === total;
  return (
    <li className={clsx(styles.entry, css.row)}>
      <span className={styles.entryTime}>{formatTime(attempt.at)}</span>
      <div className={styles.entryText}>
        {about ? (
          <Link to={answersUrl("question", attempt.question)} className={styles.entryTitle}>
            {attempt.text || attempt.question}
          </Link>
        ) : null}
        <span className={clsx(styles.entryMeta, css.meta)}>
          {about ? <span>{attempt.question}</span> : null}
          {named ? (
            user ? (
              <Link to={answersUrl("user", user.id)}>{user.name || user.email}</Link>
            ) : (
              <Link to={answersUrl("visit", attempt.visit)}>No account</Link>
            )
          ) : null}
          <span className={all ? css.right : css.wrong}>
            {kind === "simulation" ? `${right} of ${total} right` : all ? "Right" : "Wrong"}
          </span>
          <span>{tryName(attempt.attempt)}</span>
          {attempt.seconds === null ? null : <span>{seconds(attempt.seconds)}</span>}
          {attempt.place ? <span>{PLACES[attempt.place]}</span> : null}
          {attempt.view ? <span>{attempt.view === "exam" ? "Exam view" : "Study view"}</span> : null}
          <span>{DEVICES[attempt.device]}</span>
        </span>
        {choice ? (
          <span className={clsx(css.comment, css.picked)}>
            <span className={styles.quiet}>Picked:</span> <Text>{choice}</Text>
          </span>
        ) : null}
      </div>
      <span />
    </li>
  );
}

function Files(): React.JSX.Element {
  return (
    <section className={css.files} aria-labelledby="answers-files">
      <h2 id="answers-files" className={styles.sectionTitle}>
        Everything in a file
      </h2>
      <ul>
        <li>
          <FileLink what="research">Data for research</FileLink>
          Only what readers allow for research.
        </li>
        <li>
          <FileLink what="improve">Data to improve the site</FileLink>
          Only what readers allow for that.
        </li>
      </ul>
      <p className={styles.footnote}>
        Each file has every event as a row of CSV: time on a page, answers to questions and
        simulations, flashcards turned over, uses of Ask AI, and settings. A reader is a random ID,
        and a choice is counted from 1.
      </p>
    </section>
  );
}
