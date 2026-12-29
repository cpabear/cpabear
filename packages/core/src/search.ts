// The search window's three places to look. The build writes an index for each
// (apps/web/scripts/write-search-index.ts), and the site's search window
// (apps/web/src/theme/SearchBar) reads the one the reader picks.

export const SEARCH_PLACES = ["textbook", "practice", "flashcards"] as const;
export type SearchPlace = (typeof SEARCH_PLACES)[number];

/** Where the indexes are, on the site: one folder for each place. */
export const SEARCH_DIR = "search";

/** The place that a page belongs to, which a search from it starts in. */
export function placeOfPage(pathname: string): SearchPlace {
  const [, part] = pathname.split("/");
  return part === "practice" || part === "flashcards" ? part : "textbook";
}
