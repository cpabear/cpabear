import React, { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { withCodes } from "@site/src/components/SectionCode";
import { DASHBOARD_API, USAGE_DAYS, type UsageDays } from "@cpabear/core/account/protocol";
import type { AdminTraffic, TrafficCounts, TrafficRow } from "@cpabear/core/account/traffic";
import { request } from "./api";
import DayBars, { ChartBones } from "./DayBars";
import Shell from "./Shell";
import { Message, plural, styles, Tabs } from "./shared";
import { Bone, rowsOf, Skeleton, TabBones, vary } from "./Skeletons";
import css from "./traffic.module.css";

// /admin/traffic: how many people come to the site over the last 7, 30, or 90
// days, from /api/admin/traffic (worker/traffic.ts), which reads Cloudflare Web
// Analytics: the totals, each day, the pages opened most, and the sites,
// countries, devices, and browsers that visits come from.

const PERIODS = USAGE_DAYS.map((days) => ({ value: days, label: `Last ${days} days` }));
const FIGURES = ["Visits", "Page views", "Pages in a visit", "New accounts"];
const CHART = "Each day";

/** The lists under the chart, and what each counts. */
const LISTS = [
  { key: "pages", title: "Pages", count: "views" },
  { key: "sources", title: "Where visits come from", count: "visits" },
  { key: "countries", title: "Countries", count: "visits" },
  { key: "devices", title: "Devices", count: "visits" },
  { key: "browsers", title: "Browsers", count: "visits" },
] as const;
type ListKey = (typeof LISTS)[number]["key"];

export default function TrafficPage(): React.JSX.Element {
  return (
    <Shell
      page="traffic"
      title="Site traffic"
      lead="How many people come to the site and what they open, from Cloudflare Web Analytics. A visit starts when someone arrives from another site or goes straight to a page. Days are in UTC."
      description="How many people come to CPA Bear, for the book's admins."
      wide
      skeleton={
        <>
          <Skeleton>
            <TabBones widths={PERIODS.map(() => "5rem")} />
          </Skeleton>
          <TrafficBones />
        </>
      }
    >
      <Traffic />
    </Shell>
  );
}

function TrafficBones(): React.JSX.Element {
  return (
    <div className={styles.spaced}>
      <Skeleton label="Loading the site's traffic">
        <dl className={styles.figures}>
          {FIGURES.map((label) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <span className={styles.figure}>
                  <Bone width="4.5rem" />
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <ChartBones title={CHART} tabs={["2.5rem", "5rem"]} />
        <div className={css.lists}>
          {LISTS.map(({ key, title, count }) => (
            <List key={key} title={title} count={count} wide={key === "pages"}>
              {rowsOf(key === "pages" ? 8 : 4).map((row) => (
                <li key={row} className={css.row}>
                  <Bone width={vary(row, "9rem", "6rem", "7.5rem")} />
                  <Bone width={`${90 - row * 10}%`} />
                  <span className={css.count}>
                    <Bone width="2rem" />
                  </span>
                </li>
              ))}
            </List>
          ))}
        </div>
      </Skeleton>
    </div>
  );
}

function Traffic(): React.JSX.Element {
  const [days, setDays] = useState<UsageDays>(30);
  const [traffic, setTraffic] = useState<AdminTraffic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ status: number; message: string } | null>(null);
  const seq = useRef(0);

  const load = useCallback(async () => {
    const id = ++seq.current;
    setLoading(true);
    setError(null);
    const result = await request<AdminTraffic>(`${DASHBOARD_API.adminTraffic}?days=${days}`);
    if (id !== seq.current) return;
    if (result.ok) setTraffic(result.data);
    else setError(result);
    setLoading(false);
  }, [days]);

  useEffect(() => {
    void load();
  }, [load]);

  if (error?.status === 503) return <Connect />;
  return (
    <>
      <Tabs label="Period" options={PERIODS} value={days} onChange={setDays} />
      {error ? <Message kind="error">{error.message}</Message> : null}
      {traffic === null ? (
        loading ? (
          <TrafficBones />
        ) : null
      ) : (
        // The last numbers stay, dimmed, while the next ones load.
        <div className={clsx(styles.spaced, styles.usage)} aria-busy={loading || undefined}>
          <Totals totals={traffic.totals} />
          <DailyChart daily={traffic.daily} />
          <div className={css.lists}>
            {LISTS.map(({ key, title, count }) => (
              <Shares
                key={key}
                title={title}
                count={count}
                wide={key === "pages"}
                rows={traffic[key]}
                nameOf={(row) =>
                  key === "pages" ? <Page page={row as AdminTraffic["pages"][number]} /> : nameOf(key, row.name)
                }
              />
            ))}
          </div>
          <p className={styles.footnote}>
            Cloudflare counts about one page view in ten and multiplies, so small numbers are rough.
            The numbers leave out the admin pages, robots that Cloudflare knows, browsers that block
            its script, and visitors in the European Economic Area, the United Kingdom, and
            Switzerland, where the script is not added. They include your own visits. New accounts
            are from the site&apos;s own database, without the test accounts.
          </p>
        </div>
      )}
    </>
  );
}

function Totals({ totals }: { totals: AdminTraffic["totals"] }): React.JSX.Element {
  const { views, visits, accounts } = totals;
  // In the order of FIGURES.
  const values = [
    visits.toLocaleString(),
    views.toLocaleString(),
    visits > 0 ? (views / visits).toFixed(1) : "0",
    accounts.toLocaleString(),
  ];
  return (
    <dl className={styles.figures}>
      {values.map((value, i) => (
        <div key={FIGURES[i]}>
          <dt>{FIGURES[i]}</dt>
          <dd>
            <span className={styles.figure}>{value}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

const SHOWN = [
  { value: "visits", label: "Visits" },
  { value: "views", label: "Page views" },
] as const;

function DailyChart({ daily }: { daily: AdminTraffic["daily"] }): React.JSX.Element {
  const [shown, setShown] = useState<keyof TrafficCounts>("visits");
  return (
    <DayBars
      title={CHART}
      tabs={<Tabs label="What to count" options={SHOWN} value={shown} onChange={setShown} />}
      columns={["Visits", "Page views"]}
      days={daily.map((day) => ({
        day: day.day,
        count: day[shown],
        label: plural(day[shown], shown === "visits" ? "visit" : "page view"),
        cells: [day.visits, day.views],
      }))}
    />
  );
}

/** A heading over a list, with what the list counts at the right. */
function List({
  title,
  count,
  wide,
  children,
}: {
  title: string;
  count: keyof TrafficCounts;
  wide: boolean;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <section className={clsx(wide && css.wide)}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionLead}>{count === "visits" ? "By visits" : "By page views"}</p>
      <ul className={css.list}>{children}</ul>
    </section>
  );
}

function Shares({
  rows,
  nameOf,
  ...list
}: {
  title: string;
  count: keyof TrafficCounts;
  wide: boolean;
  rows: TrafficRow[];
  nameOf: (row: TrafficRow) => ReactNode;
}): React.JSX.Element {
  const shown = rows.filter((row) => row[list.count] > 0);
  const top = Math.max(1, ...shown.map((row) => row[list.count]));
  return (
    <List {...list}>
      {shown.length === 0 ? <li className={css.none}>None in this period.</li> : null}
      {shown.map((row) => (
        <li key={row.name} className={css.row}>
          <span className={css.name}>{nameOf(row)}</span>
          <span className={css.bar} style={{ width: `${(row[list.count] / top) * 100}%` }} aria-hidden />
          <span className={css.count}>{row[list.count].toLocaleString()}</span>
        </li>
      ))}
    </List>
  );
}

/** A page: its chapter, or its path when it is not one. */
function Page({ page }: { page: AdminTraffic["pages"][number] }): React.JSX.Element {
  const { chapter, name } = page;
  if (!chapter) return <>{name === "/" ? "Home page" : name}</>;
  // A section's first page has its code in its title: "Regulation (REG)".
  const code = chapter.exam.toUpperCase();
  const title = chapter.title.endsWith(`(${code})`) ? chapter.title : `${code} ${chapter.title}`;
  return (
    <Link to={name}>
      {withCodes(title)}
      {name.startsWith("/practice/") ? ", practice set" : null}
    </Link>
  );
}

/** Cloudflare's name for a site, a country, a device, or a browser, in words. */
function nameOf(list: Exclude<ListKey, "pages">, name: string): string {
  if (list === "sources") return name || "Direct or unknown";
  if (list === "countries") return countryOf(name);
  // "MobileSafari", "desktop"
  const words = name.replace(/([a-z])([A-Z])/g, "$1 $2");
  return words ? words[0].toUpperCase() + words.slice(1) : "Unknown";
}

function countryOf(code: string): string {
  try {
    return new Intl.DisplayNames(undefined, { type: "region" }).of(code) ?? code;
  } catch {
    // Not a code for a country
    return code || "Unknown";
  }
}

/** What to do when the Worker has no key for Cloudflare's analytics. */
function Connect(): React.JSX.Element {
  return (
    <div className={css.steps}>
      <p>
        The numbers are in Cloudflare already. To show them here, the site needs a key that can read
        them and nothing else.
      </p>
      <ol>
        <li>
          In the Cloudflare dashboard, open My Profile, API Tokens, and make a custom token with one
          permission: Account, Account Analytics, Read, for the account that holds the site.
        </li>
        <li>
          Save it as a secret of the Worker named <code>CLOUDFLARE_ANALYTICS_TOKEN</code>: under
          Workers, cpabear, Settings, Variables and Secrets, or with{" "}
          <code>npx wrangler secret put CLOUDFLARE_ANALYTICS_TOKEN</code>.
        </li>
      </ol>
      <p>Then reload this page. Previews have secrets of their own, so the key has to be set there too.</p>
    </div>
  );
}
