import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ChoiceRequest, SiteDataRequest } from "@cpabear/core/site-data/protocol";

// What the privacy policy promises about collecting: nothing before the
// reader may be collected from, and nothing after they decline.

type Sent = { url: string; body: SiteDataRequest & ChoiceRequest };

const both = { improve: true, research: true };
let sent: Sent[];
let now: number;
let doc: EventTarget & { hidden: boolean };
let collect: typeof import("./collect");

/** The reader leaves the tab, which sends what is waiting, and comes back. */
function leaveAndReturn(): void {
  for (const hidden of [true, false]) {
    doc.hidden = hidden;
    doc.dispatchEvent(new Event("visibilitychange"));
  }
}
const events = () => sent.flatMap(({ body }) => body.events ?? []);
const seconds = () =>
  events().flatMap((event) => (event.kind === "page" ? [event.data.seconds] : []));

beforeEach(async () => {
  sent = [];
  now = 0;
  const root = {
    style: { getPropertyValue: () => "1.1", setProperty() {}, removeProperty() {} },
    getAttribute: () => "dark",
  };
  doc = Object.assign(new EventTarget(), { hidden: false, documentElement: root });
  const win = Object.assign(new EventTarget(), {
    innerWidth: 1437,
    location: { pathname: "/textbooks/far/assets/inventory/" },
    localStorage: { getItem: () => null },
    matchMedia: () => ({ matches: false }),
    setInterval: () => 1,
    clearInterval: () => {},
  });
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", doc);
  vi.stubGlobal("performance", { now: () => now });
  vi.stubGlobal("fetch", async (url: string, init: { body: string }) => {
    sent.push({ url, body: JSON.parse(init.body) });
  });
  vi.resetModules();
  collect = await import("./collect");
  collect.enterPage("/textbooks/far/assets/inventory/");
});

describe("collecting data about how people use the site", () => {
  it("sends nothing until it is allowed, and nothing from before then", () => {
    now = 60_000;
    collect.noteAnswer("MCQ-FAR-00001", 0, "study");
    leaveAndReturn();
    expect(sent).toEqual([]);

    collect.setAllowed({ basis: "choice", purposes: both });
    now = 65_000;
    // A second try at a question answered before is not a first try.
    collect.noteAnswer("MCQ-FAR-00001", 1, "study");
    leaveAndReturn();
    expect(seconds()).toEqual([5]);
    expect(events().filter((event) => event.kind === "answer")).toEqual([
      {
        kind: "answer",
        subject: "MCQ-FAR-00001",
        data: { choice: 1, attempt: 2, place: "textbook", view: "study" },
      },
    ]);
  });

  it("sends nothing when neither use is allowed", () => {
    collect.setAllowed({ basis: "choice", purposes: { improve: false, research: false } });
    now = 5000;
    collect.noteAnswer("MCQ-FAR-00001", 0, "study");
    leaveAndReturn();
    expect(sent).toEqual([]);
  });

  it("drops what is waiting once the reader declines", async () => {
    collect.setAllowed({ basis: "notice", purposes: both });
    now = 5000;
    collect.noteAnswer("MCQ-FAR-00001", 0, "study");
    const purposes = { improve: false, research: false };
    collect.setAllowed({ basis: "choice", purposes });
    collect.sendChoice({ id: "x", revision: 2, purposes });
    leaveAndReturn();
    await vi.waitFor(() => expect(sent).toHaveLength(1));
    expect(sent[0].url).toBe("/api/site-data/choice");
  });

  it("keeps every answer to a question and one set of settings", () => {
    collect.setAllowed({ basis: "notice", purposes: both });
    now = 3000;
    collect.noteAnswer("MCQ-FAR-00001", 2, "exam", 41_600);
    collect.noteAnswer("MCQ-FAR-00001", 0, "study");
    leaveAndReturn();
    now = 6000;
    leaveAndReturn();
    expect(events()).toEqual([
      {
        kind: "answer",
        subject: "MCQ-FAR-00001",
        data: { choice: 2, attempt: 1, place: "textbook", view: "exam", seconds: 42 },
      },
      {
        kind: "answer",
        subject: "MCQ-FAR-00001",
        data: { choice: 0, attempt: 2, place: "textbook", view: "study" },
      },
      { kind: "page", subject: "/textbooks/far/assets/inventory", data: { seconds: 3 } },
      {
        kind: "settings",
        subject: null,
        data: {
          askOpened: false,
          askSide: "right",
          askWidth: null,
          textSize: 110,
          colorMode: "dark",
          windowWidth: 1400,
        },
      },
      { kind: "page", subject: "/textbooks/far/assets/inventory", data: { seconds: 3, again: true } },
    ]);
  });

  it("says how Ask AI is used and about what, and nothing on the account pages", () => {
    collect.setAllowed({ basis: "notice", purposes: both });
    collect.noteAsk("TBS-FAR-00001", { how: "saved", preset: "tbs-steps" });
    collect.noteAsk(null, { how: "typed" });
    window.location.pathname = "/account";
    collect.noteAsk(null, { how: "typed" });
    leaveAndReturn();
    expect(events().filter((event) => event.kind === "ask")).toEqual([
      { kind: "ask", subject: "TBS-FAR-00001", data: { how: "saved", preset: "tbs-steps" } },
      { kind: "ask", subject: "/textbooks/far/assets/inventory", data: { how: "typed" } },
    ]);
  });

  it("stops the time two minutes after the reader last did something", () => {
    collect.setAllowed({ basis: "notice", purposes: both });
    now = 30_000;
    window.dispatchEvent(new Event("scroll"));
    now = 3_600_000;
    window.dispatchEvent(new Event("scroll"));
    now = 3_605_000;
    collect.enterPage("/account");
    now = 3_700_000;
    leaveAndReturn();
    expect(seconds()).toEqual([155]);
  });
});
