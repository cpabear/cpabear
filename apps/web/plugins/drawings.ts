// The look and the pictures of the drawings in the chapters, both shared with
// the videos (remark-drawings.ts draws them).
//
// The look: packages/core/src/drawing/drawing.css is written for a slide, in
// its pixels and with the colors of a light page. Here, as the site's
// stylesheet is made, each length becomes a multiple of --u, each color takes
// a name that a dark page changes (see still.ts beside it), and each rule
// reaches drawings alone. src/components/Drawing/drawing.css sets --u and
// those names, and what only the book needs.
//
// The pictures: the videos' own, in videos/, so there is one copy of each. A
// build takes along those that a chapter shows, and every bear for /admin/bears
// (bears.ts), to /img/drawings, and the dev server serves them all. The companies' logos over the real examples
// (remark-real-examples.ts) and the pictures beside the text
// (remark-pictures.ts) go the same way.

import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";

import type { LoadContext, Plugin } from "@docusaurus/types";
import type { Root } from "postcss";

import { bookValue } from "@cpabear/core/drawing/still";
import { kindOf, readBears } from "./bear-ids";
import { besideText } from "./remark-pictures";
import { logosIn } from "./remark-real-examples";
import { DRAWINGS, drawingOf, PICTURES_URL, VIDEOS } from "./remark-drawings";
import { simulationFigures, simulationFiles } from "./simulation-drawings";

const SHARED = /[\\/]packages[\\/]core[\\/]src[\\/]drawing[\\/]drawing\.css$/;
/** Stronger than the chapters' own rules for tables, headings, and lists. */
const SCOPE = ".cpab-drawing .drawn ";

/** Turns the shared stylesheet into rules for the drawings in a chapter. */
export const bookStyles = {
  postcssPlugin: "cpabear-drawings",
  Once(root: Root) {
    if (!SHARED.test(root.source?.input.file ?? "")) return;
    root.walkRules((rule) => {
      rule.selectors = rule.selectors.map((selector) => SCOPE + selector);
    });
    root.walkDecls((decl) => {
      // The labels' own size, which the book makes smaller where there is room
      if (decl.prop === "font-size") decl.value = decl.value.replace(/\b36px\b/, "var(--label-size)");
      decl.value = bookValue(decl.prop, decl.value);
    });
  },
};

/** The places in videos/ of the pictures that the drawings of a chapter or a
 *  practice set show. */
export const picturesIn = (source: string): string[] =>
  [...source.matchAll(DRAWINGS)].flatMap(([, fence]) => picturesOf(fence));

/** One drawing's. They are kept, since more than one plugin asks (bears.ts) and
 *  the drawing has to be made to know. */
const shown = new Map<string, string[]>();
export function picturesOf(fence: string): string[] {
  let places = shown.get(fence);
  if (!places) {
    const { wide, phone } = drawingOf(fence, "drawing");
    places = [...(wide + phone).matchAll(/\/img\/drawings\/([\w/-]+\.webp)/g)].map(([, at]) => at);
    shown.set(fence, places);
  }
  return places;
}

export default function drawings(context: LoadContext): Plugin {
  return {
    name: "cpabear-drawings",
    configurePostCss(options) {
      options.plugins = [bookStyles, ...(options.plugins ?? [])];
      return options;
    },
    configureWebpack(_config, isServer) {
      if (isServer || process.env.NODE_ENV === "production") return;
      // webpack's types leave out devServer, which Docusaurus merges into the
      // dev server's options.
      return {
        devServer: { static: [{ directory: VIDEOS, publicPath: PICTURES_URL }] },
      } as object;
    },
    async postBuild({ outDir }) {
      const used = new Set<string>(
        Object.values(readBears(context.siteDir).bears)
          .filter(({ file }) => kindOf(file) === "video")
          .map(({ file }) => file.slice("videos/".length)),
      );
      for (const dir of ["docs", "practice", "src/pages"]) {
        const files = await readdir(path.join(context.siteDir, dir), { recursive: true });
        for (const file of files.filter((name) => /\.mdx?$/.test(name))) {
          const source = await readFile(path.join(context.siteDir, dir, file), "utf8");
          for (const at of [...picturesIn(source), ...logosIn(source), ...besideText(source)]) used.add(at);
        }
      }
      for (const { source } of simulationFiles(context.siteDir).flatMap(simulationFigures)) {
        for (const at of picturesOf(source)) used.add(at);
      }
      const to = path.join(outDir, PICTURES_URL);
      await Promise.all(
        [...used].map(async (at) => {
          await mkdir(path.dirname(path.join(to, at)), { recursive: true });
          await copyFile(path.join(VIDEOS, at), path.join(to, at));
        }),
      );
    },
  };
}
