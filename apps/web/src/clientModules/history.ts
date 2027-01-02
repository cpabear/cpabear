import type { ClientModule } from "@docusaurus/types";
import { currentStatus } from "@site/src/components/AskAI/store";
import { DASHBOARD_API, type HistoryRecordRequest } from "@cpabear/core/account/protocol";

// Reading history: for a signed-in reader, each chapter they stay on for a few
// seconds goes into their history (/account/history). Practice goes there too,
// with its results, from src/components/Practice/record.ts. The Worker
// (worker/history.ts) checks the path against the build's list of pages, so
// only real chapters are kept, merges a page opened again soon after, and
// keeps the newest entries within its limits (HISTORY in
// packages/core/src/account/protocol.ts). Nothing is sent for a
// reader who is not signed in, who has paused their history (the Worker
// skips it), or while an admin browses as a reader.

/** How long the reader stays on a page before it counts. */
const DWELL_MS = 4000;

const CHAPTER = /^\/textbooks\/(?:far|aud|reg|bar|isc|tcp)(?:\/|$)/;

let timer: number | undefined;

async function record(path: string): Promise<void> {
  const status = await currentStatus();
  if (!status?.user || status.user.impersonating) return;
  const body: HistoryRecordRequest = { path };
  await fetch(DASHBOARD_API.history, {
    method: "POST",
    credentials: "same-origin",
    keepalive: true,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null);
}

const history: ClientModule = {
  onRouteDidUpdate({ location, previousLocation }) {
    // A jump to a heading on the same page is not a new page.
    if (previousLocation && previousLocation.pathname === location.pathname) return;
    window.clearTimeout(timer);
    const path = location.pathname.replace(/\/+$/, "") || "/";
    if (!CHAPTER.test(path)) return;
    timer = window.setTimeout(() => void record(path), DWELL_MS);
  },
};

export default history;
