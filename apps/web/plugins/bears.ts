import { existsSync, readFileSync } from "node:fs";
import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";

import {
  BEARS_FILE,
  bearProblems,
  kindOf,
  readBears,
  SECTION_DIRS,
  wordsOf,
  type BearKind,
  type BearModel,
} from "./bear-ids";
import { plainText } from "./book-refs";
import { picturesOf } from "./drawings";
import { PICTURES_URL, VIDEOS } from "./remark-drawings";
import { placeOf } from "./remark-pictures";
import { figuresByChapter, simulationsUrl } from "./simulation-drawings";

// /admin/bears: every bear illustration, with its ID, the image model that made
// it, and where it is used: in the chapters, in the videos, and on the site's
// pages (src/components/Dashboard/BearsPage.tsx).
//
// content/bears.json has the IDs and the models (bear-ids.ts). This plugin
// checks that list, and finds the uses in the chapters' and the videos' own
// source, so they are never out of date. Only the pages of the site that show
// a bear are written here (SITE_USES).

/** A place where a bear is used: a chapter's heading or figure, by the
 *  chapter's place in the catalog, or a video and its slides. */
export type ChapterUse = { chapter: number; heading: string | null; anchor: string | null };
export type VideoUse = { video: number; slides: string[] };
export type SiteUse = { label: string; to?: string };

export type Bear = {
  id: string;
  /** From the repository's root. */
  file: string;
  /** Where the site serves it. */
  src: string;
  kind: BearKind;
  model: BearModel | null;
  /** What it shows, in words, where somebody wrote that down. */
  shows: string | null;
  chapters: ChapterUse[];
  videos: VideoUse[];
  site: SiteUse[];
};
export type BearCatalog = {
  bears: Bear[];
  chapters: { title: string; url: string; section: string }[];
  /** id is the video's folder, as on /admin/videos. */
  videos: { id: string; section: string; number: string; title: string; chapter: string }[];
};

type Doc = {
  id: string;
  title: string;
  source: string;
  permalink: string;
  frontMatter: Record<string, unknown>;
};
type SidebarItem = { type: string; id?: string; items?: SidebarItem[] };
type DocsContent = {
  loadedVersions: { docs: Doc[]; sidebars: Record<string, SidebarItem[]> }[];
};
type Entry = { number: string; title: string; folder: string; chapter: string };

const OUTLINES_URL = "/img/bears";
const OUTLINES = "brand/bears";

const docIds = (items: SidebarItem[]): string[] =>
  items.flatMap((item) => (item.items ? docIds(item.items) : item.id ? [item.id] : []));

// ------------------------------------------------------------- the chapters

/** A heading with its ID, a drawing, a picture beside the text, or where a
 *  question opens or closes. */
const PARTS =
  /^#{2,6}\s+(.*?)\s*\{\/\*\s*#([a-z0-9-]+)\s*\*\/\}\s*$|^```drawing\n([\s\S]*?)^```|^<Picture name="([^"]*)" \/>$|^<MultipleChoice id="([^"]*)">$|^<\/MultipleChoice>$/gm;

/** The pictures of a chapter or a practice set, from the repository's root, each
 *  with the heading it is under and the anchor nearest to it: its question's, its
 *  drawing's, or the heading's. */
function inChapter(source: string): { file: string; heading: string | null; anchor: string | null }[] {
  let heading: string | null = null;
  let under: string | null = null;
  let question: string | null = null;
  return [...source.matchAll(PARTS)].flatMap(([, title, id, fence, name, asked]) => {
    if (id) {
      heading = plainText(title);
      under = id;
      return [];
    }
    if (!fence && !name) {
      question = asked ?? null;
      return [];
    }
    const places = fence ? [...new Set(picturesOf(fence))] : [placeOf(name)];
    const anchor = question ?? ((fence && /^id:\s*(\S+)/m.exec(fence)?.[1]) || under);
    return places.map((place) => ({ file: `videos/${place}`, heading, anchor }));
  });
}

// --------------------------------------------------------------- the videos

/** The folders of static/img that a video's bear may come from, in the order
 *  that videos/build.mjs looks in. */
const VIDEO_BEARS = ["auth", "home/marquee", "practice", "home/sections", "home", "flashcards", "about", "blueprint", "ask-ai"];

/** How a slide names its pictures, as videos/tools/chapters.py reads them too. */
const ON_A_SLIDE =
  /!\[([^\]\s]+)[^\]]*\]|^(?:\s*- )?image (?:@\S+ )?([\w-]+)|<(?!icon\b|logo\b)\w+[^>]*?\b(?:name|picture)="([\w-]+)"|\bcut=([\w-]+)/gm;

/** The slides of a video on which each picture is, by the slides' names: the
 *  scene's ID, then /2, /3, and so on for its later slides, as in
 *  videos/tools/slides.mjs. */
