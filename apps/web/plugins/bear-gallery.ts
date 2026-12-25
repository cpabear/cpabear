import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";

// A page for browsing the bear illustrations in brand/bears while working on
// the book, at /dev/bears (src/components/BearGallery).
//
// Each file is named bear-<number>-<name>.svg. The number is the one the
// illustration was made under, so it stays the same if the name changes.

export type Bear = {
  /** The file name, such as bear-194-harp.svg */
  file: string;
  /** The illustration's number, such as "194" */
  number: string;
  /** What it shows, such as "harp" */
  name: string;
  /** The file's SVG markup */
  svg: string;
};

const FILE_NAME = /^bear-(\d{3})-([a-z0-9-]+)\.svg$/;

export default function bearGallery(context: LoadContext): Plugin {
  const dir = path.join(context.siteDir, "brand", "bears");
  return {
    name: "bear-gallery",
    getPathsToWatch: () => [path.join(dir, "*.svg")],
    async loadContent(): Promise<Bear[]> {
      const files = (await readdir(dir)).filter((f) => f.endsWith(".svg"));
      return Promise.all(
        files.sort().map(async (file) => {
          const match = FILE_NAME.exec(file);
          if (!match) {
            throw new Error(
              `brand/bears/${file}: name it bear-<number>-<name>.svg, such as bear-194-harp.svg`,
            );
          }
          const svg = await readFile(path.join(dir, file), "utf8");
          return { file, number: match[1], name: match[2], svg };
        }),
      );
    },
    async contentLoaded({ content, actions }) {
      const bears = await actions.createData(
        "bears.json",
        JSON.stringify(content),
      );
      actions.addRoute({
        path: "/dev/bears",
        component: "@site/src/components/BearGallery",
        exact: true,
        modules: { bears },
      });
    },
  };
}
