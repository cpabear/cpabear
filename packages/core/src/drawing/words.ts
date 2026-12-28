/** The blocks that are mostly words: lines of text, lists, the recap, and columns such as cards and buckets. */
import type { Block } from "./blocks.ts";
import { type Item, step, take, takeCue } from "./cues.ts";
import { imageOf } from "./image.ts";
import { icon, numbered, symbol } from "./icons.ts";
import { inline, pair } from "./inline.ts";
import { timesOf } from "./page.ts";
import { inOneSize, logoOf, logoTall, pic, pictureOver } from "./pictures.ts";
import { cells, escape, options, px } from "./text.ts";

export const big: Block = (page, args, items, t) => `<div class="big"${timesOf(page).fx(t)}>${pair(page, args, { bold: false, time: t })}</div>`;
export const text: Block = (page, args, items, t) => `<div class="text"${timesOf(page).fx(t)}>${pair(page, args, { bold: false, time: t })}</div>`;
export const cap: Block = (page, args, items, t) => `<div class="cap"${timesOf(page).fx(t)}>${pair(page, args, { bold: false, time: t })}</div>`;
export const small: Block = (page, args, items, t) => `<div class="sub label"${timesOf(page).fx(t)}>${inline(page, args, t)}</div>`;
export const eq: Block = (page, args, items, t) => {
  const { fx } = timesOf(page), parts = cells(args).map((part) => takeCue(page, part));
  return `<div class="eq">${parts.map(([time, rest], n) => `<span${fx(time ?? t + n * 0.15)}>${pair(page, rest, { bold: false, time: time ?? t })}</span>`).join("")}</div>`;
};
export const note: Block = (page, args, items, t) => {
  const { rest } = take(page, args);
  return `<div class="note"${timesOf(page).fx(t)}>${pair(page, rest, { time: t }).replaceAll('class="sub"', 'class="t2"')}</div>`;
};
/** An icon alone, large. */
export const sign: Block = (page, args, items, t) => `<div style="text-align:center;font-size:4em"${timesOf(page).fx(t, "pop")}>${inline(page, args)}</div>`;

export const list: Block = (page, args, items, t, width) => {
  const { fx, moves } = timesOf(page), kind = /^(ticks|numbers|plain|x)?\s*(tight)?/.exec(args)!;
  const times = step(items, t, 0.15);
  let count = Number(options(args)[0].from ?? 1) - 1;
  if (kind[1] === "numbers") {
    // Set as a table: the number, the line, and, where every line has one and there is room, its second part in a column.
    const columns = width > 1200 && items.every((item) => / ;; /.test(item.rest));
    return `<div class="rows ${columns ? "three" : ""} ${kind[2] ?? ""}">${items.map((item, n) => {
      const [main, ...more] = columns ? item.rest.split(" ;; ") : [item.rest];
      const extra = more.map((part) => { const [time, rest] = takeCue(page, part); return `<span class="q"${time === null ? "" : fx(time)}>${inline(page, rest, time ?? times[n])}</span>`; }).join("");
      return `<div${fx(times[n])}><span class="n">${++count}</span><span>${pair(page, main, { bold: false, time: times[n] })}</span>${extra}</div>`;
    }).join("")}</div>`;
  }
  return `<div class="list ${kind[2] ?? ""}">${items.map((item, n) => {
    const f = item.flags;
    const mark = f.x || f.v || f["!"] ? (f.x ? "x" : f["!"] ? "!" : "v") : kind[1] === "ticks" ? "v" : kind[1] === "x" ? "x" : null;
    const when = f.x ?? f.v ?? f["!"];
    const lead = mark ? `<span class="spot">${moves ? "<i></i>" : ""}${symbol(mark, fx(typeof when === "number" ? when : times[n] + 0.25, "pop"))}</span>` : kind[1] === "plain" ? "" : '<i class="dot"></i>';
    return `<div class="li"${fx(times[n])}>${lead}<div>${pair(page, item.rest, { bold: / ;; /.test(item.rest), time: times[n] })}</div></div>`;
  }).join("")}</div>`;
};

export const recap: Block = (page, args, items, t) => {
  const { fx } = timesOf(page), wide = items.every((item) => cells(item.rest).length < 2);
  const icons = items.map((item) => /^:([a-z][a-z0-9-]+):\s*/.exec(item.rest)), iconed = icons.some(Boolean); // an icon in front of each line, in a column of its own
  if (iconed && !icons.every(Boolean)) page.fail(`${page.id}: give every line of the recap an icon, or none`);
  return `<div class="rows recap${wide ? " wide" : ""}${iconed ? " iconed" : ""}">${items.map((item, n) => {
    const own = icons[n], [label, result] = cells(item.rest.slice(own?.[0].length ?? 0));
    const [time, rest] = takeCue(page, result ?? "");
    return `<div${fx(item.time ?? t + n * 0.12)}>${numbered(page, n, item.time ?? t + n * 0.12)}${own ? icon(page, own[1]) : ""}<span>${pair(page, label, { bold: false })}</span>${wide ? "" : `<span class="res"${time === null && item.time !== null ? "" : fx(time ?? t + 0.4 + n * 0.12, "left")}>${inline(page, rest, time)}</span>`}</div>`;
  }).join("")}</div>`;
};

