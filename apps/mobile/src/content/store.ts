import { useEffect, useState, useSyncExternalStore } from "react";
import { AppState } from "react-native";
import {
  APP_CATALOG_FILE,
  APP_CONTENT_DIR,
  type AppCards,
  type AppCatalog,
  type AppQuestions,
} from "@cpabear/core/app-content";
import { deleteDownload, download, listDownloads, readDownload } from "./files";

// The book's cards and questions, downloaded from the site and kept on the
// phone (packages/core/src/app-content.ts says how they are laid out there).
//
// The app opens on the catalog it has and asks the site for a newer one, so a
// correction shows the next time the reader opens a section. A section's cards
// or questions download when they are first opened, and work without a
// connection from then on. When the site cannot be reached, the app goes on
// with what it has, an older version included.

/** The site the app reads, which development can point at another build. */
export const SITE = (process.env.EXPO_PUBLIC_SITE_URL || "https://cpabear.com").replace(/\/$/, "");
const CONTENT = `${SITE}/${APP_CONTENT_DIR}`;
/** How long before the app asks for a new catalog again. */
const FRESH = 60 * 60 * 1000;

/** What a download on the phone holds, or null when there is none, or none
 *  that can be read, which goes so that it is downloaded again. */
async function readSaved<T>(name: string, read: (text: string) => T): Promise<T | null> {
  const text = await readDownload(name).catch(() => null);
  if (text === null) return null;
  try {
    return read(text);
  } catch {
    deleteDownload(name);
    return null;
  }
}

/* The catalog */

type CatalogState = { catalog: AppCatalog | null; failed: boolean };
let state: CatalogState = { catalog: null, failed: false };
let checked = 0;
let checking: Promise<void> | null = null;
const listeners = new Set<() => void>();

function set(next: CatalogState): void {
  state = next;
  listeners.forEach((listener) => listener());
}

function parseCatalog(text: string): AppCatalog {
  const catalog = JSON.parse(text) as AppCatalog | null;
  if (!Array.isArray(catalog?.sections)) throw new Error("This is not a catalog");
  return catalog;
}

/** Asks the site for its catalog, at most one time at once. */
export function refreshCatalog(): Promise<void> {
  checking ??= (async () => {
    if (!state.catalog) {
      const saved = await readSaved(APP_CATALOG_FILE, parseCatalog);
      if (saved) set({ catalog: saved, failed: false });
    }
    try {
      const catalog = await download(`${CONTENT}/${APP_CATALOG_FILE}`, APP_CATALOG_FILE, parseCatalog);
      checked = Date.now();
      if (JSON.stringify(state.catalog) !== JSON.stringify(catalog)) set({ catalog, failed: false });
    } catch (error) {
      console.warn("Could not download the catalog", error);
      if (!state.catalog) set({ catalog: null, failed: true });
    }
  })().finally(() => {
    checking = null;
  });
  return checking;
}

/** Called once, when the app starts. */
export function startContent(): void {
  void refreshCatalog();
  AppState.addEventListener("change", (now) => {
    if (now === "active" && Date.now() - checked > FRESH) void refreshCatalog();
  });
}

export const useCatalog = (): CatalogState =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
  );

/* The sections */

type Kinds = { cards: AppCards; questions: AppQuestions };
type Kind = keyof Kinds;

/** What has been read, by the file's name, so moving around does not read it
 *  again. */
const loaded = new Map<string, Promise<unknown>>();

const parse = (text: string): unknown => JSON.parse(text);

async function readSection(kind: Kind, section: string): Promise<unknown> {
  const nameOf = () => state.catalog?.sections.find(({ id }) => id === section)?.files[kind];
  const name = nameOf();
  if (!name) throw new Error(`The catalog has no ${kind} for ${section}`);
  const saved = await readSaved(name, parse);
  if (saved) return saved;

  // "files/far-cards.3f2a9c1b04.json" and its older versions.
  const versions = name.slice(0, name.indexOf(".") + 1);
  const fetchNewest = async (file: string): Promise<unknown> => {
    const older = listDownloads(versions);
    const data = await download(`${CONTENT}/${file}`, file, parse);
    older.forEach(deleteDownload);
    return data;
  };
  try {
    return await fetchNewest(name);
  } catch (error) {
    console.warn(`Could not download ${name}`, error);
    // The site may have a newer version than the catalog here names.
    await refreshCatalog();
    const newer = nameOf();
    if (newer && newer !== name) return fetchNewest(newer);
    for (const older of listDownloads(versions)) {
      const data = await readSaved(older, parse);
      if (data) return data;
    }
    throw error;
  }
}

/** The cards or the questions of one section. */
export function loadSection<K extends Kind>(kind: K, section: string): Promise<Kinds[K]> {
  const key = state.catalog?.sections.find(({ id }) => id === section)?.files[kind] ?? section;
  let data = loaded.get(key);
  if (!data) {
    data = readSection(kind, section);
    loaded.set(key, data);
    // One that failed is tried again the next time.
    data.catch(() => loaded.delete(key));
  }
  return data as Promise<Kinds[K]>;
}

export type Loaded<T> = { data: T | null; failed: boolean; retry: () => void };

/** The cards or the questions of some sections, by section. */
export function useSections<K extends Kind>(
  kind: K,
  sections: string[],
): Loaded<ReadonlyMap<string, Kinds[K]>> {
  const [data, setData] = useState<ReadonlyMap<string, Kinds[K]> | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const ready = useCatalog().catalog !== null;
  const list = sections.join();
  useEffect(() => {
    if (!ready || !list) return;
    let here = true;
    const names = list.split(",");
    Promise.all(names.map((section) => loadSection(kind, section))).then(
      (files) => {
        if (here) setData(new Map(names.map((section, i) => [section, files[i]])));
      },
      () => {
        if (here) setFailed(true);
      },
    );
    return () => {
      here = false;
    };
  }, [kind, list, ready, attempt]);
  return {
    data,
    failed,
    retry: () => {
      setFailed(false);
      setAttempt((n) => n + 1);
    },
  };
}
