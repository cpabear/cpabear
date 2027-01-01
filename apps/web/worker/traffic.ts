import { TEST_EMAIL_DOMAIN, USAGE_DAYS } from "@cpabear/core/account/protocol";
import type { AdminTraffic, TrafficRow } from "@cpabear/core/account/traffic";
import { adminOrRefusal, totalOf } from "./admin";
import { loadPage, pageAtPath } from "./context";
import type { Env } from "./env";
import { apiError, json } from "./http";
import { utcDay } from "./usage";

// GET /api/admin/traffic: how many people come to the site, and where from, for
// /admin/traffic. Query: days (USAGE_DAYS).
//
// The numbers are Cloudflare Web Analytics', which Cloudflare keeps for six
// months, read through its GraphQL Analytics API. That takes a token that may
// read analytics and nothing else (CLOUDFLARE_ANALYTICS_TOKEN). Without one, the
// page says how to make it. Nothing here is about one reader, and nothing is
// kept. Robots that Cloudflare knows and the admin pages are left out.

const API = "https://api.cloudflare.com";
const DAY = 24 * 60 * 60 * 1000;

type Group = {
  count: number;
  sum: { visits: number };
  dimensions: { name: string };
};
type Lists = "daily" | "pages" | "sources" | "countries" | "devices" | "browsers";
type Answer = {
  data?: {
    viewer: { accounts: ({ totals: Omit<Group, "dimensions">[] } & Record<Lists, Group[]>)[] };
  } | null;
  errors?: { message: string }[] | null;
};

/** One list of the query: the counts for each value of a dimension. */
const list = (name: Lists, dimension: string, order: string, limit: number): string =>
  `${name}: rumPageloadEventsAdaptiveGroups(limit: ${limit}, filter: $filter, orderBy: [${order}]) {
    count sum { visits } dimensions { name: ${dimension} }
  }`;

const QUERY = `query Traffic($account: string!, $filter: AccountRumPageloadEventsAdaptiveGroupsFilter_InputObject!) {
  viewer {
    accounts(filter: { accountTag: $account }) {
      totals: rumPageloadEventsAdaptiveGroups(limit: 1, filter: $filter) { count sum { visits } }
      ${list("daily", "date", "date_ASC", Math.max(...USAGE_DAYS) + 1)}
      ${list("pages", "requestPath", "count_DESC", 20)}
      ${list("sources", "refererHost", "sum_visits_DESC", 12)}
      ${list("countries", "countryName", "sum_visits_DESC", 12)}
      ${list("devices", "deviceType", "sum_visits_DESC", 5)}
      ${list("browsers", "userAgentBrowser", "sum_visits_DESC", 8)}
    }
  }
}`;

const rowOf = ({ count, sum, dimensions }: Group): TrafficRow => ({
  name: dimensions.name,
  views: count,
  visits: sum.visits,
});

export async function handleAdminTraffic(request: Request, env: Env): Promise<Response> {
  const admin = await adminOrRefusal(request, env);
  if (admin instanceof Response) return admin;
  const { ANALYTICS_ACCOUNT, ANALYTICS_SITE, CLOUDFLARE_ANALYTICS_TOKEN } = env;
  if (!ANALYTICS_ACCOUNT || !ANALYTICS_SITE || !CLOUDFLARE_ANALYTICS_TOKEN) {
    return apiError(503, "unavailable", "Site traffic is not connected yet.");
  }

  const asked = new URL(request.url).searchParams.get("days");
  const days = USAGE_DAYS.find((n) => String(n) === asked) ?? 30;
  // Midnight UTC, `days` days back, today included.
  const since = Date.parse(utcDay()) - (days - 1) * DAY;
  const variables = {
    account: ANALYTICS_ACCOUNT,
    filter: {
      siteTag: ANALYTICS_SITE,
      bot: 0,
      requestPath_notlike: "/admin%",
      datetime_geq: new Date(since).toISOString(),
      datetime_leq: new Date().toISOString(),
    },
  };
  const [response, made] = await Promise.all([
    fetch(`${env.CLOUDFLARE_API_BASE_URL ?? API}/client/v4/graphql`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${CLOUDFLARE_ANALYTICS_TOKEN}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables }),
    }),
    env.DB.prepare(
      `select count(*) as "total" from "user"
       where "createdAt" >= ?1 and lower("email") not like ?2`,
    )
      .bind(variables.filter.datetime_geq, `%@${TEST_EMAIL_DOMAIN}`)
      .run(),
  ]);
  const answer = (await response.json().catch(() => null)) as Answer | null;
  const found = answer?.data?.viewer.accounts[0];
  if (!found) {
    console.error("Site traffic: Cloudflare refused", response.status, answer?.errors);
    return apiError(
      502,
      "server",
      "Cloudflare did not give the numbers. If this goes on, check that CLOUDFLARE_ANALYTICS_TOKEN is still valid.",
    );
  }

  const byDay = new Map(found.daily.map((group) => [group.dimensions.name, rowOf(group)]));
  const body: AdminTraffic = {
    days,
    totals: {
      views: found.totals[0]?.count ?? 0,
      visits: found.totals[0]?.sum.visits ?? 0,
      accounts: totalOf(made),
    },
    daily: Array.from({ length: days }, (_, i) => {
      const day = utcDay(new Date(since + i * DAY));
      const { views = 0, visits = 0 } = byDay.get(day) ?? {};
      return { day, views, visits };
    }),
    pages: await Promise.all(
      found.pages.map(async (group) => {
        const row = rowOf(group);
        const uid = await pageAtPath(env, row.name);
        const page = uid ? await loadPage(env, uid) : null;
        return {
          ...row,
          chapter: page && { exam: page.exam.toLowerCase(), title: page.title, url: page.url },
        };
      }),
    ),
    sources: found.sources.map(rowOf),
    countries: found.countries.map(rowOf),
    devices: found.devices.map(rowOf),
    browsers: found.browsers.map(rowOf),
  };
  return json(body);
}
