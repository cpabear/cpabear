/** A picture that stands on its own, with names over the people in it, or the marked place that waits for one. */
import type { Block } from "./blocks.ts";
import { takeCue } from "./cues.ts";
import { icon } from "./icons.ts";
import { inline } from "./inline.ts";
import { type Page, timesOf } from "./page.ts";
import { stroke } from "./strokes.ts";
import { escape, options, px } from "./text.ts";

/** Where a place in a picture is in its room, which the picture fills as far as its own shape lets it, from the middle. */
const inRoom = (shape: number, w: number, h: number, [x, y]: [number, number]): [number, number] => {
  const wide = Math.min(w, h * shape), tall = Math.min(h, w / shape);
  return [(w - wide) / 2 + x * wide, (h - tall) / 2 + y * tall];
};
/** A name over somebody in a picture, with the pen's arrow down to their head. pictures.json says where the top of the head is, from the left and the top of the picture: "heads": [[0.85, 0.2]]. */
const OVER = 136; // the room that a name and its arrow take over a head
const nameTag = (page: Page, id: string, named: string, n: number, side: number, w: number, h: number, up: number): string => {
  const { start, fx } = timesOf(page), head = page.picture(id).about?.heads?.[n], [t, words] = takeCue(page, named), time = t ?? start + 0.8 + n * 0.4;
  if (!head) return page.fail(`"${id}" cannot have ${n ? `${n + 1} names` : "a name"}: pictures.json does not say where the head${n ? "s are" : " is"}`), "";
  const [x, y] = inRoom(page.picture(id).shape, w, h, head), off = side * 50;
  return `<svg class="noted" width="${px(w)}" height="${px(h)}">${stroke(page, "circle", time, { svg: true, stay: true, shape: "arrow", seed: words, at: [[x + off, y - 78 - up], [x + side * 6, y - 8]], bend: side * -0.24 })}<g${fx(time, "fade")}><text x="${x + off}" y="${y - 98 - up}" text-anchor="middle">${escape(words)}</text></g></svg>`;
};
/** A picture, or, until its file is there, a marked place that says what goes in it. */
export const imageOf = (page: Page, args: string, t: number, width: number): string => {
  // image name 4:3 w=900 ;; what it shows. The name goes without its extension. "| @mi Mia" at its end names who is in it, and
  // "| @mi Mia | @om Omar" the first two, in the order of the heads in pictures.json, which go from the left.
  // up=90 lifts the names over something that is above the heads, such as a roof.
  const [before, ...names] = args.split(/\s+\|\s+/), [o, rest] = options(before);
  const [, name, across, down, about] = /^([\w-]+)(?:\s+(\d+):(\d+))?\s*(?:;;\s*(.*))?$/.exec(rest) ?? [];
  if (!name) return page.fail(`${page.id}: cannot read "image ${args}"`), "";
  const w = Math.round(Math.min(Number(o.w ?? width), width));
  const h = Math.round((w * Number(down ?? 3)) / Number(across ?? 4));
  const up = names.length ? Number(o.up ?? 0) : 0;
  const { src, shape, about: known } = page.picture(name);
  if (src === null) {
    if (!about && !known) page.fail(`there is no picture "${name}" in the folder or in videos/pictures, and pictures.json does not say what it shows`);
    else page.note(`no picture yet for "${name}" (${w * 2} x ${h * 2} pixels): ${about ?? known?.shows}`);
  }
  const inside = src !== null ? `<img src="${src}" alt="" />` : `${icon(page, "image")}<span>${inline(page, about ?? "")}</span><span class="q">${name}, ${across ?? 4}:${down ?? 3}</span>`;
  return `<div class="picture${src !== null ? "" : " empty"}" style="width:${px(w)};height:${px(h)}${names.length ? `;margin-top:${px(Math.max(0, OVER + up - Math.min(...names.map((_, n) => inRoom(shape, w, h, known?.heads?.[n] ?? [0, 0])[1]))))}` : ""}"${timesOf(page).fx(t)}>${inside}${names.map((named, n) => nameTag(page, name, named, n, names.length > 1 && n === 0 ? -1 : 1, w, h, up)).join("")}</div>`;
};
export const image: Block = (page, args, items, t, width) => imageOf(page, args, t, width);
