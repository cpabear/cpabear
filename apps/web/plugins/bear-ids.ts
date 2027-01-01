// Bear IDs: every bear illustration in the repository has a fixed ID, such as
// BEAR-00123, so that a person or a coding agent can name one picture, and keep
// naming it when its file moves. content/bears.json lists them, one to a line,
// each with its file, from the repository's root, and the image model that
// made it:
//
//   "BEAR-00123": { "file": "videos/pictures/handover.webp", "model": "gpt-image-2.6" },
//
// The list is here and not in the pictures.json files in videos/, because a
// change in a video's folder makes its chapter's video again.
//
// `npm run write-bear-ids` adds new pictures to it (scripts/write-bear-ids.mjs),
// plugins/bears.ts checks it, and /admin/bears shows it, with where each bear is
// used.
//
// It imports nothing but Node's own modules, so Node.js can run it as it is.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/** The image models that made them: OpenAI's GPT Image, and the Nano Banana in
 *  Antigravity. Nothing says how the flat ones were drawn (the outline bears and
 *  the first logo), so their model is null. */
export const BEAR_MODELS = ["gpt-image-2.6", "nano-banana-3", "gpt-image-2.5"] as const;
export type BearModel = (typeof BEAR_MODELS)[number];

export type BearEntry = { file: string; model: BearModel | null };
export type BearList = {
  bears: Record<string, BearEntry>;
  /** Pictures whose words mention a bear, though none is in them. */
  without: string[];
};

export const BEAR_ID = /^BEAR-\d{5}$/;
export const bearId = (n: number): string => `BEAR-${String(n).padStart(5, "0")}`;

/** Where the list is, from the site's folder. */
export const BEARS_FILE = "content/bears.json";
export const readBears = (siteDir: string): BearList =>
  JSON.parse(readFileSync(path.join(siteDir, BEARS_FILE), "utf8"));

/** What a picture is for: the videos and the chapters, which share theirs, the
 *  site's pages, or neither. */
export type BearKind = "video" | "site" | "outline" | "style";
export const kindOf = (file: string): BearKind =>
  file.startsWith("videos/")
    ? "video"
    : file.includes("/brand/bears/")
      ? "outline"
      : file.includes("/illustration-styles/")
        ? "style"
        : "site";

/** What a pictures.json says of a picture: a few are a description alone. */
type About = string | { shows?: string; bears?: string[] };
export const wordsOf = (about: About | undefined): string =>
  typeof about === "string" ? about : (about?.shows ?? "");

const BEAR = /\b(bears?|pandas?|cubs?)\b/i;
const NOT = /\b(no|not|nobody|without|size|than)\b/i;
/** Whether a picture shows a bear: its list of them says so or, where it has
 *  none, a sentence of its description that does not say "no bears" or "as big
 *  as a bear". */
const showsBear = (about: About | undefined): boolean =>
  typeof about === "object" && about.bears?.length
    ? true
    : wordsOf(about)
        .split(/(?<=[.!?])\s+/)
        .some((sentence) => BEAR.test(sentence) && !NOT.test(sentence));

/** The site's own, by folder, in the order they are numbered in. */
const SITE: [dir: string, names: RegExp][] = [
  ["static/img/brand", /^cpa-bear-logo-(?!.*-dark).*\.webp$/],
  ...["home", "home/sections", "home/marquee", "practice", "flashcards", "auth", "ask-ai", "about", "blueprint"].map(
    (dir): [string, RegExp] => [`static/img/${dir}`, /^bears?-.*\.webp$/],
  ),
];
const OTHERS: [dir: string, names: RegExp][] = [
  ["brand/bears", /^bear-.*\.svg$/],
  ["static/img/illustration-styles", /-bear-.*\.webp$/],
];

export const SECTION_DIRS = ["far", "aud", "reg", "bar", "isc", "tcp"];
const inNumberOrder = (a: string, b: string) => a.localeCompare(b, "en", { numeric: true });

/** Every bear that the files themselves tell of, from the repository's root.
 *  A picture that shows one without saying so is in the list alone. */
export function findBears(siteDir: string): string[] {
  const repo = path.resolve(siteDir, "../..");
  const inSite = ([dir, names]: [string, RegExp]) =>
    readdirSync(path.join(siteDir, dir))
      .filter((file) => names.test(file))
      .sort(inNumberOrder)
      .map((file) => `apps/web/${dir}/${file}`);
  const videos = path.join(repo, "videos");
  const folders = [
    "pictures",
    ...SECTION_DIRS.flatMap((section) =>
      readdirSync(path.join(videos, section), { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => `${section}/${entry.name}`)
        .sort(inNumberOrder),
    ),
  ];
  const inVideos = folders.flatMap((folder) => {
    const list = path.join(videos, folder, "pictures.json");
    if (!existsSync(list)) return [];
    const about: Record<string, About> = JSON.parse(readFileSync(list, "utf8"));
    return Object.keys(about)
      .filter((name) => showsBear(about[name]) && existsSync(path.join(videos, folder, `${name}.webp`)))
      .sort()
      .map((name) => `videos/${folder}/${name}.webp`);
  });
  return [...SITE.flatMap(inSite), ...inVideos, ...OTHERS.flatMap(inSite)];
}

/** What is wrong with the list, in words. */
export function bearProblems(siteDir: string, { bears, without }: BearList): string[] {
  const repo = path.resolve(siteDir, "../..");
  const problems: string[] = [];
  const listed = new Map<string, string>();
  for (const [id, { file, model }] of Object.entries(bears)) {
    if (!BEAR_ID.test(id)) problems.push(`"${id}" is not a bear ID (BEAR and five digits, such as BEAR-00123).`);
    if (listed.has(file)) problems.push(`${id} and ${listed.get(file)} are the same file, ${file}.`);
    listed.set(file, id);
    if (model !== null && !(BEAR_MODELS.includes(model))) problems.push(`${id} has an unknown model, "${model}".`);
    if (!existsSync(path.join(repo, file))) problems.push(`${id} has no file at ${file}.`);
  }
  for (const file of findBears(siteDir)) {
    if (!listed.has(file) && !without.includes(file)) problems.push(`${file} has no ID.`);
  }
  return problems;
}
