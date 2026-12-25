import { beforeEach, describe, expect, it, vi } from "vitest";
import { APP_CATALOG_FILE, type AppCatalog } from "@cpabear/core/app-content";

// What the app does when its downloads go wrong. The phone's files and the
// site are maps here; a download behaves as files.ts says it does.

const phone = new Map<string, string>();
const site = new Map<string, string>();
const asked: string[] = [];

vi.mock("react-native", () => ({ AppState: { addEventListener: () => {} } }));
vi.mock("./files", () => ({
  readDownload: async (name: string) => phone.get(name) ?? null,
  download: async (url: string, name: string, read: (text: string) => unknown) => {
    asked.push(name);
    const text = site.get(url.split("/v1/")[1]);
    if (text === undefined) throw new Error("No connection");
    const data = read(text);
    phone.set(name, text);
    return data;
  },
  listDownloads: (start: string) => [...phone.keys()].filter((name) => name.startsWith(start)),
  deleteDownload: (name: string) => void phone.delete(name),
}));

const catalog = (cards: string): string =>
  JSON.stringify({
    version: cards,
    sections: [
      { id: "far", parts: [], newest: { mcq: 1, tbs: 1 }, files: { cards, questions: "" } },
    ],
  } satisfies AppCatalog);
const V1 = "files/far-cards.1.json";
const V2 = "files/far-cards.2.json";
const cards = (id: string) => ({ "far-inventory": [{ id }] });

/** The app, started anew. */
async function start() {
  vi.resetModules();
  const store = await import("./store");
  await store.refreshCatalog();
  return store;
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => {});
  phone.clear();
  site.clear();
  asked.length = 0;
  site.set(APP_CATALOG_FILE, catalog(V1));
  site.set(V1, JSON.stringify(cards("one")));
});

describe("the downloads", () => {
  it("downloads a section once, then reads it without a connection", async () => {
    expect(await (await start()).loadSection("cards", "far")).toEqual(cards("one"));
    site.clear();
    asked.length = 0;
    expect(await (await start()).loadSection("cards", "far")).toEqual(cards("one"));
    expect(asked).toEqual([APP_CATALOG_FILE]);
  });

  it("takes the new version, and drops the old one", async () => {
    await (await start()).loadSection("cards", "far");
    site.set(APP_CATALOG_FILE, catalog(V2));
    site.set(V2, JSON.stringify(cards("two")));
    expect(await (await start()).loadSection("cards", "far")).toEqual(cards("two"));
    expect([...phone.keys()].sort()).toEqual([APP_CATALOG_FILE, V2].sort());
  });

  it("shows the old version while the new one cannot be downloaded", async () => {
    await (await start()).loadSection("cards", "far");
    site.set(APP_CATALOG_FILE, catalog(V2));
    expect(await (await start()).loadSection("cards", "far")).toEqual(cards("one"));
  });

  it("downloads a file again when the phone's copy cannot be read", async () => {
    phone.set(V1, '{"far-inventory":[{"id":"on');
    expect(await (await start()).loadSection("cards", "far")).toEqual(cards("one"));
  });

  it("keeps its catalog when the site answers with something else", async () => {
    await start();
    site.set(APP_CATALOG_FILE, "<html>Sign in to this network</html>");
    expect(await (await start()).loadSection("cards", "far")).toEqual(cards("one"));
    expect(phone.get(APP_CATALOG_FILE)).toBe(catalog(V1));
  });

  it("follows the site to a version newer than its catalog", async () => {
    const store = await start();
    site.delete(V1);
    site.set(APP_CATALOG_FILE, catalog(V2));
    site.set(V2, JSON.stringify(cards("two")));
    expect(await store.loadSection("cards", "far")).toEqual(cards("two"));
  });

  it("tries again after a failure", async () => {
    const store = await start();
    site.delete(V1);
    await expect(store.loadSection("cards", "far")).rejects.toThrow("No connection");
    site.set(V1, JSON.stringify(cards("one")));
    expect(await store.loadSection("cards", "far")).toEqual(cards("one"));
  });
});