export const cards: Block = (page, args, items, t) => {
  const { fx, hide, moves } = timesOf(page), times = step(items, t, 0.2);
  // join: what stands between the cards, such as + or =. h: how tall their pictures are. logos: one height for the logos that head them.
  // cut: a picture of scissors, for a company that split. They cut each card but the last off from the next one, at its cue.
  const { join: joint, h, logos, cut } = options(args)[0];
  const pictures = items.some((item) => item.rest.startsWith("!["));
  const { shapes, several, less } = inOneSize(page, items);
  // A card may be headed by a logo in place of a name. They share one line, as tall as the tallest, so the words under them line up.
  const heads = items.map((item) => { const m = /^(?:!\[[\w-]+(?: talk)?\]\s*)?(?:@(\S+)\s+)?\{([a-z][\w-]*)\}\s*(?:;;|$)/.exec(item.rest); if (!m) return null; const logo = logoOf(page, m[2]); return { src: logo.src, tall: Number(logos ?? logoTall(logo, 10500, 36, 66)) }; });
  const line = Math.max(0, ...heads.map((head) => head?.tall ?? 0));
  const tall = Number(h ?? 330), last = items.length - 1;
  if (cut && !pictures) page.fail(`${page.id}: cut= needs a picture on each card`);
  if (cut && items.length > 4) page.fail(`${page.id}: cut= takes two to four cards`);
  const DASHES = `<svg width="3" height="900"><path d="M1.25 0V900" /></svg>`;
  const cutOff = (n: number) => `<div class="cut-off"${hide}${fx(times[n] - 0.2, "cut")}>${moves ? `<i class="dashes">${DASHES}</i>` : ""}<i class="dashes on" aria-hidden="true">${DASHES}</i><i class="rides">${pic(page, cut!)}</i></div>`;
  const headed = (body: string, { src, tall }: { src: string; tall: number }) => {
    const [name, ...rest] = body.split(/\s*;;\s*/), [time] = takeCue(page, name);
    return `<span class="mark" style="--line:${line}px"><img class="company" src="${src}" alt=""${time === null ? "" : fx(time, "fade")} style="--h:${tall.toFixed(1)}px" /></span>${pair(page, ["", ...rest].join(" ;; "))}`;
  };
  return `<div class="cards${joint ? " joined" : ""}${pictures ? " pictures" : ""}${cut ? " cuts" : ""}${pictures && items.length > 4 ? " beside" : ""}"${pictures ? ` style="--tall:${tall}px"` : ""}>${items.map((item, n) => {
    const m = /^(?::([a-z0-9-]+):|!\[([\w-]+)( talk)?\])\s*/.exec(item.rest), head = heads[n];
    const body = m ? item.rest.slice(m[0].length) : item.rest;
    const seen = m?.[2] && !fx(times[n]).includes("data-hide"); // a picture is in full color from the start, and only its words wait
    const top = m?.[2] ? pictureOver(page, m[2], m[3], { time: times[n], spoken: several && item.time != null, tall, less: less(n), green: item.color === "green" }) : m ? `<div class="top${item.color === "green" ? " g" : ""}">${icon(page, m[1])}</div>` : "";
    return `${n && joint ? `<span class="joint"${fx(times[n], "fade")}>${escape(cells(joint)[Math.min(n - 1, cells(joint).length - 1)])}</span>` : ""}<div class="card"${cut ? ` style="--wide:${px(tall * (1 - less(n)) * shapes[n])}"` : ""}${seen ? "" : fx(times[n])}>${top}${seen ? `<div${fx(times[n])}>` : ""}${head ? headed(body, head) : pair(page, body, { time: times[n] })}${seen ? "</div>" : ""}</div>${cut && n < last ? cutOff(n) : ""}`;
  }).join("")}</div>`;
};

export const buckets: Block = (page, args, items, t, width) => {
  const { fx } = timesOf(page), groups: (Item & { inside: Item[] })[] = [];
  for (const item of items) item.depth ? groups.at(-1)!.inside.push(item) : groups.push({ ...item, inside: [] });
  const [o] = options(args);
  const shares = o.widths ? o.widths.split(":").map(Number) : groups.map(() => 1);
  const room = (n: number) => ((width - 132 * (groups.length - 1)) * shares[n]) / shares.reduce((a, b) => a + b, 0); // 132 is the 3em between two
  const pictures = groups.some((group) => group.rest.startsWith("![")), { several, less } = inOneSize(page, groups), tall = Number(o.h ?? 190);
  return `<div class="buckets${pictures ? " pictures" : ""}" style="${pictures ? `--tall:${tall}px;` : ""}grid-template-columns:${o.widths ? o.widths.split(":").map((w) => `${w}fr`).join(" ") : `repeat(${groups.length}, minmax(0, 1fr))`}">${groups.map((group, n) => {
    const start = group.time ?? t + n * 0.12;
    const times = step(group.inside, start + 0.4);
    const [head, name, talks] = /^(?:!\[([\w-]+)( talk)?\]\s*)?/.exec(group.rest)!;
    return `<div class="bucket">${name ? pictureOver(page, name, talks, { time: start, spoken: several && group.time != null, tall, less: less(n) }) : ""}${group.inside.filter((item) => item.rest.startsWith("image ")).map((item) => imageOf(page, item.rest.slice(6), item.time ?? start, room(n))).join("")}<div class="name"${fx(start)}>${pair(page, group.rest.slice(head.length))}</div>${group.inside.map((item, i) => item.rest.startsWith("image ") ? "" : `<div class="in"${fx(times[i])}>${pair(page, item.rest, { bold: / ;; /.test(item.rest), time: times[i] })}</div>`).join("")}</div>`;
  }).join("")}</div>`;
};
