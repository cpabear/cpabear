/** The chart: lines, areas, dots, and dashed lines on two axes, their labels, and the pen's notes on them. */
import type { Block } from "./blocks.ts";
import { COLORS, type Color, FILLS, HUES } from "./colors.ts";
import { type Flags, step } from "./cues.ts";
import { timesOf } from "./page.ts";
import type { Point } from "./pen.ts";
import { LINE, scaleOf, wideOf } from "./sizes.ts";
import { type How, type Shape, stroke, type Stroke } from "./strokes.ts";
import { escape, money, options } from "./text.ts";

export const chart: Block = (page, args, items, t, width) => {
  // chart h=560 x=0..24 y=0..1800:600 $ xt="0 Day one, 12 Month 12, 24 Month 24"
  const { fx, after } = timesOf(page), [o, words] = options(args);
  if (!o.x || !o.y) return page.fail(`${page.id}: a chart needs x and y, such as x=0..24 y=0..1800:600`), "";
  const sign = words.includes("$") ? "$" : "";
  const H = Number(o.h ?? 580);
  const X = scaleOf(o.x), Y = scaleOf(o.y);
  const ticks = o.xt ? o.xt.split(/,\s*/).map((s): [number, string] => [Number(/^[\d.]+/.exec(s)![0]), s.replace(/^[\d.]+\s*/, "")]) : [];
  const ending = items.filter((i) => /^(\w+ )?(line|hline|dot)/.test(i.rest) && / ;; /.test(i.rest) && !/\bat=/.test(i.rest)).flatMap((i) => i.rest.split(" ;; ")[1].split(" // "));
  const right = Number(o.right ?? (ending.length ? Math.max(...ending.map(wideOf)) + 40 : ticks.length ? wideOf(ticks.at(-1)![1]) / 2 + 10 : 20));
  const leftPad = Number(o.left ?? Math.max(...[Y.low, Y.high].map((v) => wideOf(money(v, sign)))) + 40);
  const x = (v: number) => leftPad + ((v - X.low) / (X.high - X.low)) * (width - leftPad - right);
  const y = (v: number) => 16 + ((Y.high - v) / (Y.high - Y.low)) * (H - 100);
  let html = "";
  for (let v = Y.low; v <= Y.high + 1e-6; v += Y.by) html += `<path class="gr" d="M${x(X.low)} ${y(v)}H${x(X.high)}" /><text class="ax" x="${leftPad - 18}" y="${y(v) + 15}" text-anchor="end">${money(Math.round(v * 100) / 100, sign)}${words.includes("%") ? "%" : ""}</text>`;
  ticks.forEach(([v, label], n) => {
    const half = wideOf(label) / 2; // a label stands centered under its place, unless it would stick out past an end of the axis
    html += `<text class="ax" x="${x(v)}" y="${H - 18}" text-anchor="${n === 0 && x(v) - half < x(X.low) ? "start" : n === ticks.length - 1 && x(v) + half > Math.max(width, x(X.high)) ? "end" : "middle"}">${escape(label)}</text>`;
  });
  html = `<g${fx(t, "fade")}>${html}</g>`;
  const painted = items.some((i) => /^area\b/.test(i.rest)); // where a label may sit on a color
  const drawn = items.flatMap((i) => /\bline\s/.exec(i.rest.split(" ;; ")[0]) ? [[...i.rest.split(" ;; ")[0].matchAll(/(?<![\w=.,-])(-?[\d.]+),(-?[\d.]+)/g)].map((m): Point => [x(+m[1]), y(+m[2])])] : []);
  // How far to move a label placed with at=, so that its words and the lines have 12 px between them
  const nudge = (left: number, base: number, rows: string[], dash: number) => {
    const wide = dash + Math.max(...rows.map(wideOf)), low = /[gjpqy,;()$]/.test(rows.at(-1)!) ? 8 : 0, end = base + (rows.length - 1) * LINE;
    const clear = (by: number) => drawn.every((line) => line.slice(1).every((b, i) => {
      const a = line[i], steps = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4);
      for (let k = 0; k <= steps; k++) {
        const px = a[0] + ((b[0] - a[0]) * k) / (steps || 1), py = a[1] + ((b[1] - a[1]) * k) / (steps || 1);
        if (Math.hypot(Math.max(left - px, 0, px - left - wide), Math.max(base - 27 + by - py, 0, py - end - low - by)) < 16) return false;
      }
      return true;
    }));
    return [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((k) => (k ? [-k * 4, k * 4] : [0])).find(clear) ?? 0;
  };
  // From the words of a line's label, which stand in a box, to its line: from the middle of one side to the closest point of the
  // line, or to the point that to= names, by the shortest way that crosses no other line. Null where there is no room for an arrow.
  const pointing = ([left, top, right, bottom]: number[], own: Point[], to?: string) => {
    const cross = (p: Point, q: Point, a: Point, b: Point) => { const side = (u: Point, v: Point, w: Point) => Math.sign((v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])); return side(p, q, a) !== side(p, q, b) && side(a, b, p) !== side(a, b, q); };
    const spots = own.slice(1).flatMap((b, i) => { const a = own[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) || 1; return Array.from({ length: n + 1 }, (_, k): Point => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); });
    const aims = to === undefined ? spots : [spots.reduce((best, s) => (Math.abs(s[0] - x(+to)) < Math.abs(best[0] - x(+to)) ? s : best))];
    const ways = [[(left + right) / 2, top - 12, 0, -1], [(left + right) / 2, bottom + 12, 0, 1], [left - 14, (top + bottom) / 2, -1, 0], [right + 14, (top + bottom) / 2, 1, 0]].flatMap(([a, b, outX, outY]) => aims.map((aim) => {
      const from: Point = [a, b], far = Math.hypot(aim[0] - a, aim[1] - b), out = ((aim[0] - a) * outX + (aim[1] - b) * outY) / far;
      return { from, aim, far, ok: far >= 66 && out > 0.5 && !drawn.some((line) => line.slice(1).some((q, i) => !(own.some((s) => s[0] === q[0] && s[1] === q[1]) && own.some((s) => s[0] === line[i][0] && s[1] === line[i][1])) && cross([a, b], aim, line[i], q))) };
    })).filter((w) => w.ok);
    return ways.length ? ways.reduce((best, w) => (w.far < best.far ? w : best)) : null;
  };
  const times = step(items, t + 0.4, 0.5);
  // (ring@cue), (hl@cue), and (line@cue) put a circle, a highlight, or a line on a label's words.
  const marked = (flags: Flags, i: number) => (i ? "" : [["ring", "circle"], ["hl", "highlight"], ["line", "line"]].map(([flag, style]) => { const when = flags[flag]; return typeof when === "number" ? stroke(page, String(flags[`${flag}Style`] ?? style), when, { svg: true }) : ""; }).join(""));
  items.forEach((item, n) => {
    const [spec, text] = item.rest.split(/\s*;;\s*/) as [string, string?];
    const [oo, body] = options(spec);
    // The pen's notes on a chart: a ring around a point or a date, an arrow from words to a point, a measure between two points, and words alone.
    const noted = /^(ring|arrow|span|note)\s+(.*)$/.exec(body);
    if (noted) {
      const time = times[n], seed = `${page.id}${n}`, ends = [...noted[2].matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m): Point => [x(+m[1]) + Number(oo.dx ?? 0), y(+m[2]) + Number(oo.dy ?? 0)]);
      const draws = (shape: Shape, how: How & Pick<Stroke, "at">) => stroke(page, "circle", time, { svg: true, stay: shape === "arrow", seed, shape, ...how });
      // "date 8" is the label on the axis at 8
      const date = /(?:^| )date (-?[\d.]+)$/.exec(noted[2]), label = date && ticks.find(([v]) => v === +date[1])?.[1];
      if (date && !label) return page.fail(`${page.id}: the chart has no date at ${date[1]} for the pen`);
      let place = ends[0], anchor = oo.anchor ?? "start", late = 0;
      if (noted[1] === "ring") {
        const w = Number(oo.w ?? (date ? wideOf(label!) : 70)), h = Number(oo.h ?? (date ? 40 : 56)), [cx, cy] = date ? [x(+date[1]), H - 30] : ends[0];
        html += draws("circle", { at: [{ x: cx - w / 2, y: cy - h / 2, w, h }], padX: date ? 26 : 12 });
        if (text) place = [cx + w / 2 + 34, cy + 13];
      } else if (noted[1] === "arrow") {
        // Its words stand where it starts. It is aimed at the middle of its target, a point or a date, and stops just short of it.
        const from = ends[0], to: Point | undefined = date ? [x(+date[1]), H - 30] : ends[1];
        if (!from || !to) return page.fail(`${page.id}: an arrow needs two points, or a point and a date: ${item.rest}`);
        const left = to[0] < from[0], gap = Number(oo.gap ?? 16), w = (date ? wideOf(label!) : 0) + gap * 2, h = (date ? 34 : 0) + gap * 2;
        html += draws("arrow", { at: [from, to], bend: Number(oo.bend ?? (left ? 0.16 : -0.16)), ...(gap ? { stop: { x: to[0] - w / 2, y: to[1] - h / 2, w, h } } : {}) });
        anchor = oo.anchor ?? (left ? "start" : "end");
        place = [from[0] + (anchor === "start" ? 14 : -14), from[1] + 13];
        if (oo.over) [anchor, place] = ["middle", [from[0], from[1] - 20 - ((text ?? "").split(" // ").length - 1) * LINE]]; // the words stand over the start of an arrow that points down
      } else if (noted[1] === "span") {
        html += draws("arrow", { at: ends, bend: 0, both: true });
        anchor = oo.anchor ?? "end"; late = 0.2;
        place = [(ends[0][0] + ends[1][0]) / 2 + (anchor === "start" ? 24 : -24), (ends[0][1] + ends[1][1]) / 2 + 13];
      }
      if (text) html += `<g${fx(after(time, late), "fade")}>${text.split(" // ").map((line, i) => `${marked(item.flags, i)}<text x="${place[0]}" y="${place[1] + i * LINE}" text-anchor="${anchor}" font-weight="500"${item.flags.hl ? "" : ' class="clear"'}>${escape(line)}</text>`).join("")}</g>`;
      return;
    }
    const kind = /^(line|area|dot|hline|vline)\s*/.exec(body);
    if (!kind) return page.fail(`${page.id}: a chart item should be a line, area, dot, hline, or vline, or one of the pen's (ring, arrow, span, note): ${item.rest}`);
    const m = new RegExp(`^(${COLORS})\\s+`).exec(body.slice(kind[0].length));
    const hue = (m?.[1] ?? item.color ?? "green") as Color;
    const tail = body.slice(kind[0].length + (m?.[0].length ?? 0)).trim();
    const points = tail.split(/\s+/).map((p) => p.split(",").map(Number));
    const time = times[n];
    const path = points.map(([a, b], i) => `${i ? "L" : "M"}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join("");
    const duration = Number(oo.dur ?? 1.6);
    let at = oo.at?.split(",").map(Number);
    let anchor = "start", dx = 0, dy = 15, later = 0.3;
    if (kind[1] === "line") {
      html += `<path d="${path}" fill="none" stroke="${HUES[hue]}" stroke-width="8" stroke-linejoin="round" stroke-linecap="${oo.dash ? "butt" : "round"}" pathLength="1000" ${oo.dash ? `stroke-dasharray="${oo.dash === "1" ? "14 10" : oo.dash}"${fx(time, "fade")}` : `style="stroke-dasharray:1000 1000"${fx(time, "draw", duration)}`} />`;
      at ??= points.at(-1)!; if (!oo.at) dx = 20;
      later = Math.max(duration - 0.4, 0.3);
    } else if (kind[1] === "area") {
      html = `<path d="${path}Z" fill="${FILLS[hue]}"${fx(time, "fade", 0.7)} />${html}`;
      at ??= [points.reduce((s, p) => s + p[0], 0) / points.length, (Math.floor((points.reduce((s, p) => s + p[1], 0) / points.length - Y.low) / Y.by) + 0.5) * Y.by + Y.low]; dy = 13; // between two gridlines
      anchor = oo.at ? "start" : "middle";
    } else if (kind[1] === "dot") {
      html += `<circle cx="${x(points[0][0])}" cy="${y(points[0][1])}" r="13" fill="${HUES[hue]}" stroke="#ffffff" stroke-width="4"${fx(time, "fade")} />`;
      at ??= points[0]; if (!oo.at) { dx = 24; dy = -20; }
    } else if (kind[1] === "hline") {
      html += `<path d="M${x(X.low)} ${y(points[0][0])}H${x(X.high)}" stroke="${HUES[hue]}" stroke-width="5" stroke-dasharray="16 12"${fx(time, "fade")} />`;
      at ??= [X.high, points[0][0]]; if (!oo.at) dx = 20;
    } else {
      html += `<path d="M${x(points[0][0])} ${y(Y.high)}V${y(Y.low)}" stroke="${HUES[hue]}" stroke-width="5" stroke-dasharray="16 12"${fx(time, "fade")} />`;
      at ??= [points[0][0], Y.high]; if (!oo.at) { dx = 16; dy = 30; }
    }
    if (!text) return;
    const rows = text.split(" // "), by = oo.at && kind[1] !== "area" ? nudge(x(at[0]) + dx, y(at[1]) + dy, rows, 0) : 0;
    // A line's label placed with at= has an arrow to its line, in the line's color. Where a chart has more than one line and no room for it, a small square of that color goes before the label.
    let key = 0;
    if (oo.at && kind[1] === "line") {
      const left = x(at[0]) + dx, base = y(at[1]) + dy + by, way = pointing([left, base - 27, left + Math.max(...rows.map(wideOf)), base + (rows.length - 1) * LINE + 4], points.map((p): Point => [x(p[0]), y(p[1])]), oo.to);
      if (way) html += stroke(page, "circle", after(time, later), { svg: true, stay: true, seed: `${page.id}${n}`, shape: "arrow", color: HUES[hue], at: [way.from, way.aim], bend: Number(oo.bend ?? (way.aim[0] < way.from[0] ? 0.16 : -0.16)), stop: { x: way.aim[0] - 16, y: way.aim[1] - 16, w: 32, h: 32 } });
      else if (oo.to) page.fail(`${page.id}: the label "${text}" has no clear way to its line at ${oo.to}`);
      else if (drawn.length > 1) key = 34;
    }
    html += `<g${fx(after(time, later), "fade")}>${key ? `<rect x="${x(at[0]) + dx - key}" y="${y(at[1]) + dy + by - 23}" width="20" height="20" rx="4" fill="${HUES[hue]}" />` : ""}${rows.map((line, i) => `${marked(item.flags, i)}<text x="${x(at[0]) + dx}" y="${y(at[1]) + dy + by + i * LINE}" text-anchor="${anchor}" font-weight="500"${kind[1] === "area" || painted || item.flags.hl ? "" : ' class="clear"'}>${escape(line)}</text>`).join("")}</g>`;
  });
  return `<svg class="line" viewBox="0 0 ${width} ${H}" width="${width}" height="${H}">${html}</svg>`;
};
