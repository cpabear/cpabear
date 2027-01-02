// Chapters picked from the book, as the flashcards and practice pages hold
// them in an address: a list of chapters' uids, separated by commas, in which
// an exam section's ID stands for all of its chapters
// ("far,aud-going-concern"). The Worker reads practice sessions' addresses
// with it too, so keep this file free of React and browser APIs.

export type Chapter = { uid: string; title: string };
export type Part<C extends Chapter> = { label: string; chapters: C[] };
export type Section<C extends Chapter> = { id: string; parts: Part<C>[] };
/** Every chapter there is to pick, in the book's order. */
export type Catalog<C extends Chapter> = Section<C>[];

/** The chapters picked from one exam section. */
export type Pick<C extends Chapter> = { exam: string; chapters: C[]; whole: boolean };

export const chaptersOf = <C extends Chapter>(section: Section<C>): C[] =>
  section.parts.flatMap((part) => part.chapters);

/** The chapters a list names, in the book's order. */
export function readPicks<C extends Chapter>(catalog: Catalog<C>, list: string | null): Pick<C>[] {
  const names = new Set((list ?? "").split(","));
  return catalog.flatMap((section): Pick<C>[] => {
    const all = chaptersOf(section);
    const picked = names.has(section.id) ? all : all.filter((chapter) => names.has(chapter.uid));
    if (picked.length === 0) return [];
    return [{ exam: section.id, chapters: picked, whole: picked.length === all.length }];
  });
}

/** The list for a set of chapters' uids. */
export function writePicks<C extends Chapter>(
  catalog: Catalog<C>,
  uids: ReadonlySet<string>,
): string {
  return catalog
    .flatMap((section) => {
      const all = chaptersOf(section).map((chapter) => chapter.uid);
      const picked = all.filter((uid) => uids.has(uid));
      return picked.length > 0 && picked.length === all.length ? [section.id] : picked;
    })
    .join(",");
}

/** The uids in the list with these chapters ticked, or, when they all are
 *  already, cleared. */
export function togglePicks(picked: ReadonlySet<string>, chapters: Chapter[]): Set<string> {
  const next = new Set(picked);
  const clear = chapters.every((chapter) => next.has(chapter.uid));
  for (const { uid } of chapters) {
    if (clear) next.delete(uid);
    else next.add(uid);
  }
  return next;
}

/** "Inventory", "All of FAR", "All of FAR and AUD", the name of a part picked
 *  whole, or "3 chapters". */
export function picksName<C extends Chapter>(catalog: Catalog<C>, picks: Pick<C>[]): string {
  const chapters = picks.flatMap((pick) => pick.chapters);
  if (chapters.length === 1) return chapters[0].title;
  if (picks.length > 0 && picks.every((pick) => pick.whole)) {
    if (picks.length === catalog.length && picks.length > 1) return "The whole book";
    const codes = picks.map((pick) => pick.exam.toUpperCase());
    const last = codes.pop()!;
    const first = codes.join(", ");
    return `All of ${first}${first ? (codes.length > 1 ? ", and " : " and ") : ""}${last}`;
  }
  if (picks.length === 1) {
    const uids = new Set(chapters.map((chapter) => chapter.uid));
    const part = catalog
      .find((section) => section.id === picks[0].exam)
      ?.parts.find((p) => p.chapters.length === uids.size && p.chapters.every((c) => uids.has(c.uid)));
    if (part) return part.label;
  }
  return plural(chapters.length, "chapter");
}

/** The same, for a title: "Income Statement and Inventory", or "Income
 *  Statement and 4 more chapters". */
export function picksTitle<C extends Chapter>(catalog: Catalog<C>, picks: Pick<C>[]): string {
  const chapters = picks.flatMap((pick) => pick.chapters);
  const name = picksName(catalog, picks);
  if (name !== plural(chapters.length, "chapter")) return name;
  const [first, second] = chapters;
  return chapters.length === 2
    ? `${first.title} and ${second.title}`
    : `${first.title} and ${plural(chapters.length - 1, "more chapter")}`;
}

/** What is picked, a line for each: "All of FAR", a part picked whole ("Assets
 *  (all 8 chapters)"), or a chapter's title. With more than one exam section,
 *  each line that is not a whole one starts with its section's code. */
export function picksList<C extends Chapter>(catalog: Catalog<C>, picks: Pick<C>[]): string[] {
  return picks.flatMap(({ exam, chapters, whole }) => {
    const code = exam.toUpperCase();
    if (whole) return [`All of ${code}`];
    const uids = new Set(chapters.map((chapter) => chapter.uid));
    const parts = catalog.find((section) => section.id === exam)?.parts ?? [];
    return parts
      .flatMap((part) => {
        const own = part.chapters.filter(({ uid }) => uids.has(uid));
        return own.length > 1 && own.length === part.chapters.length
          ? [`${part.label} (all ${own.length} chapters)`]
          : own.map(({ title }) => title);
      })
      .map((line) => (picks.length > 1 ? `${code}: ${line}` : line));
  });
}

/** What a button that starts the chapters picked says, where it has no room for
 *  more: "Select Chapters" while there are none, and then "Study 3 Chapters". */
export const picksAction = (verb: string, chapters: number): string =>
  chapters === 0 ? "Select Chapters" : `${verb} ${plural(chapters, "Chapter")}`;

export const number = (n: number): string => n.toLocaleString("en-US");
/** "1 chapter", "12 chapters". */
export const plural = (n: number, one: string): string => `${number(n)} ${one}${n === 1 ? "" : "s"}`;
