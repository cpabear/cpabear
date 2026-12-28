/** A picture that stands on its own, with a name over somebody in it, or the marked place that waits for one. */
import type { Block } from "./blocks.ts";
import { takeCue } from "./cues.ts";
import { icon } from "./icons.ts";
import { inline } from "./inline.ts";
import { type Page, timesOf } from "./page.ts";
import { stroke } from "./strokes.ts";
import { escape, options, px } from "./text.ts";

/** A name over somebody in a picture, with the pen's arrow down to their head. pictures.json says where the top of the head is, from the left and the top of the picture: "heads": [[0.85, 0.2]]. */
const OVER = 136; // the room that a name and its arrow take over a head
const nameTag = (page: Page, id: string, named: string, w: number, h: number): string => {
  const { start, fx } = timesOf(page), head = page.picture(id).about?.heads?.[0], [t, words] = takeCue(page, named), time = t ?? start + 0.8;
  if (!head) return page.fail(`"${id}" cannot have a name: pictures.json does not say where the head is`), "";
  const [x, y] = [head[0] * w, head[1] * h];
  return `<svg class="noted" width="${px(w)}" height="${px(h)}">${stroke(page, "circle", time, { svg: true, stay: true, shape: "arrow", seed: words, at: [[x + 50, y - 78], [x + 6, y - 8]], bend: -0.24 })}<g${fx(time, "fade")}><text x="${x + 50}" y="${y - 98}" text-anchor="middle">${escape(words)}</text></g></svg>`;
};
/** A picture, or, until its file is there, a marked place that says what goes in it. */
export const imageOf = (page: Page, args: string, t: number, width: number): string => {
  // image name 4:3 w=900 ;; what it shows. The name goes without its extension. "| @mi Mia" at its end names who is in it.
  const [before, named] = args.split(/\s+\|\s+/), [o, rest] = options(before);
  const [, name, across, down, about] = /^([\w-]+)(?:\s+(\d+):(\d+))?\s*(?:;;\s*(.*))?$/.exec(rest) ?? [];
  if (!name) return page.fail(`${page.id}: cannot read "image ${args}"`), "";
  const w = Math.round(Math.min(Number(o.w ?? width), width));
  const h = Math.round((w * Number(down ?? 3)) / Number(across ?? 4));
  const { src, about: known } = page.picture(name);
  if (src === null) {
    if (!about && !known) page.fail(`there is no picture "${name}" in the folder or in videos/pictures, and pictures.json does not say what it shows`);
    else page.note(`no picture yet for "${name}" (${w * 2} x ${h * 2} pixels): ${about ?? known?.shows}`);
  }
  const inside = src !== null ? `<img src="${src}" alt="" />` : `${icon(page, "image")}<span>${inline(page, about ?? "")}</span><span class="q">${name}, ${across ?? 4}:${down ?? 3}</span>`;
  return `<div class="picture${src !== null ? "" : " empty"}" style="width:${px(w)};height:${px(h)}${named ? `;margin-top:${px(Math.max(0, OVER - (known?.heads?.[0]?.[1] ?? 0) * h))}` : ""}"${timesOf(page).fx(t)}>${inside}${named ? nameTag(page, name, named, w, h) : ""}</div>`;
};
export const image: Block = (page, args, items, t, width) => imageOf(page, args, t, width);
