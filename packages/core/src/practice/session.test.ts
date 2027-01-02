import { describe, expect, it } from "vitest";

import {
  chapterWith,
  checkCount,
  questionSession,
  questionUrl,
  readPlace,
  readQuestion,
  readSession,
  sessionItems,
  sessionUrl,
  versionOf,
  type PracticeCatalog,
  type SectionIndex,
  type SessionOptions,
} from "./session";

const id = (kind: "MCQ" | "TBS", n: number) => `${kind}-FAR-${String(n).padStart(5, "0")}`;

/** A section with two chapters: questions 1 to `mcq`, by turns, and
 *  simulations 1 to `tbs` in the first. */
function book(mcq: number, tbs: number): {
  catalog: PracticeCatalog;
  indexes: Map<string, SectionIndex>;
} {
  const index: SectionIndex = { "far-cash": { mcq: [], tbs: [] }, "far-inventory": { mcq: [], tbs: [] } };
  for (let n = 1; n <= mcq; n++) {
    index[n % 2 ? "far-cash" : "far-inventory"].mcq.push([id("MCQ", n), "", n % 4 === 1 ? 1 : 0]);
  }
  for (let n = 1; n <= tbs; n++) index["far-cash"].tbs.push([id("TBS", n), ""]);
  const chapters = ["far-cash", "far-inventory"].map((uid) => ({
    uid,
    title: uid,
    url: `/${uid}`,
    set: index[uid].mcq.filter(([, , textbook]) => !textbook).length,
    textbook: index[uid].mcq.filter(([, , textbook]) => textbook).length,
    tbs: index[uid].tbs.length,
  }));
  return {
    catalog: [{ id: "far", parts: [{ label: "Assets", chapters }], newest: { mcq, tbs } }],
    indexes: new Map([["far", index]]),
  };
}

const OPTIONS: Omit<SessionOptions, "version"> = {
  kind: "both",
  textbook: true,
  count: null,
  random: true,
  seed: 1234,
};

/** The questions an address opens in a book. */
function open(url: string, { catalog, indexes }: ReturnType<typeof book>): string[] {
  const session = readSession(catalog, url.slice(url.indexOf("?")));
  return sessionItems(session!, indexes).map((item) => item.id);
}

const urlIn = (catalog: PracticeCatalog, options: Partial<SessionOptions> = {}) =>
  sessionUrl("far", { ...OPTIONS, version: versionOf(catalog, ["far"]), ...options });

describe("a random session", () => {
  const before = book(60, 5);
  // Three questions and a simulation more.
  const after = book(63, 6);

  it("opens the same questions in the same order each time", () => {
    const url = urlIn(before.catalog);
    expect(url).toBe("/practice/session?from=far&order=random&seed=1234&v=far60.5");
    const order = open(url, before);
    expect(order).toHaveLength(65);
    expect(open(url, before)).toEqual(order);
    expect(open(urlIn(before.catalog, { seed: 1235 }), before)).not.toEqual(order);
  });

  it("does so after the book gains questions", () => {
    for (const options of [{}, { count: 17 }, { count: 17, random: false }]) {
      const url = urlIn(before.catalog, options);
      expect(open(url, after)).toEqual(open(url, before));
    }
  });

  it("has the new questions when it is made after them", () => {
    const order = open(urlIn(after.catalog), after);
    expect(order).toHaveLength(69);
    // The others keep their order.
    const old = new Set(open(urlIn(before.catalog), before));
    expect(order.filter((question) => old.has(question))).toEqual(open(urlIn(before.catalog), before));
  });

  it("keeps the order of the rest when a question goes away", () => {
    const url = urlIn(before.catalog);
    const order = open(url, before);
    const { catalog, indexes } = book(60, 5);
    const cash = indexes.get("far")!["far-cash"];
    const [[gone]] = cash.mcq.splice(3, 1);
    expect(open(url, { catalog, indexes })).toEqual(order.filter((question) => question !== gone));
  });

  it("means the questions there are now when its address does not say", () => {
    expect(readSession(after.catalog, "?from=far&order=random&seed=7")!.url).toBe(
      "/practice/session?from=far&order=random&seed=7&v=far63.6",
    );
  });
});

describe("a session's address", () => {
  const { catalog } = book(60, 5);

  it("reads back as it was written", () => {
    for (const options of [
      { count: 37 },
      { kind: "tbs", count: 3 },
      { kind: "mcq", textbook: false, random: false },
    ] as Partial<SessionOptions>[]) {
      const url = urlIn(catalog, options);
      expect(readSession(catalog, url.slice(url.indexOf("?")))!.url).toBe(url);
    }
  });

  it("leaves out a count that is not a whole number from 1", () => {
    for (const count of ["0", "-5", "2.5", "1e3", "ten", ""]) {
      expect(readSession(catalog, `?from=far&count=${count}`)!.options.count).toBeNull();
    }
  });
});

describe("a session of one question", () => {
  const { catalog, indexes } = book(60, 5);
  const index = indexes.get("far")!;

  it("has that question alone, from the practice set, the textbook, or the simulations", () => {
    for (const [question, uid, kind] of [
      [id("MCQ", 4), "far-inventory", "mcq"],
      [id("MCQ", 5), "far-cash", "mcq"],
      [id("TBS", 3), "far-cash", "tbs"],
    ] as const) {
      const url = questionUrl(question);
      expect(url).toBe(`/practice/session?question=${question}`);
      expect(readQuestion(url.slice(url.indexOf("?")))).toBe(question);
      expect(chapterWith(index, question)).toBe(uid);
      const session = questionSession(catalog, question, uid)!;
      expect(session).toMatchObject({ question, name: uid, title: `FAR: ${uid}`, url });
      expect(session.options.kind).toBe(kind);
      expect(sessionItems(session, indexes).map((item) => item.id)).toEqual([question]);
    }
  });

  it("is nothing without the question or its chapter", () => {
    for (const search of ["", "?from=far", "?question=", "?question=far", "?question=PRB-FAR-00001"]) {
      expect(readQuestion(search)).toBeNull();
    }
    expect(chapterWith(index, id("MCQ", 61))).toBeNull();
    for (const uid of ["far-leases", "far", ""]) {
      expect(questionSession(catalog, id("MCQ", 4), uid)).toBeNull();
    }
  });
});

describe("a number of questions the reader types", () => {
  it("is from 1 to as many as there are", () => {
    expect(checkCount("1", 37)).toEqual({ count: 1, state: "ok" });
    expect(checkCount(" 37 ", 37)).toEqual({ count: 37, state: "ok" });
    expect(checkCount("38", 37).state).toBe("wrong");
    for (const typed of ["0", "-1", "1.5", "abc", "007"]) {
      expect(checkCount(typed, 37)).toEqual({ count: null, state: "wrong" });
    }
    expect(checkCount("", 37)).toEqual({ count: null, state: "empty" });
  });

  it("has no upper end until chapters are ticked", () => {
    expect(checkCount("500", 0).state).toBe("ok");
    expect(checkCount("0", 0).state).toBe("wrong");
  });
});

describe("the question a session is on", () => {
  it("is a question's ID", () => {
    expect(readPlace("MCQ-FAR-01113")).toBe("MCQ-FAR-01113");
    expect(readPlace("TBS-TCP-00007")).toBe("TBS-TCP-00007");
    for (const text of ["mcq-far-01113", "MCQ-FAR-1113", "x\"><script>", "", null, 7]) {
      expect(readPlace(text)).toBeNull();
    }
  });
});
