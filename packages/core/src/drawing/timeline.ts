/** The timeline: events on a line, periods as bands over it, and years in its place. */
import type { Block } from "./blocks.ts";
import { band, BODY, type Color, COLORS, EDGE, PALE } from "./colors.ts";
import { type Item, step } from "./cues.ts";
import { inline, pair } from "./inline.ts";
import { type Page, timesOf } from "./page.ts";
import { LINE, linesIn, scaleOf, wideOf } from "./sizes.ts";
import { options, px } from "./text.ts";

interface Placed {
  kind: "year" | "event" | "span";
  row: number;
  color: Color;
  from: number;
  to: number;
  words: string;
}

/** A timeline that runs down the page, for a narrow one: "timeline upright 0..24", with the same lines as any other. Each event
    and each period has its words at the right of the line, one under another in the order they come, so no two can meet. */
const upright = (page: Page, items: Item[], width: number): string => {
  const ROW = LINE + 4, APART = 30, WIDE = 34; // the lines of its words, the room between two events, and how wide a period's band is
  const KEY = 28; // the square before a period's words, in its band's color, so that a reader can tell which band they are about
  const read = items.flatMap((item): Placed[] => {
    const m = new RegExp(`^(span|year)\\s+(?:row=(\\d+)\\s+)?(?:(${COLORS})\\s+)?(-?[\\d.]+)\\.\\.(-?[\\d.]+)\\s*(.*)$`).exec(item.rest.replace(/^(span|year) (.*?) ?(row=\d+)/, "$1 $3 $2"));
    if (m) return [{ kind: m[1] as Placed["kind"], row: Number(m[2] ?? 1), color: (m[3] ?? "gray") as Color, from: +m[4], to: +m[5], words: m[6] }];
    const e = /^(-?[\d.]+)\s*\^?\s*(.*)$/.exec(item.rest);
    return e ? [{ kind: "event", row: 0, color: "gray", from: +e[1], to: +e[1], words: options(e[2])[1] }] : (page.fail(`${page.id}: a timeline event should start with its position: ${item.rest}`), []);
  });
  const rows = Math.max(0, ...read.map((r) => r.row)), line = rows * (WIDE + 14) + 22, left = line + 52;
  // At one time, an event comes before the period that it opens, and a year before both.
  const inset = (r: Placed) => (r.kind === "span" ? KEY + 16 : 0);
  const order = { year: 0, event: 1, span: 2 }, sorted = [...read].sort((a, b) => a.from - b.from || order[a.kind] - order[b.kind]);
  let y = 0;
  const placed = sorted.map((r) => { const at = y, tall = r.words ? Math.max(1, r.words.split(/ ;; /).reduce((n, part) => n + linesIn(part, width - left - inset(r)), 0)) * ROW : 0; y += tall + (r.words ? APART : 0); return { ...r, at, mid: at + ROW / 2 }; });
  const tall = y - APART, events = placed.filter((r) => r.kind === "event");
  /** Where a time is: at its event, or between the two around it, by how far it is from one to the other. */
  const where = (v: number, end: boolean): number => {
    const own = events.find((e) => e.from === v);
    if (own) return own.mid;
    const here = placed.find((r) => r.from === v); // a year begins at the top of its band, and so does a period with no event at its start
    if (here) return here.at;
    const before = placed.filter((r) => r.from < v).at(-1), next = placed.find((r) => r.from > v && r.kind !== "span");
    if (!before) return 0;
    const from = before.mid + ROW * 0.6;
    if (!next) return end ? tall : from;
    return from + (((next.kind === "year" ? next.at : next.mid) - from) * (v - before.from)) / (next.from - before.from);
  };
  const bar = (color: Color, x: number, wide: number, a: number, b: number, edge = true): string => `<div style="left:${px(x)};width:${px(wide)};top:${px(a)};height:${px(Math.max(b - a, 20))};background:${edge ? `linear-gradient(${EDGE[color]}, ${EDGE[color]}) top / 100% ${EDGE.size}px no-repeat, ` : ""}linear-gradient(to bottom, ${BODY[color]}, ${PALE[color]})"></div>`;
  const years = placed.filter((r) => r.kind === "year");
  return `<div class="tl" style="height:${px(tall)};width:${px(width)}">`
    + (years.length ? years.map((r, i) => bar(r.color, line - 20, 44, r.at, years[i + 1] ? years[i + 1].at - 6 : tall)).join("") : `<div class="axis" style="left:${px(line)};right:auto;width:4px;top:0;height:${px(tall)}"></div>`)
    + placed.filter((r) => r.kind === "span").map((r) => bar(r.color, (r.row - 1) * (WIDE + 14), WIDE, where(r.from, false), where(r.to, true))).join("")
    + events.map((r) => `<div class="tick" style="left:${px(years.length ? line - 20 : line - 13)};width:${years.length ? 44 : 30}px;top:${px(r.mid - 2)};height:4px"></div>`).join("")
    + placed.filter((r) => r.kind === "span" && r.words).map((r) => bar(r.color, left, KEY, r.mid - KEY / 2, r.mid + KEY / 2)).join("")
    + placed.filter((r) => r.words).map((r) => `<div class="ev" style="left:${px(left + inset(r))};width:${px(width - left - inset(r))};top:${px(r.at)}">${pair(page, r.words, { bold: r.kind === "event" })}</div>`).join("")
    + `</div>`;
};

