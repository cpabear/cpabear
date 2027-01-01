// What the admin page about the site's visitors (/admin/traffic, in
// apps/web/src/components/Dashboard) and the Worker (apps/web/worker/traffic.ts)
// send each other. Both sides import this file, so keep it free of browser and
// Worker APIs.

import type { UsageDays } from "./protocol";
import type { ChapterName } from "./study";

export type TrafficCounts = {
  /** Pages opened. */
  views: number;
  /** Times someone came to the site, from another one or straight to a page. */
  visits: number;
};

/** The counts for one page, site, country, kind of device, or browser. */
export type TrafficRow = TrafficCounts & {
  /** As Cloudflare names it: a path, a host (empty when the browser did not
   *  say), a country's two letters, and so on. */
  name: string;
};

export type AdminTraffic = {
  days: UsageDays;
  /** `accounts` is the accounts made in the period, without the test ones. */
  totals: TrafficCounts & { accounts: number };
  /** Every day of the period (UTC), oldest first. */
  daily: (TrafficCounts & { day: string })[];
  /** The pages opened most, with the chapter that a page is, or practices. */
  pages: (TrafficRow & { chapter: ChapterName | null })[];
  /** The rest have the most visits first. */
  sources: TrafficRow[];
  countries: TrafficRow[];
  devices: TrafficRow[];
  browsers: TrafficRow[];
};