function inVideo(siteDir: string, folder: string, script: string): Map<string, string[]> {
  const slides = new Map<string, string[]>();
  const add = (file: string | undefined, slide: string) => {
    if (!file) return;
    const on = slides.get(file) ?? [];
    if (!on.includes(slide)) slides.set(file, [...on, slide]);
  };
  const ownBear = (name: string) => {
    const file = name.startsWith("bear") ? name : `bear-${name}`;
    return VIDEO_BEARS.map((dir) => `static/img/${dir}/${file}.webp`).find((at) => existsSync(path.join(siteDir, at)));
  };
  const inSite = (at: string | undefined) => at && `apps/web/${at}`;
  const picture = (name: string) =>
    [folder, "pictures"].map((dir) => `${dir}/${name}.webp`).find((at) => existsSync(path.join(VIDEOS, at)));
  const inVideos = (at: string | undefined) => at && `videos/${at}`;

  const front = inSite(ownBear(/^bear: *(\S+)/m.exec(script.split(/^---$/m)[1] ?? "")?.[1] ?? "far"));
  add(front, "title");
  for (const scene of script.split(/^## /m).slice(1)) {
    const id = /^.*?\((\w+)\)\s*\n/.exec(scene)?.[1];
    if (!id) continue;
    if (id === "hook") add(front, "contents");
    const screen = /```screen\n([\s\S]*?)```/.exec(scene)?.[1] ?? "";
    screen
      .split(/^---.*$/m)
      .filter((slide) => slide.trim())
      .forEach((slide, i) => {
        const name = i === 0 ? id : `${id}/${i + 1}`;
        for (const found of slide.matchAll(ON_A_SLIDE)) add(inVideos(picture(found.slice(1).find(Boolean)!)), name);
        for (const [, bear] of slide.matchAll(/^bear (?:@\S+ )?([\w-]+)/gm)) add(inSite(ownBear(bear)), name);
      });
  }
  return slides;
}

// ----------------------------------------------------------------- the site

/** The pages that show the site's own bears, by folder, and by file for one
 *  that is in more places than its folder is. `from` is the source that names
 *  them, for a folder whose bears are not all on the page, and `each` is for
 *  the exam sections' own alone. */
const SITE_USES: Record<string, (SiteUse & { from?: string; each?: boolean })[]> = {
  "static/img/brand": [{ label: "Brand guidelines", to: "/brand" }],
  "static/img/brand/cpa-bear-logo-3d.webp": [
    { label: "The navbar, the footer, the sign-in pages, and the favicon, as smaller copies" },
  ],
  "static/img/home": [{ label: "Home page", to: "/" }],
  "static/img/home/sections": [
    { label: "Home page", to: "/" },
    { label: "Textbooks", to: "/textbooks", each: true },
    { label: "The sections' own pages", to: "/far", each: true },
    { label: "Blueprint guide", to: "/blueprint/2027", each: true },
  ],
  "static/img/home/marquee": [
    { label: "Home page", to: "/", from: "src/components/Home/HeroMarquee.tsx" },
    { label: "Brand guidelines", to: "/brand", from: "src/pages/brand/index.tsx" },
    { label: "Page not found", from: "src/theme/NotFound/Content/index.tsx" },
  ],
  "static/img/practice": [
    { label: "Practice", to: "/practice" },
    { label: "Home page", to: "/" },
    { label: "The sections' own pages", to: "/far" },
  ],
  "static/img/flashcards": [
    { label: "Flashcards", to: "/flashcards" },
    { label: "The sections' own pages", to: "/far" },
  ],
  "static/img/auth": [
    { label: "Sign-in pages", to: "/sign-in", from: "src/components/Auth/AuthGlobe.tsx" },
    { label: "Home page", to: "/", from: "src/components/Home/SectionsBeam.tsx" },
  ],
  "static/img/ask-ai": [{ label: "Ask AI's panel, before the first question" }],
  "static/img/sql": [{ label: "The chapters' SQL, while SQLite starts" }],
  "static/img/about": [{ label: "About", to: "/about" }, { label: "The last slide of every video" }],
  "static/img/blueprint": [{ label: "Blueprint guide", to: "/blueprint/2027" }],
  "videos/pictures/sql-table-join.webp": [{ label: "Home page, beside the SQL", to: "/" }],
  [OUTLINES]: [{ label: "Home page", to: "/", from: "src/components/Home/shared.tsx" }],
};

function onSite(siteDir: string, file: string): SiteUse[] {
  const place = file.replace(/^apps\/web\//, "");
  const name = path.basename(place).replace(/\.\w+$/, "");
  const short = name.replace(/^bear-/, "");
  return [...(SITE_USES[path.dirname(place)] ?? []), ...(SITE_USES[place] ?? [])]
    .filter(({ from, each }) => {
      if (each) return SECTION_DIRS.includes(short);
      if (!from) return true;
      const source = readFileSync(path.join(siteDir, from), "utf8");
      return source.includes(`"${short}"`) || source.includes(`/${name}.`);
    })
    .map(({ label, to }) => ({ label, ...(to ? { to } : {}) }));
}

// --------------------------------------------------------------- the plugin

/** Where the site serves a bear. */
const srcOf = (file: string): string => {
  const kind = kindOf(file);
  if (kind === "video") return `${PICTURES_URL}/${file.slice("videos/".length)}`;
  if (kind === "outline") return `${OUTLINES_URL}/${path.basename(file)}`;
  return file.replace(/^apps\/web\/static/, "");
};

export default function bears(context: LoadContext): Plugin {
  const { siteDir } = context;
  const outlines = path.join(siteDir, OUTLINES);
  return {
    name: "cpabear-bears",
    getPathsToWatch: () => [path.join(siteDir, BEARS_FILE)],
    configureWebpack(_config, isServer) {
      if (isServer || process.env.NODE_ENV === "production") return;
      // webpack's types leave out devServer (see drawings.ts).
      return { devServer: { static: [{ directory: outlines, publicPath: OUTLINES_URL }] } } as object;
    },
    async allContentLoaded({ allContent, actions }) {
      const list = readBears(siteDir);
      const problems = bearProblems(siteDir, list);
      if (problems.length) {
        const message =
          `[bears] ${problems.length} problem(s) with ${BEARS_FILE}:\n${problems.map((p) => `  ${p}`).join("\n")}\n` +
          "New bears get an ID from npm run write-bear-ids -- --model <the image model that made them>.";
        if (process.env.NODE_ENV === "production") throw new Error(message);
        console.warn(message);
      }

      const catalog: BearCatalog = { bears: [], chapters: [], videos: [] };
      const byFile = new Map<string, Bear>();
      const words = new Map<string, Record<string, Parameters<typeof wordsOf>[0]>>();
      for (const [id, { file, model }] of Object.entries(list.bears)) {
        const kind = kindOf(file);
        const folder = path.join(siteDir, "../..", path.dirname(file));
        if (kind === "video" && !words.has(folder)) {
          words.set(folder, JSON.parse(readFileSync(path.join(folder, "pictures.json"), "utf8")));
        }
        const bear: Bear = {
          id,
          file,
          src: srcOf(file),
          kind,
          model,
          shows: wordsOf(words.get(folder)?.[path.basename(file, ".webp")]) || null,
          chapters: [],
          videos: [],
          site: onSite(siteDir, file),
        };
        catalog.bears.push(bear);
        byFile.set(file, bear);
      }

      const plugins = allContent["docusaurus-plugin-content-docs"];
      // The chapters, then the practice sets, which have the chapters' paths.
      const [book, sets] = ["default", "practice"].map(
        (id) => (plugins?.[id] as DocsContent | undefined)?.loadedVersions[0],
      );
      const docs = [book, sets].map((version) => new Map(version?.docs.map((doc) => [doc.id, doc])));
      const simulated = figuresByChapter(siteDir);
      for (const [sidebar, items] of Object.entries(book?.sidebars ?? {})) {
        const section = sidebar.replace(/Sidebar$/, "");
        const add = (title: string, url: string, uses: ReturnType<typeof inChapter>) => {
          const used = uses.filter(({ file }) => byFile.has(file));
          if (!used.length) return;
          const chapter = catalog.chapters.length;
          catalog.chapters.push({ title, url, section });
          for (const { file, heading, anchor } of used) byFile.get(file)!.chapters.push({ chapter, heading, anchor });
        };
        for (const doc of docIds(items).flatMap((id) => docs.map((byId) => byId.get(id)))) {
          if (!doc) continue;
          const source = readFileSync(path.join(siteDir, doc.source.replace(/^@site\//, "")), "utf8");
          const url = doc.permalink.replace(/\/$/, "");
          add(doc.title, url, inChapter(source));
          const uses = (simulated.get(url) ?? []).flatMap(({ source, task }) =>
            [...new Set(picturesOf(source))].map((at) => ({ file: `videos/${at}`, heading: null, anchor: task })),
          );
          add(`${doc.title} Simulations`, simulationsUrl(String(doc.frontMatter.uid)), uses);
        }
      }

      for (const section of SECTION_DIRS) {
        const series: Entry[] = JSON.parse(readFileSync(path.join(VIDEOS, section, "list.json"), "utf8"));
        for (const { number, title, folder, chapter } of series) {
          const script = path.join(VIDEOS, section, folder, "script.md");
          if (!existsSync(script)) continue;
          const id = `${section}/${folder}`;
          const used = [...inVideo(siteDir, id, readFileSync(script, "utf8"))].filter(([file]) => byFile.has(file));
          if (!used.length) continue;
          const video = catalog.videos.length;
          catalog.videos.push({ id, section, number, title, chapter });
          for (const [file, slides] of used) byFile.get(file)!.videos.push({ video, slides });
        }
      }

      actions.addRoute({
        path: "/admin/bears",
        component: "@site/src/components/Dashboard/BearsPage.tsx",
        exact: true,
        modules: { catalog: await actions.createData("catalog.json", JSON.stringify(catalog)) },
      });
    },
    // drawings.ts takes the videos' along, with the chapters' other pictures.
    async postBuild({ outDir }) {
      const to = path.join(outDir, OUTLINES_URL);
      await mkdir(to, { recursive: true });
      await cp(outlines, to, { recursive: true });
    },
  };
}
