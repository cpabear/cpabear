import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { Reader } from "./adminActions";
import { request } from "./api";
import DayBars, { ChartBones, formatDay } from "./DayBars";
import Shell from "./Shell";
import {
  DASHBOARD_API,
  USAGE_DAYS,
  type AdminReader,
  type AdminUsage,
  type AskedCounts,
  type UsageDays,
} from "@cpabear/core/account/protocol";
import { Message, Pager, plural, styles, Tabs } from "./shared";
import { Bone, ReaderBones, rowsOf, Skeleton, TabBones, vary } from "./Skeletons";
import css from "./study.module.css";

// /admin/usage: how much readers use Ask AI over the last 7, 30, or 90 days,
// from /api/admin/usage (worker/admin.ts): the totals, the questions asked each
// day, how often each suggested question is picked, and each reader's share. It
// counts suggested questions, readers' own, and both together. What they asked
// is on /admin/questions (QuestionsPage.tsx).

/** The questions a reader picked rather than typed: the suggested ones, and the
 *  follow-ups offered under an answer. */
const pickedOf = ({ suggested, saved, followups }: AskedCounts): number =>
  suggested + saved + followups;

const PERIODS = USAGE_DAYS.map((days) => ({ value: days, label: `Last ${days} days` }));

const HEAD = (
  <thead>
    <tr>
      <th scope="col">Reader</th>
      {[
        ...["All", "Suggested", "Custom"],
        ...["Input tokens", "Output tokens", "Ratings", "Last asked"],
      ].map((label) => (
        <th key={label} scope="col" className={styles.alignRight}>
          {label}
        </th>
      ))}
      <th scope="col" className={styles.alignRight}>
        <span className={styles.srOnly}>What they asked</span>
      </th>
    </tr>
  </thead>
);

const PRESET_HEAD = (
  <thead>
    <tr>
      <th scope="col">Suggested question</th>
      {["Asked", "Saved answer", "Live answer", "Ratings"].map((label) => (
        <th key={label} scope="col" className={styles.alignRight}>
          {label}
        </th>
      ))}
    </tr>
  </thead>
);

/** What a suggested question is about, which its ID starts with: several have
 *  the same words. */
const SUBJECTS: Record<string, string> = { mcq: "question", tbs: "simulation", card: "flashcard" };
const subjectOf = (preset: string): string => SUBJECTS[preset.split("-")[0]] ?? "";

const FIGURES = [
  ...["Questions", "Suggested", "Custom", "Readers who asked"],
  ...["Input tokens", "Output tokens", "Ratings"],
];

/** A link to what one reader asked (/admin/questions). */
function QuestionsLink({ user }: { user: AdminReader }): React.JSX.Element {
  return (
    <Link
      to={`/admin/questions?user=${encodeURIComponent(user.id)}`}
      aria-label={`What ${user.name || user.email} asked`}
    >
      Questions
    </Link>
  );
}

/** "1.2M", "12K", "940": tokens run to the millions. */
const compact = (n: number): string =>
  n.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 });

export default function UsagePage(): React.JSX.Element {
  return (
    <Shell
      page="usage"
      title="Ask AI usage"
      lead="How many questions readers asked, from the suggested ones and in their own words, the tokens the answers took, and how readers rated them. Suggested questions with a saved answer cost nothing, and are counted for readers who allow data about how they use the site, with or without an account. Days are in UTC."
      description="How much readers use Ask AI, for the book's admins."
      wide
      skeleton={
        <>
          <Skeleton>
            <TabBones widths={PERIODS.map(() => "5rem")} />
          </Skeleton>
          <UsageBones />
        </>
      }
    >
      <Usage />
    </Shell>
  );
}

