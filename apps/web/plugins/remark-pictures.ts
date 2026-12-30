// Remark plugin for the pictures beside the chapters' text: the 3D pictures
// that the videos show (videos/pictures, and those of one video, in its own
// folder), here for decoration. A chapter writes one on a line of its own,
// over the paragraph that it stands beside:
//
//   <Picture name="half-bikes" />
//
// The name is a file's in videos/pictures or, when it is not there, in one
// video's folder. A picture that two videos have by the same name says whose
// it is: "far/8.1/two-buyers".
//
// The plugin finds the file and works out its size, and puts the paragraphs
// and lists after it into it, as many as it takes to reach as far down as the
// picture. src/components/Picture lets them flow around it. So a picture never
// stands beside a heading, a table, a drawing, or a question. The build fails
// on a picture that is not there, and on one with too little text beside it.
// plugins/drawings.ts takes the files along.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { webpShape } from "@cpabear/core/drawing/sources";
import { PICTURES_URL, VIDEOS } from "./remark-drawings";

type Node = {
  type: string;
  name?: string | null;
  value?: string;
  children?: Node[];
  attributes?: { type: string; name: string; value: unknown }[];
  position?: { start: { line: number } };
};

/** The tag, on its line in a chapter. */
export const PICTURE_TAG = /^<Picture name="([^"]*)" \/>$/gm;

/** How much room a picture takes, in square ems, and the most that it may be
 *  wide and tall, in ems. */
const ROOM = 38;
const WIDEST = 7;
const TALLEST = 6.5;
/** How many words of the chapter's text stand beside an em of picture, on a
 *  desktop, and the part of a picture's height that text has to fill. */
const WORDS = 8;
const LEAST = 0.6;

/** The folders of the videos' own pictures, by picture. */
let own: Map<string, string[]> | undefined;
function ownPictures(): Map<string, string[]> {
  if (own) return own;
  own = new Map();
  for (const section of ["far", "aud", "reg", "bar", "isc", "tcp"]) {
    for (const video of readdirSync(path.join(VIDEOS, section), { withFileTypes: true })) {
      if (!video.isDirectory()) continue;
      const dir = `${section}/${video.name}`;
      for (const file of readdirSync(path.join(VIDEOS, dir))) {
        if (!file.endsWith(".webp")) continue;
        const name = file.slice(0, -5);
        own.set(name, [...(own.get(name) ?? []), dir]);
      }
    }
  }
  return own;
}

/** "far/8-1-present-value" is video "far/8.1". */
const videoOf = (dir: string) => dir.replace(/\/(\d+)-(\d+)-.*/, "/$1.$2");

/** A picture's place in videos/. */
export function placeOf(given: string): string {
  const [, video, name] = /^(?:(\w+\/[\d.]+)\/)?([a-z0-9][\w-]*)$/.exec(given) ?? [];
  if (!name) throw new Error(`<Picture> needs name="...", a picture's name, not "${given}"`);
  if (!video && existsSync(path.join(VIDEOS, "pictures", `${name}.webp`))) return `pictures/${name}.webp`;
  const dirs = (ownPictures().get(name) ?? []).filter((dir) => !video || videoOf(dir) === video);
  if (!dirs.length) throw new Error(`there is no picture "${given}" in videos/`);
  if (dirs.length > 1) {
    const names = dirs.map((dir) => `"${videoOf(dir)}/${name}"`);
    throw new Error(`more than one video has a picture "${name}": write ${names.join(" or ")}`);
  }
  return `${dirs[0]}/${name}.webp`;
}

/** The places in videos/ of the pictures beside a chapter's text. */
export const besideText = (source: string): string[] =>
  [...source.matchAll(PICTURE_TAG)].map(([, name]) => placeOf(name));

const wordsIn = (node: Node): number =>
  (node.children ?? []).reduce(
    (sum, child) => sum + wordsIn(child),
    node.value?.split(/\s+/).filter(Boolean).length ?? 0,
  );

/** Text that can flow around a picture: a paragraph, a list, or an example set
 *  off with ">", as long as that is all there is in it. */
const flows = (node: Node): boolean =>
  node.type === "paragraph" ||
  (["list", "listItem", "blockquote"].includes(node.type) && node.children!.every(flows));

const attribute = (name: string, value: string) => ({ type: "mdxJsxAttribute", name, value });

/** Puts the text beside the picture at `index` into it. */
function putBeside(parent: Node, index: number): void {
  const tag = parent.children![index];
  const given = tag.attributes?.find(({ name }) => name === "name")?.value;
  const at = placeOf(typeof given === "string" ? given : "");
  const shape = webpShape(readFileSync(path.join(VIDEOS, at)));
  const wide = Math.min(Math.sqrt(ROOM * shape), WIDEST, TALLEST * shape);
  const needed = (wide / shape) * WORDS;

  const text: Node[] = [];
  let words = 0;
  for (const node of parent.children!.slice(index + 1)) {
    if (words >= needed || !flows(node)) break;
    text.push(node);
    words += wordsIn(node);
  }
  if (words < needed * LEAST) {
    throw new Error(
      `the picture "${given}" has ${words} words beside it, and needs about ${Math.ceil(needed * LEAST)}: ` +
        "put it over a longer stretch of paragraphs and lists",
    );
  }
  tag.attributes = [
    attribute("src", `${PICTURES_URL}/${at}`),
    attribute("wide", wide.toFixed(2)),
    attribute("tall", (wide / shape).toFixed(2)),
  ];
  tag.children = text;
  parent.children!.splice(index, 1 + text.length, tag);
}

export default function remarkPictures() {
  return (tree: Node, file: { path?: string }): void => {
    const visit = (parent: Node): void => {
      parent.children?.forEach((node, index) => {
        if (node.name !== "Picture") return visit(node);
        try {
          putBeside(parent, index);
        } catch (error) {
          throw new Error(`${file.path ?? "chapter"}:${node.position?.start.line ?? ""}: ${(error as Error).message}`);
        }
      });
    };
    visit(tree);
  };
}
