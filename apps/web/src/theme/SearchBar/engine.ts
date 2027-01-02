import { SEARCH_DIR, type SearchPlace } from "@cpabear/core/search";

// Pagefind, which searches the indexes that the build writes
// (scripts/write-search-index.ts), one for each place. The dev server has
// none.

export interface SearchResult {
  /** The page's own address, with the question or the card in it. */
  url: string;
  title: string;
  /** What a result says beside its title, such as the heading that a question
   *  tests, or a card's chapter. */
  note: string | null;
  /** The words around what was found, with <mark> around the matches. */
  excerpt: string;
  /** Where a question is when the reader leaves the textbook's questions out
   *  of the practice sets. */
  home: string | null;
  /** The exam section, by its ID. */
  section: string | null;
}

export interface SearchResults {
  total: number;
  /** The results up to this many, the best first. */
  top: (count: number) => Promise<SearchResult[]>;
}

interface PagefindData {
  url: string;
  excerpt: string;
  meta: Record<string, string | undefined>;
  filters: Record<string, string[] | undefined>;
}

interface Pagefind {
  options: (options: {
    baseUrl: string;
    ranking: { metaWeights: Record<string, number> };
  }) => Promise<void>;
  init?: () => Promise<void>;
  search: (
    query: string,
    options?: { filters?: Record<string, unknown> },
  ) => Promise<{ results: { data: () => Promise<PagefindData> }[] }>;
}

/** How much a word counts in each part of a result, against one in its text.
 *  `unseen` is an explanation, or a card's back, which no result shows. */
const WEIGHTS = { title: 5, note: 3, unseen: 0.5, home: 0 };

const loaded: Partial<Record<SearchPlace, Promise<Pagefind | null>>> = {};

/** The index of a place, or null where there is none to load. Reading it as
 *  the window opens, and not with the first letter, makes that quick. */
export function loadIndex(place: SearchPlace): Promise<Pagefind | null> {
  return (loaded[place] ??= (async () => {
    try {
      const pagefind = (await import(
        /* webpackIgnore: true */ `/${SEARCH_DIR}/${place}/pagefind.js` as string
      )) as Pagefind;
      await pagefind.options({ baseUrl: "/", ranking: { metaWeights: WEIGHTS } });
      await pagefind.init?.();
      return pagefind;
    } catch {
      // The next search tries again: the reader may have been offline.
      delete loaded[place];
      return null;
    }
  })());
}

/** /textbooks/far/assets/inventory, rather than the file Pagefind read. */
const pageUrl = (file: string): string =>
  file.replace(/(?:\/index)?\.html(?=$|[?#])/, "") || "/";

const read = ({ url, excerpt, meta, filters }: PagefindData): SearchResult => ({
  url: pageUrl(url),
  title: meta.title ?? "",
  note: meta.note ?? null,
  excerpt,
  home: meta.home ?? null,
  section: filters.section?.[0] ?? null,
});

/** Searches a place, in the exam sections given, or in all of it for none.
 *  Null is for a place with no index. */
export async function search(
  place: SearchPlace,
  sections: readonly string[],
  query: string,
): Promise<SearchResults | null> {
  const pagefind = await loadIndex(place);
  if (!pagefind) return null;
  const { results } = await pagefind.search(
    query,
    sections.length > 0 ? { filters: { section: { any: [...sections] } } } : undefined,
  );
  return {
    total: results.length,
    top: (count) =>
      Promise.all(results.slice(0, count).map(async (result) => read(await result.data()))),
  };
}