function UsageBones(): React.JSX.Element {
  return (
    <div className={styles.spaced}>
      <Skeleton>
        <dl className={styles.figures}>
          {FIGURES.map((label, i) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <span className={styles.figure}>
                  <Bone width="4.5rem" />
                </span>
                <span className={styles.figureNote}>
                  {i > 0 && i < 5 ? <Bone width="4rem" /> : null}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <ChartBones title={CHART} tabs={["1.25rem", "4rem", "3.25rem"]} />
        <div className={css.block}>
          <h2 className={styles.sectionTitle}>By suggested question</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              {PRESET_HEAD}
              <tbody>
                {rowsOf(4).map((row) => (
                  <tr key={row}>
                    <td>
                      <Bone width={vary(row, "17rem", "12rem", "15rem")} />
                    </td>
                    {["1.5rem", "1.5rem", "1.5rem", "4rem"].map((width, i) => (
                      <td key={i} className={styles.alignRight}>
                        <Bone width={width} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <h2 className={styles.sectionTitle}>By reader</h2>
      </Skeleton>
      <div className={styles.usageReaders}>
        <ReaderBones
          label="Loading how much readers use Ask AI"
          head={HEAD}
          rows={6}
          cells={(row) => (
            <>
              {[
                ...["1.5rem", "1.5rem", "1.5rem", "2.5rem", "2.5rem"],
                ...[vary(row, "2.5rem", "5rem"), "3.5rem", "4rem"],
              ].map((width, i) => (
                <td key={i} className={styles.alignRight}>
                  <Bone width={width} />
                </td>
              ))}
            </>
          )}
        />
      </div>
    </div>
  );
}

function Usage(): React.JSX.Element {
  const [days, setDays] = useState<UsageDays>(30);
  const [page, setPage] = useState(0);
  const [usage, setUsage] = useState<AdminUsage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const seq = useRef(0);

  const load = useCallback(async () => {
    const id = ++seq.current;
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({ days: String(days), page: String(page) });
    const result = await request<AdminUsage>(`${DASHBOARD_API.adminUsage}?${params}`);
    if (id !== seq.current) return;
    if (result.ok) setUsage(result.data);
    else setError(result.message);
    setLoading(false);
  }, [days, page]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <>
      <Tabs
        label="Period"
        options={PERIODS}
        value={days}
        onChange={(next) => {
          setDays(next);
          setPage(0);
        }}
      />
      {error ? <Message kind="error">{error}</Message> : null}
      {usage === null ? (
        loading ? (
          <UsageBones />
        ) : null
      ) : (
        // The last numbers stay, dimmed, while the next ones load.
        <div className={clsx(styles.spaced, styles.usage)} aria-busy={loading || undefined}>
          <Totals totals={usage.totals} />
          <DailyChart daily={usage.daily} />
          <Presets presets={usage.presets} />
          <Readers usage={usage} />
          <Pager
            page={usage.page}
            pages={Math.ceil(usage.total / usage.pageSize)}
            busy={loading}
            label="Pages of readers"
            onChange={setPage}
          />
        </div>
      )}
    </>
  );
}

function Totals({ totals }: { totals: AdminUsage["totals"] }): React.JSX.Element {
  const cached =
    totals.inputTokens > 0 ? Math.round((totals.cachedTokens / totals.inputTokens) * 100) : 0;
  const picked = pickedOf(totals);
  const number = (count: number) => count.toLocaleString();
  const ways = [
    totals.saved > 0 ? `${number(totals.saved)} saved` : null,
    totals.suggested > 0 ? `${number(totals.suggested)} live` : null,
    totals.followups > 0 ? plural(totals.followups, "follow-up") : null,
  ].filter((way) => way !== null);
  // In the order of FIGURES.
  const figures: { value: string; note?: string }[] = [
    { value: number(totals.questions) },
    { value: number(picked), note: ways.join(", ") },
    {
      value: number(totals.typed),
      note:
        totals.questions > 0
          ? `${Math.round((totals.typed / totals.questions) * 100)}% of all`
          : undefined,
    },
    {
      value: number(totals.readers),
      note: totals.guests > 0 ? `${number(totals.guests)} asked with no account` : undefined,
    },
    { value: compact(totals.inputTokens), note: cached > 0 ? `${cached}% cached` : undefined },
    { value: compact(totals.outputTokens) },
    {
      value: number(totals.up + totals.down),
      note: totals.up + totals.down > 0 ? `${totals.up} up, ${totals.down} down` : undefined,
    },
  ];
  return (
    <dl className={styles.figures}>
      {figures.map(({ value, note }, i) => (
        <div key={FIGURES[i]}>
          <dt>{FIGURES[i]}</dt>
          <dd>
            <span className={styles.figure}>{value}</span>
            {note ? <span className={styles.figureNote}>{note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const CHART = "Questions each day";

const SHOWN = [
  { value: "all", label: "All" },
  { value: "picked", label: "Suggested" },
  { value: "typed", label: "Custom" },
] as const;
type Shown = (typeof SHOWN)[number]["value"];

/** The questions asked each day: all of them, or only the suggested ones or
 *  the readers' own. */
function DailyChart({ daily }: { daily: AdminUsage["daily"] }): React.JSX.Element {
  const [shown, setShown] = useState<Shown>("all");
  return (
    <DayBars
      title={CHART}
      tabs={<Tabs label="Which questions" options={SHOWN} value={shown} onChange={setShown} />}
      // One scale for all three, so that they can be compared.
      most={Math.max(...daily.map((day) => day.questions))}
      columns={["Suggested", "Custom", "All", "Readers"]}
      days={daily.map((day) => {
        const picked = pickedOf(day);
        const count = { all: day.questions, picked, typed: day.typed }[shown];
        return {
          day: day.day,
          count,
          label: plural(count, "question"),
          note:
            shown === "all" && count > 0
              ? `${picked.toLocaleString()} suggested, ${day.typed.toLocaleString()} custom`
              : undefined,
          cells: [picked, day.typed, day.questions, day.readers],
        };
      })}
    />
  );
}

function Presets({ presets }: { presets: AdminUsage["presets"] }): React.JSX.Element | null {
  if (presets.length === 0) return null;
  const number = clsx(styles.alignRight, styles.numeric, styles.nowrap);
  return (
    <section className={css.block} aria-labelledby="usage-presets">
      <h2 id="usage-presets" className={styles.sectionTitle}>
        By suggested question
      </h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          {PRESET_HEAD}
          <tbody>
            {presets.map((preset) => (
              <tr key={preset.id}>
                <td>
                  {preset.label} <span className={styles.quiet}>{subjectOf(preset.id)}</span>
                </td>
                <td className={number}>{(preset.saved + preset.suggested).toLocaleString()}</td>
                <td className={number}>{preset.saved.toLocaleString()}</td>
                <td className={number}>{preset.suggested.toLocaleString()}</td>
                <td className={number}>{ratings(preset)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const ratings = ({ up, down }: { up: number; down: number }): string =>
  up + down === 0 ? "None" : `${up} up, ${down} down`;

function Readers({ usage }: { usage: AdminUsage }): React.JSX.Element {
  const { users } = usage;
  return (
    <section className={styles.usageReaders} aria-labelledby="usage-readers">
      <h2 id="usage-readers" className={styles.sectionTitle}>
        By reader
      </h2>
      {users.length === 0 ? (
        <p className={styles.empty}>Nobody has used Ask AI in this period.</p>
      ) : (
        <>
          <div className={clsx(styles.tableWrap, styles.desktopOnly)}>
            <table className={styles.table}>
              {HEAD}
              <tbody>
                {users.map((user) => {
                  const number = clsx(styles.alignRight, styles.numeric, styles.nowrap);
                  return (
                    <tr key={user.id}>
                      <td>
                        <Reader user={user} />
                      </td>
                      <td className={number}>{user.questions.toLocaleString()}</td>
                      <td className={number}>{pickedOf(user).toLocaleString()}</td>
                      <td className={number}>{user.typed.toLocaleString()}</td>
                      <td className={number}>{compact(user.inputTokens)}</td>
                      <td className={number}>{compact(user.outputTokens)}</td>
                      <td className={number}>{ratings(user)}</td>
                      <td className={clsx(number, styles.quiet)}>
                        {user.lastDay ? formatDay(user.lastDay) : "Not in this period"}
                      </td>
                      <td className={styles.alignRight}>
                        <QuestionsLink user={user} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <ul className={clsx(styles.phoneList, styles.phoneOnly)}>
            {users.map((user) => (
              <li key={user.id} className={styles.phoneRow}>
                <Reader user={user} />
                <span className={styles.phoneMeta}>
                  <span>{plural(user.questions, "question")}</span>
                  <span>{pickedOf(user).toLocaleString()} suggested</span>
                  <span>{user.typed.toLocaleString()} custom</span>
                  <span>{compact(user.inputTokens)} tokens in</span>
                  <span>{compact(user.outputTokens)} out</span>
                  <span>Ratings: {ratings(user).toLowerCase()}</span>
                  <QuestionsLink user={user} />
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
