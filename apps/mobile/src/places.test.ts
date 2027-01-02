import { describe, expect, it } from "vitest";
import type { AppCatalog, AppChapter } from "@cpabear/core/app-content";
import { readSession } from "@cpabear/core/practice/session";
import { flashcardsUrl, placeOf, practiceUrl } from "./places";

const chapter = (uid: string, url: string): AppChapter => ({
  uid,
  title: uid,
  url,
  set: 10,
  textbook: 20,
  tbs: 0,
  cards: 5,
});
const files = { cards: "", questions: "" };
const catalog: AppCatalog = {
  version: "December 25, 2026",
  sections: [
    {
      id: "far",
      parts: [
        {
          label: "Assets",
          chapters: [
            chapter("far-inventory", "/textbooks/far/assets/inventory"),
            chapter("far-investments", "/textbooks/far/assets/investments"),
          ],
        },
      ],
      newest: { mcq: 1493, tbs: 80 },
      files,
    },
    {
      id: "aud",
      parts: [{ label: "Evidence", chapters: [chapter("aud-sampling", "/textbooks/aud/evidence/sampling")] }],
      newest: { mcq: 1700, tbs: 80 },
      files,
    },
  ],
};
const SITE = "https://preview.example.com";
const place = (address: string) => placeOf(catalog, address, SITE);

describe("placeOf", () => {
  it("opens a chapter, at its heading, from this site or the live one", () => {
    const href = "/textbooks/far/assets/inventory#lifo";
    expect(place(`${SITE}/textbooks/far/assets/inventory#lifo`)).toEqual({ href });
    expect(place("https://cpabear.com/textbooks/far/assets/inventory/#lifo")).toEqual({ href });
    expect(place("/textbooks/far/assets/inventory#lifo")).toEqual({ href });
    expect(place(`${SITE}/textbooks/far`)).toEqual({ href: "/textbooks/far" });
  });

  it("opens a session and a deck as they are", () => {
    const session = "/practice/session?from=far&count=10&order=random&seed=7&v=far1493.80";
    expect(place(SITE + session)).toEqual({ href: session });
    const deck = "/flashcards/study?deck=far-inventory&card=far-inventory.lifo-liquidation";
    expect(place(SITE + deck)).toEqual({ href: deck });
  });

  it("goes to a tab, with the section", () => {
    expect(place(`${SITE}/practice`)).toEqual({ href: "/practice" });
    expect(place(`${SITE}/practice/aud`)).toEqual({ href: "/practice", section: "aud" });
    expect(place(`${SITE}/flashcards/far`)).toEqual({ href: "/flashcards", section: "far" });
  });

  it("opens a chapter's practice set as a session of all of its questions, in order", () => {
    const { href } = place(`${SITE}/practice/far/assets/inventory`)!;
    const session = readSession(catalog.sections, href.split("?")[1])!;
    expect(session.name).toBe("far-inventory");
    expect(session.options).toMatchObject({ kind: "mcq", count: null, random: false, textbook: true });
  });

  it("leaves everything else to the browser", () => {
    for (const address of [
      "https://www.sec.gov/textbooks/far/assets/inventory",
      "https://cpabear.com.example.org/textbooks/far/assets/inventory",
      `${SITE}/terms`,
      `${SITE}/account`,
      `${SITE}/blueprint/2027`,
      `${SITE}/practice/session?question=MCQ-FAR-00012`,
      `${SITE}/textbooks/far/assets/no-such-chapter`,
      "mailto:info@cpabear.com",
      "javascript:alert(1)",
      "https://",
    ]) {
      expect(place(address), address).toBeNull();
    }
  });
});

describe("a new session or deck", () => {
  const all = new Set(["far-inventory", "far-investments", "aud-sampling"]);

  it("names whole sections, and holds what the reader chose", () => {
    const url = practiceUrl(catalog, all, { length: "25", shuffleQuestions: true, textbook: false });
    expect(url).toMatch(
      /^\/practice\/session\?from=far,aud&type=mcq&textbook=off&count=25&order=random&seed=\d+&v=far1493\.80,aud1700\.80$/,
    );
  });

  it("puts the cards in order when they are not shuffled", () => {
    expect(flashcardsUrl(catalog, new Set(["far-inventory"]), false)).toBe(
      "/flashcards/study?deck=far-inventory",
    );
    expect(flashcardsUrl(catalog, all, true)).toMatch(/\?deck=far,aud&shuffle=\d+$/);
  });
});
