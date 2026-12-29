// Remark plugin for the logos of the real companies in the chapters' examples:
// the same files that the videos show (videos/logos), written on a line of
// their own over the paragraph that tells the example:
//
//   <Logos of="costco, kay-jewelers" />
//
// Each name is a file's in videos/logos. The plugin finds the files and works
// out how tall each is, as the slides do, so that a long name and a square
// mark take about the same room, and hands both to src/components/Logos, with
// each owner's name from the table in videos/logos/README.md, for the note
// beside the logo. The build fails on a name with no logo or no owner.
// plugins/drawings.ts takes the files along.

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import type { Page } from "@cpabear/core/drawing/page";
import { logoOf, logoTall } from "@cpabear/core/drawing/pictures";
import { webpShape } from "@cpabear/core/drawing/sources";
import { PICTURES_URL, VIDEOS } from "./remark-drawings";

type Node = {
  type: string;
  name?: string | null;
  children?: Node[];
  attributes?: { type: string; name: string; value: unknown }[];
  position?: { start: { line: number } };
};

/** A logo as the page draws it: whose it is, its address, and its size in ems. */
export type Logo = { owner: string; src: string; wide: number; tall: number };

/** The tag, on its line in a chapter. */
const TAG = /^<Logos of="([^"]*)" \/>$/gm;
/** How much room a logo takes, in square ems, and the least and the most it
 *  may be tall, in ems. */
const ROOM = [6.5, 0.95, 1.9] as const;

const namesOf = (list: string): string[] => list.split(",").map((name) => name.trim());

/** A logo's place in videos/, or null when there is none with that name. */
function placeOf(name: string): string | null {
  if (!/^[a-z0-9][\w-]*$/.test(name)) return null;
  const places = ["svg", "webp"].map((ending) => `logos/${name}.${ending}`);
  return places.find((at) => existsSync(path.join(VIDEOS, at))) ?? null;
}

/** The places in videos/ of the logos that a chapter shows. */
export const logosIn = (source: string): string[] =>
  [...source.matchAll(TAG)].flatMap(([, list]) => namesOf(list).flatMap((name) => placeOf(name) ?? []));

/** Whose logo it is, from the README's table, without the words there that
 *  only explain ("Dynegy (Vistra)", "Tupperware, its logo before the green
 *  one"). */
function ownerOf(name: string): string {
  const table = readFileSync(path.join(VIDEOS, "logos/README.md"), "utf8");
  const [, owner] = new RegExp(`^\\| \`${name}\\.\\w+\` \\| ([^|]+) \\|`, "m").exec(table) ?? [];
  if (!owner) throw new Error(`the table in videos/logos/README.md does not say whose logo "${name}" is`);
  return owner.split(/ \(|, /)[0];
}

function logoFor(name: string): Logo {
  const files = {
    logo: () => {
      const at = placeOf(name);
      if (!at) return null;
      const bytes = readFileSync(path.join(VIDEOS, at));
      const [, wide, tall] = /viewBox="\S+ \S+ (\S+) (\S+)"/.exec(bytes.toString("latin1")) ?? [];
      return {
        src: `${PICTURES_URL}/${at}`,
        shape: at.endsWith(".svg") ? Number(wide) / Number(tall) : webpShape(bytes),
      };
    },
    fail: () => {
      throw new Error(`there is no logo "${name}" in videos/logos`);
    },
  };
  const logo = logoOf(files as unknown as Page, name);
  const tall = logoTall(logo, ...ROOM);
  return { owner: ownerOf(name), src: logo.src, wide: +(tall * logo.shape).toFixed(3), tall: +tall.toFixed(3) };
}

export default function remarkLogos() {
  return (tree: Node, file: { path?: string }): void => {
    const visit = (node: Node): void => {
      if (node.name === "Logos") {
        const list = node.attributes?.find(({ name }) => name === "of")?.value;
        try {
          if (typeof list !== "string") throw new Error('<Logos> needs of="...", the names of its logos');
          const logos = namesOf(list).map(logoFor);
          node.attributes = [{ type: "mdxJsxAttribute", name: "logos", value: JSON.stringify(logos) }];
        } catch (error) {
          throw new Error(`${file.path ?? "chapter"}:${node.position?.start.line ?? ""}: ${(error as Error).message}`);
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
