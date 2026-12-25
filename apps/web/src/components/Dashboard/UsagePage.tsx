import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { HistoryLink, Reader } from "./adminActions";
import { request } from "./api";
import DailyChart, { ChartBones, formatDay } from "./DailyChart";
import Shell from "./Shell";
import { DASHBOARD_API, USAGE_DAYS, type AdminUsage, type UsageDays } from "@cpabear/core/account/protocol";
import { Message, Pager, plural, styles, Tabs } from "./shared";
import { Bone, ReaderBones, Skeleton, TabBones, vary } from "./Skeletons";

// /admin/usage: how much readers use Ask AI over the last 7, 30, or 90 days,
// from /api/admin/usage (worker/admin.ts): the totals, the questions asked each
// day, and each reader's share. It counts questions, tokens, and ratings, and
// never shows what anyone asked.

const PERIODS = USAGE_DAYS.map((days) => ({ value: days, label: `Last ${days} days` }));

const HEAD = (
  <thead>
    <tr>
      <th scope="col">Reader</th>
      {["Questions", "Today", "Input tokens", "Output tokens", "Ratings", "Last asked"].map(
        (label) => (
          <th key={label} scope="col" className={styles.alignRight}>
            {label}
          </th>
        ),
      )}
      <th scope="col" className={styles.alignRight}>
        <span className={styles.srOnly}>History</span>
      </th>
    </tr>
  </thead>
);

/** "1.2M", "12K", "940": tokens run to the millions. */
const compact = (n: number): string =>
  n.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 });

export default function UsagePage(): React.JSX.Element {
  return (
    <Shell
      page="usage"
      title="Ask AI usage"
      lead="The questions readers asked, the tokens their answers took, and how they rated them. Saved answers cost nothing and are not counted as questions. Days are in UTC."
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
          {["Questions", "Readers who asked", "Input tokens", "Output tokens", "Ratings"].map(
            (label) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <span className={styles.figure}>
                    <Bone width="4.5rem" />
                  </span>
                  <span className={styles.figureNote}>
                    {label === "Input tokens" || label === "Ratings" ? <Bone width="4rem" /> : null}
                  </span>
                </dd>
              </div>
            ),
          )}
        </dl>
        <ChartBones />
        <h2 className={styles.sectionTitle}>By reader</h2>
      </Skeleton>
      <div className={styles.usageReaders}>
        <ReaderBones
          label="Loading how much readers use Ask AI"
          head={HEAD}
          rows={6}
          cells={(row) => (
            <>
              {["1.5rem", "1rem", "2.5rem", "2.5rem", vary(row, "2.5rem", "5rem"), "5rem", "3rem"].map(
                (width, i) => (
                  <td key={i} className={styles.alignRight}>
                    <Bone width={width} />
                  </td>
                ),
              )}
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
  const figures: { label: string; value: string; note?: string }[] = [
    { label: "Questions", value: totals.questions.toLocaleString() },
    { label: "Readers who asked", value: totals.readers.toLocaleString() },
    {
      label: "Input tokens",
      value: compact(totals.inputTokens),
      note: cached > 0 ? `${cached}% cached` : undefined,
    },
    { label: "Output tokens", value: compact(totals.outputTokens) },
    {
      label: "Ratings",
      value: (totals.up + totals.down).toLocaleString(),
      note: totals.up + totals.down > 0 ? `${totals.up} up, ${totals.down} down` : undefined,
    },
  ];
  return (
    <dl className={styles.figures}>
      {figures.map(({ label, value, note }) => (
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
                      <td className={number}>{user.today.toLocaleString()}</td>
                      <td className={number}>{compact(user.inputTokens)}</td>
                      <td className={number}>{compact(user.outputTokens)}</td>
                      <td className={number}>{ratings(user)}</td>
                      <td className={clsx(number, styles.quiet)}>
                        {user.lastDay ? formatDay(user.lastDay) : "Not in this period"}
                      </td>
                      <td className={styles.alignRight}>
                        <HistoryLink user={user}>History</HistoryLink>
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
                  <span>{user.today.toLocaleString()} today</span>
                  <span>{compact(user.inputTokens)} tokens in</span>
                  <span>{compact(user.outputTokens)} out</span>
                  <span>Ratings: {ratings(user).toLowerCase()}</span>
                  <HistoryLink user={user}>History</HistoryLink>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
