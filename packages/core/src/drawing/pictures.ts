/** Pictures that go with words or stand over a column, and companies' logos. The page finds the files (see Page in page.ts). */
import { icon } from "./icons.ts";
import { type Page, timesOf } from "./page.ts";
import { px } from "./text.ts";

/** A picture's address, or null with a note that it is still to come. */
export const pictureFile = (page: Page, id: string): string | null => {
  const { src, about } = page.picture(id);
  if (src !== null) return src;
  if (!about) page.fail(`there is no picture "${id}" in the folder or in videos/pictures, and pictures.json does not say what it shows`);
  page.note(`no picture yet for "${id}": ${about?.shows ?? ""}`);
  return null;
};
/** "less" is how much shorter than its room it is, as a share. */
export const pic = (page: Page, id: string, less = 0): string => { const file = pictureFile(page, id); return file ? `<img class="pic" src="${file}" alt=""${less ? ` style="--less:${less.toFixed(3)}"` : ""} />` : `<span class="pic empty">${icon(page, "image")}</span>`; };

/** Small speech bubbles over the heads in a picture, which pictures.json places: "heads": [[0.15, 0.1], ...], each from the left and the top, in the order they speak. */
const talk = (page: Page, id: string, tall: number, time: number): string => {
  const { about, shape } = page.picture(id), heads = about?.heads, { fx, hide } = timesOf(page);
  if (!heads) return page.fail(`"${id}" cannot talk: pictures.json does not say where its heads are`), "";
  const bubble = (n: number) => `<svg class="bubble${n ? "" : " first"}" width="62" height="52" viewBox="0 0 62 52"><path d="M20 1h22a19 19 0 0 1 0 38H36L31 49 26 39H20a19 19 0 0 1 0-38z" />${[19, 31, 43].map((x) => `<circle cx="${x}" cy="20" r="4" />`).join("")}</svg>`;
  return `<i class="talk"${hide} style="width:${px(tall * shape)};height:${px(tall)}"${fx(time, "talk")}>${heads.map(([x, y], n) => `<i style="left:${x * 100}%;top:${y * 100}%">${bubble(n)}</i>`).join("")}</i>`;
};

/** Pictures side by side, one over each column. At one height, a wide picture looks far bigger than a narrow one beside it. So the
    narrowest gets the whole height, and the others as much less as gives them all about the same area. */
export const inOneSize = (page: Page, items: { rest: string }[]): { shapes: number[]; several: boolean; less: (n: number) => number } => {
  const shapes = items.map((item) => { const name = /^!\[([\w-]+)(?: talk)?\]/.exec(item.rest)?.[1]; return name ? page.picture(name).shape : Infinity; });
  return { shapes, several: shapes.filter(Number.isFinite).length > 1, less: (n) => 1 - Math.max(0.65, Math.sqrt(Math.min(...shapes) / shapes[n])) };
};
/** A picture over its column. One of several makes a small jump as the voice comes to its column, and has a pale circle behind it while the voice is there. */
export const pictureOver = (page: Page, id: string, talks: string | undefined, { time, spoken, tall, less, green = false }: { time: number; spoken: boolean; tall: number; less: number; green?: boolean }): string => {
  const { fx, hide } = timesOf(page);
  return `<div class="top${green ? " g" : ""}"${spoken ? `${hide}${fx(time, "hop")}` : ""}>${spoken ? `<i class="halo"${hide} data-shape="${page.picture(id).shape.toFixed(3)}"${fx(time, "halo")}></i>` : ""}${pic(page, id, less)}${talks ? talk(page, id, tall * (1 - less), time) : ""}</div>`;
};

/** Logos that are nothing but heavy letters, as tall as the logo itself: at the size of the others, they look far bigger. */
const HEAVY: Record<string, number | undefined> = { "3m": 0.72, asda: 0.7, gillette: 0.8, ibm: 0.76, netflix: 0.82, "papa-johns": 0.85, peloton: 0.82, samsung: 0.82, skechers: 0.76, wrigley: 0.82 };
/** Logos with a second, smaller line under the name: how much of the logo's height is below the foot of the name. A logo beside
    one of these moves up until their names stand on one line. */
const UNDER: Record<string, number | undefined> = { softbank: 0.39 };
/** A company's logo, by its name: its address, how wide it is for its height, and what its size and its place have to allow for. */
export const logoOf = (page: Page, name: string): { src: string; shape: number; less: number; under: number } => {
  const logo = page.logo(name);
  if (!logo) return page.fail(`${page.id}: there is no logo "${name}" in videos/logos`), { src: "", shape: 1, less: 1, under: 0 };
  return { ...logo, less: HEAVY[name] ?? 1, under: UNDER[name] ?? 0 };
};
/** How tall a logo is, so that a long one and a square one take about the same room: between a low and a high, for an area. */
export const logoTall = ({ shape, less }: { shape: number; less: number }, area: number, low: number, high: number): number => less * Math.min(high, Math.max(low, Math.sqrt(area / shape)));