const DRIFT = 340; // the width of the light that passes along a period, as in the videos' kit.css
export const timeline: Block = (page, args, items, t, width) => {
  // timeline 0..24, then: - @a 0 Day one ;; Contract signed, - @b span green 3..9 Service, and - @c year gray 0..12 Year 1,
  // which puts a band for the year in place of the line, with its name where it starts
  if (/^upright\b/.test(args)) return upright(page, items, width);
  const { fx, hide, moves } = timesOf(page), [o, words] = options(args);
  const { low, high } = scaleOf(words.split(/\s/)[0]);
  const pad = Number(o.pad ?? 130);
  const at = (v: number) => pad + ((v - low) / (high - low)) * (width - 2 * pad);
  const events = items.filter((i) => !/^(span|year)\b/.test(i.rest)).map((i) => /^(-?[\d.]+)\s*(\^)?\s*(.*)$/.exec(i.rest)).filter((e) => e !== null);
  const near = (up: boolean) => { const xs = events.filter((e) => Boolean(e[2]) === up).map((e) => at(+e[1])).sort((a, b) => a - b); return Math.min(460, ...xs.slice(1).map((x, n) => x - xs[n] - 24)); };
  const own = { up: Number(o.w ?? Math.max(near(true), 200)), down: Number(o.w ?? Math.max(near(false), 200)) };
  const tall = (which: "up" | "down") => Math.max(0, ...events.filter((e) => Boolean(e[2]) === (which === "up")).map((e) => { const [oo, body] = options(e[3]); return linesIn(body, Number(oo.w ?? own[which])) * (LINE + 1); }));
  const lines = { up: Number(o.up ?? tall("up")), down: Number(o.down ?? tall("down")) };
  const spans = items.filter((i) => /^span\b/.test(i.rest)), years = items.filter((i) => /^year\b/.test(i.rest)), YEAR = 54;
  const over = years.length ? YEAR / 2 - 4 + (spans.length ? 10 : 0) : 0, under = years.length ? 12 : 0; // how much further the years reach than the line and its ticks
  const rows = Math.max(0, ...spans.map((s) => Number(options(s.rest)[0].row ?? 1)));
  const bar = 76;
  const clear = 32; // from a label above the axis to the bands, or to the axis
  const axis = lines.up + rows * (bar + 10) + (lines.up ? clear : 16) + 10 + over;
  const times = step(items, t + 0.5, 0.25);
  // The line is light gray, and black reaches each event as the voice does.
  let html = years.length || !moves ? "" : `<div class="axis ahead" style="top:${axis}px"${fx(t, "fade")}></div>`;
  const stops = years.length || !moves ? [] : items.map((item, n) => ({ x: at(Number(/^-?[\d.]+/.exec(item.rest)?.[0] ?? NaN)), t: times[n] })).filter((s) => Number.isFinite(s.x)).sort((a, b) => a.t - b.t || a.x - b.x);
  const last = Math.max(...stops.map((s) => s.x));
  let reach = 0;
  if (!stops.length && !years.length) html += `<div class="axis" style="top:${axis}px"${fx(t, "grow", 0.8)}></div>`;
  for (const s of stops) {
    const to = s.x === last ? width : s.x + 2;
    if (to <= reach) continue;
    html += `<div class="axis"${hide} style="top:${axis}px;left:${px(reach)};right:auto;width:${px(to - reach)}"${fx(Math.max(t, s.t - 0.25), "grow", 0.55)}></div>`;
    reach = to;
  }
  items.forEach((item, n) => {
    if (years.includes(item)) {
      const m = new RegExp(`^year\\s+(?:(${COLORS})\\s+)?(-?[\\d.]+)\\.\\.(-?[\\d.]+)\\s*(.*)$`).exec(item.rest);
      if (!m) return page.fail(`${page.id}: a year should read "year gray 0..12 Year 1": ${item.rest}`);
      const from = +m[2] <= low ? 0 : at(+m[2]), to = +m[3] >= high ? width : at(+m[3]) - 4;
      const color = (m[1] ?? "gray") as Color, ticked = events.some((e) => +e[1] === +m[2]); // a tick marks where it begins, so it needs no line of its own
      const fill = color === "gray" ? "linear-gradient(to right, #e7eaed, #f3f4f6)" : `linear-gradient(to right, ${BODY[color]}, ${PALE[color]})`; // paler than a gray period, which may stand over it
      html = `<div class="span year" style="background:${ticked ? "" : `linear-gradient(${EDGE[color]}, ${EDGE[color]}) left / ${EDGE.size}px 100% no-repeat, `}${fill};left:${px(from)};width:${px(to - from)};top:${axis + 2 - YEAR / 2}px;height:${YEAR}px"${fx(times[n], "grow", 0.7)}><span${fx(times[n] + 0.4, "fade")}>${inline(page, m[4])}</span></div>${html}`;
      return;
    }
    if (spans.includes(item)) {
      const [oo, body] = options(item.rest.replace(/^span\s*/, ""));
      const m = new RegExp(`^(?:(${COLORS})\\s+)?(-?[\\d.]+)\\.\\.(-?[\\d.]+)\\s*(.*)$`).exec(body);
      if (!m) return page.fail(`${page.id}: a span should read "span lemon 3..9 Label": ${item.rest}`);
      const row = Number(oo.row ?? 1), color = (m[1] ?? "gray") as Color;
      const from = at(+m[2]) - EDGE.size / 2, w = at(+m[3]) - at(+m[2]) - 4;
      const drift = moves ? `<i class="drift ${color}"><i data-run="${Math.round(w) + DRIFT}"${hide}${fx(times[n] + 0.4, "pass")}></i></i>` : "";
      html += `<div class="span" style="background:${band(color)};left:${px(from)};width:${px(w)};top:${axis - over - 8 - row * (bar + 10)}px;height:${bar}px"${fx(times[n], "grow", 0.7)}>${drift}<span${fx(times[n] + 0.4, "fade")}>${inline(page, m[4])}</span></div>`;
      return;
    }
    const m = /^(-?[\d.]+)\s*(\^)?\s*(.*)$/.exec(item.rest);
    if (!m) return page.fail(`${page.id}: a timeline event should start with its position: ${item.rest}`);
    const [oo, body] = options(m[3]);
    const x = at(+m[1]);
    let w = Number(oo.w ?? own[m[2] ? "up" : "down"]);
    // Near an end, a label that fits between its tick and the edge still sits under its tick.
    const half = Math.min(x, width - x);
    if (half < w / 2 && Math.max(...body.split(/\s*;;\s*/).map(wideOf)) / 2 + 6 <= half) w = 2 * half;
    const left = Math.min(Math.max(x - w / 2, 0), width - w);
    const align = left === 0 && x < w / 2 - 20 ? "left" : left === width - w && x > left + w / 2 + 20 ? "right" : "center";
    const tick = `style="left:${px(x - 2.5)};${years.length ? `top:${axis + 2 - YEAR / 2}px;height:${YEAR}px` : `top:${axis - 13}px;height:31px`}"`;
    html += `${moves ? `<div class="tick ahead" ${tick}${fx(t, "fade")}></div>` : ""}<div class="tick"${hide} ${tick}${fx(times[n] + 0.1, "fade", 0.3)}></div>`;
    html += `<div class="ev" style="left:${px(left)};width:${w}px;text-align:${align};${m[2] ? `bottom:${lines.down + 41 + under + over + rows * (bar + 10) + clear}px` : `top:${axis + 38 + under}px`}"${fx(times[n])}>${pair(page, body, { time: times[n] })}</div>`;
  });
  return `<div class="tl" style="height:${axis + 41 + under + lines.down}px;width:${px(width)}">${html}</div>`;
};
