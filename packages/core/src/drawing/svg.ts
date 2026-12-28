/**
 * The svg block: a drawing in its own words, with data-at="cue+0.5" and data-fx on its parts, and with tags of its own
 * for what the videos draw often, such as <column>, <road>, <icon>, and <arrow>. Each tag has a function here, with how
 * to write the tag above it.
 *
 * On a page with no voice, every part shows as it is at the end, and data-at may be left out.
 */
import type { Block } from "./blocks.ts";
import { type Color, column, HUES } from "./colors.ts";
import { icon } from "./icons.ts";
import { type Page, timesOf } from "./page.ts";
import type { Point } from "./pen.ts";
import { pictureFile } from "./pictures.ts";
import { APART, TALL, THIN } from "./sizes.ts";
import { stroke } from "./strokes.ts";
import { attributes, options } from "./text.ts";

type Attributes = ReturnType<typeof attributes>;
/** Draws a tag from its attributes. "n" counts the tags of its kind in this place, from 1, for the IDs of its masks and gradients. */
type Tag = (page: Page, a: Attributes, n: number) => string;

const wrong = (page: Page, message: string): string => (page.fail(`${page.id}: ${message}`), "");
/** The attributes of a tag that say when it comes, and how. */
const cuesOf = (a: Attributes): string => Object.entries(a).filter(([k]) => k.startsWith("data-")).map(([k, v]) => ` ${k}="${v}"`).join("");
const numbers = (text: string | undefined): number[] => (text ?? "").split(/[\s,]+/).filter(Boolean).map(Number);
const finite = (...all: number[]): boolean => all.every(Number.isFinite);
/** The size of a tag, which its x, y, width, and height give. */
const boxOf = (a: Attributes, height?: number): [x: number, y: number, w: number, tall: number] => [Number(a.x), Number(a.y), Number(a.width), Number(a.height ?? height)];

// Two tags draw amounts as the other blocks do:
// <bar x="0" y="0" width="600" class="green" />, a bar of fine lines (lines="30" sets how many), and
// <column x="0" y="0" width="230" height="300" class="gray" />, a bar that stands up.
const barTag: Tag = (page, a) => {
  const [x, y, w, tall] = boxOf(a, TALL), color = a.class ?? "gray";
  if (!finite(x, y, w, tall)) return wrong(page, "a bar needs x, y, and width");
  if (!["green", "gray", "dark", "hatch"].includes(color)) return wrong(page, `a bar cannot be "${color}"`);
  const n = Math.max(1, Number(a.lines ?? Math.round((w - THIN) / APART) + 1));
  const at = (i: number) => +(x + THIN / 2 + (n > 1 ? (i * (w - THIN)) / (n - 1) : 0)).toFixed(1);
  return `<g class="lines ${color}"${cuesOf(a)}><path d="${Array.from({ length: n }, (_, i) => `M${at(i)} ${y}v${tall}`).join("")}" /></g>`;
};
const columnTag: Tag = (page, a) => {
  const [x, y, w, tall] = boxOf(a, TALL), color = a.class ?? "gray";
  if (!finite(x, y, w, tall)) return wrong(page, "a column needs x, y, and width, and height");
  if (!["green", "gray", "dark"].includes(color)) return wrong(page, `a column cannot be "${color}"`);
  return `<foreignObject x="${x}" y="${y}" width="${w}" height="${tall}"${cuesOf(a)}><div style="height:calc(100% - 2px);background:${column(color as Color)}"></div></foreignObject>`; // its foot stops just above the line it stands on
};

// <pointer from="1420 20" to="1526 62" class="green" data-at="e3+0.4" bend="-0.3" />, the pen's arrow from some words
// to what they are about, in its color: green, gray, or dark.
const pointerTag: Tag = (page, a) => {
  const { seconds, moves } = timesOf(page), [from, to] = [a.from, a.to].map((point) => (point ?? "").split(/[ ,]+/).map(Number) as Point), color = HUES[(a.class ?? "green") as Color], cue = /^(\w+?)([+-][\d.]+)?$/.exec(a["data-at"] ?? "");
  if ((moves && !cue) || ![from, to].every((point) => point.length === 2 && finite(...point)) || !color) return wrong(page, `a pointer needs from="x y", to="x y", data-at, and green, gray, or dark for its class`);
  return stroke(page, "circle", cue ? seconds(cue[1], cue[2]) : 0, { svg: true, stay: true, shape: "arrow", color, seed: `${page.id}${a.from}`, at: [from, to], bend: Number(a.bend ?? 0.2) });
};

/** Small chevrons that point the way along a line, from places on it. */
const chevrons = (places: number[], y: number, way: number): string => places.map((x) => `M${+(x - way * 3.8).toFixed(1)} ${y - 7}L${+(x + way * 3.8).toFixed(1)} ${y}L${+(x - way * 3.8).toFixed(1)} ${y + 7}`).join("");
/** The places of chevrons between two points, evenly spaced, about 25 px apart. The first and the last are the points themselves. */
const spaced = (from: number, to: number): number[] => {
  const n = Math.round(Math.abs(to - from) / 24.6), step = (to - from) / n;
  return Array.from({ length: n + 1 }, (_, k) => from + step * k);
};
const inRow = (d: string, color: string): string => `<path d="${d}" fill="none" stroke="var(--${color})" stroke-width="2.5" />`;
/** Small chevrons along a curve, about 25 px apart, each turned the way it runs. */
const along = (p: number[]): string => {
  const spot = (t: number) => [0, 1].map((i) => (1 - t) ** 3 * p[i] + 3 * (1 - t) ** 2 * t * p[2 + i] + 3 * (1 - t) * t ** 2 * p[4 + i] + t ** 3 * p[6 + i]);
  const spots = Array.from({ length: 401 }, (_, k) => spot(k / 400)), far = [0];
  spots.slice(1).forEach((q, k) => far.push(far[k] + Math.hypot(q[0] - spots[k][0], q[1] - spots[k][1])));
  const n = Math.round(far[400] / 24.6);
  return Array.from({ length: n + 1 }, (_, k) => {
    const i = Math.min(Math.max(far.findIndex((f) => f >= (far[400] * k) / n - 1e-6), 1), 399), [x, y] = spots[k === 0 ? 0 : k === n ? 400 : i];
    const turn = Math.atan2(spots[i + 1][1] - spots[i - 1][1], spots[i + 1][0] - spots[i - 1][0]);
    const point = (dx: number, dy: number) => `${+(x + dx * Math.cos(turn) - dy * Math.sin(turn)).toFixed(1)} ${+(y + dx * Math.sin(turn) + dy * Math.cos(turn)).toFixed(1)}`;
    return `M${point(-3.8, -7)}L${point(3.8, 0)}L${point(-3.8, 7)}`;
  }).join("");
};

// <road y="80" from="166" to="1514" around="840" data-at="truck" />, chevrons between two places, with room
// around what stands on it (around="840 1200" for two). A darker wave keeps running along it. class="green" draws a
// green one over it at its cue. curve="250 250 360 250 340 110 480 110", in place of y, from, and to, bends it: where
// it starts, the two points that pull it, and where it ends, as in an SVG path's C.
const roadTag: Tag = (page, a, count) => {
  const { moves } = timesOf(page), bend = a.curve?.split(/[\s,]+/).map(Number), [y, from, to] = bend?.length === 8 ? [bend[1], bend[0], bend[6]] : [Number(a.y), Number(a.from), Number(a.to)], green = a.class === "green", cue = /^(\w+)([+-][\d.]+)?$/.exec(a["data-at"] ?? "");
  if (!finite(y, from, to) || (moves && !cue)) return wrong(page, "a road needs y, from, and to, or a curve of eight numbers, and data-at");
  const way = Math.sign(to - from), stands = numbers(a.around);
  const d = bend ? along(bend) : chevrons(spaced(from, to).filter((x) => stands.every((s) => Math.abs(x - s) >= 104)), y, way);
  if (!moves || !cue) return `<g>${inRow(d, green ? "green" : "road")}</g>`;
  const id = `${page.id}-road-${count}`, wide = 420, when = (later: number) => `data-at="${cue[1]}+${+(Number(cue[2] ?? 0) + later).toFixed(2)}"`.replace("+-", "-");
  const ys = bend ? [1, 3, 5, 7].map((i) => bend[i]) : [y], top = Math.min(...ys) - 12, tall = Math.max(...ys) + 12 - top; // a curve may bow past its ends
  const room = `maskUnits="userSpaceOnUse" x="${Math.min(from, to) - 12}" y="${top}" width="${Math.abs(to - from) + 24}" height="${tall}"`;
  const start = way > 0 ? from - wide : from; // the wave starts just before the road and leaves at its end
  return (green
    ? `<mask id="${id}-in" ${room}><path d="${bend ? `M${bend.slice(0, 2).join(" ")}C${bend.slice(2).join(" ")}` : `M${from - way * 12} ${y}H${to + way * 12}`}"${bend ? ` fill="none" stroke-linecap="round"` : ""} stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" ${when(0)} data-fx="draw" data-d="1.1" data-hide="1" /></mask><g mask="url(#${id}-in)">${inRow(d, "green")}</g>`
    : `<g ${when(0)} data-fx="fade">${inRow(d, "road")}</g>`)
    + `<linearGradient id="${id}-soft"><stop offset="0" stop-color="#fff" stop-opacity="0" /><stop offset="0.5" stop-color="#fff" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></linearGradient>`
    + `<mask id="${id}" ${room}><rect x="${start}" y="${top}" width="${wide}" height="${tall}" fill="url(#${id}-soft)" ${when(green ? 1.2 : 0.7)} data-fx="pass" data-run="${to - from + way * wide}" data-hide="1" /></mask><g mask="url(#${id})">${inRow(d, green ? "green-text" : "quiet")}</g>`;
};

// <trail y="268" stops="c1 150, c2 495, c3 840" />, a dot at each stop, joined by small chevrons that point the way.
// All of it is light gray until black runs along it to reach each dot at its cue. (With no voice, a stop may be its place alone.)
const trailTag: Tag = (page, a, count) => {
  const { moves } = timesOf(page), y = Number(a.y), stops = (a.stops ?? "").split(/\s*,\s*/).flatMap((s) => { const m = (moves ? /^(\w+)([+-][\d.]+)?\s+(-?[\d.]+)$/ : /^(?:(\w+)([+-][\d.]+)?\s+)?(-?[\d.]+)$/).exec(s); return m ? [{ cue: m[1], off: Number(m[2] ?? 0), x: Number(m[3]) }] : []; });
  if (!finite(y) || stops.length < 2 || stops.length < (a.stops ?? "").split(",").length) return wrong(page, `a trail needs y, and stops such as "c1 150, c2 495"`);
  type Stop = (typeof stops)[number];
  const when = (s: Stop, later: number) => { const n = +(s.off + later).toFixed(2); return `data-at="${s.cue}${n < 0 ? "" : "+"}${n}"`; }, dot = (s: Stop) => `cx="${s.x}" cy="${a.y}" r="8"`;
  const row = (n: number, color: string) => inRow(chevrons(spaced(stops[n].x, stops[n + 1].x).slice(1, -1), y, Math.sign(stops[n + 1].x - stops[n].x)), color);
  if (!moves) return stops.slice(1).map((s, n) => row(n, "text")).join("") + stops.map((s) => `<circle ${dot(s)} fill="var(--text)" />`).join("");
  return stops.slice(1).map((s, n) => row(n, "ahead")).join("") + stops.map((s) => `<circle ${dot(s)} fill="var(--ahead)" />`).join("")
    + stops.slice(1).map((s, n) => { // the black chevrons show where a white line, drawn along them, has reached
      const id = `${page.id}-trail-${count + n}`, left = Math.min(stops[n].x, s.x);
      return `<mask id="${id}" maskUnits="userSpaceOnUse" x="${left}" y="${y - 12}" width="${Math.abs(s.x - stops[n].x)}" height="24"><path d="M${stops[n].x} ${y}H${s.x}" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" ${when(s, -0.4)} data-fx="draw" data-d="0.7" data-hide="1" /></mask><g mask="url(#${id})">${row(n, "text")}</g>`;
    }).join("")
    + stops.map((s, n) => `<circle ${dot(s)} fill="var(--text)" ${when(s, n ? 0.2 : 0)} data-fx="fade" data-d="0.25" data-hide="1" />`).join("");
};

// <building x="0" y="10" width="700" height="400" green="k2" />, a plain gray shape with a roof and no outline, x its
// left side and y the top of its roof. The roof has the same slope at every width. It turns green at its cue.
const buildingTag: Tag = (page, a) => {
  const [x, y, w, tall] = boxOf(a), { moves } = timesOf(page);
  if (!finite(x, y, w, tall)) return wrong(page, "a building needs x, y, width, and height");
  const eave = +(y + w * 0.12).toFixed(1), shape = `<path d="M${x} ${eave}L${x + w / 2} ${y}L${x + w} ${eave}V${y + tall}H${x}Z"`;
  if (!moves) return `${shape} style="fill:var(--${a.green ? "tint" : "building"})" />`;
  return `<g${a["data-at"] ? ` data-at="${a["data-at"]}" data-fx="fade"` : ""}>${shape} style="fill:var(--building)" />${a.green ? `${shape} style="fill:var(--tint)" data-at="${a.green}" data-fx="fade" data-hide="1" />` : ""}</g>`;
};

// <icon name="truck" x="495" y="168" size="52" />, a lucide icon with its middle at x and its top at y.
const iconTag: Tag = (page, a) => {
  const x = Number(a.x), size = Number(a.size ?? 52);
  if (!finite(x, Number(a.y), size) || !a.name) return wrong(page, "an icon needs name, x, and y");
  const line = size < 62 ? 3.9 : 4.8, tone = a.class ? `;color:${{ green: "var(--green-text)", gray: "#a4abb3" }[a.class]}` : ""; // lines about as thick at every size
  return icon(page, a.name).replace("<svg ", `<svg x="${x - size / 2}" y="${a.y}" width="${size}" height="${size}" style="stroke-width:${+(line * 24 / size).toFixed(2)}${tone}"${a["data-at"] ? ` data-at="${a["data-at"]}"` : ""} `);
};

// <picture name="cafe" x="300" y="420" width="260" height="260" />, a picture that stands on y with its middle at x, as large
// as fits in its width and height.
const pictureTag: Tag = (page, a) => {
  const [x, y, w, tall] = boxOf(a);
  if (!finite(x, y, w, tall) || !a.name) return wrong(page, "a picture needs name, x, y, width, and height");
  const file = pictureFile(page, a.name), cues = cuesOf(a);
  return file ? `<image href="${file}" x="${x - w / 2}" y="${y - tall}" width="${w}" height="${tall}" preserveAspectRatio="xMidYMax meet"${cues} />` : `<g${cues}><rect x="${x - w / 2}" y="${y - tall}" width="${w}" height="${tall}" rx="10" style="fill:var(--track)" />${icon(page, "image").replace("<svg ", `<svg x="${x - 30}" y="${y - tall / 2 - 30}" width="60" height="60" `)}</g>`;
};

// <many name="store" count="60" across="10" x="0" y="0" size="38" step="50" green="3" data-at="e1" />, many of one icon in
// rows, gray, of which the first few (or, as green="4 17 38", those numbers) turn green at the cue. With picture="shop" in place
// of the name, many of one picture: green= gives those their colors, gone= takes them away, from a grid
// in full color, and closed= does too, and then puts a small red sign on each, one after the other.
const manyTag: Tag = (page, a) => {
  const { seconds, moves } = timesOf(page), [x, y, count, across, size] = [Number(a.x), Number(a.y), Number(a.count), Number(a.across), Number(a.size ?? 38)], step = Number(a.step ?? size * 1.3), cue = a["data-at"] ?? "";
  if (!finite(x, y, count, across, size, step) || !(a.name || a.picture) || (moves && !cue)) return wrong(page, `"many" needs name (or picture), count, across, x, y, and data-at`);
  const picked = numbers(a.closed ?? a.gone ?? a.green), on = new Set(picked.length === 1 ? Array.from({ length: picked[0] }, (_, i) => i + 1) : picked);
  const all = Array.from({ length: count }, (_, i) => i + 1), chosen = (n: number) => on.has(n), rest = (n: number) => !on.has(n);
  const left = (n: number) => x + ((n - 1) % across) * step, top = (n: number) => y + Math.floor((n - 1) / across) * step;
  const at = (n: number) => `x="${+left(n).toFixed(1)}" y="${+top(n).toFixed(1)}"`;
  if (a.picture) {
    const file = pictureFile(page, a.picture), draw = (which: (n: number) => boolean) => all.filter(which).map((n) => file ? `<image href="${file}" ${at(n)} width="${size}" height="${size}" />` : `<rect ${at(n)} width="${size}" height="${size}" rx="8" style="fill:var(--track)" />`).join("");
    const gray = ' style="filter:grayscale(1) opacity(0.7)"';
    const mid = (n: number) => `${+(left(n) + size / 2).toFixed(1)} ${+(top(n) + size / 2).toFixed(1)}`, r = +(size * 0.27).toFixed(1), slash = +(r * Math.SQRT1_2).toFixed(1);
    const signs = a.closed ? [...on].map((n, i) => `<g transform="translate(${mid(n)})"><g class="shut" style="stroke-width:${+(size * 0.083).toFixed(1)}"${moves ? ` data-t="${(seconds(cue) + 0.5 + i * 0.25).toFixed(3)}" data-fx="pop" data-hide="1"` : ""}><circle r="${r}" /><path d="M-${slash} -${slash}L${slash} ${slash}" /></g></g>`).join("") : "";
    if (a.gone ?? a.closed) return `<g>${draw(rest)}</g><g style="filter:grayscale(1) opacity(0.35)">${draw(chosen)}</g>${moves ? `<g data-out="${seconds(cue).toFixed(3)}" data-outd="0.6">${draw(chosen)}</g>` : ""}${signs}`;
    return `<g${gray}>${draw(rest)}</g>${moves ? `<g${gray}>${draw(chosen)}</g>` : ""}<g data-at="${cue}" data-fx="fade" data-hide="1">${draw(chosen)}</g>`;
  }
  const one = (n: number, color: string) => icon(page, a.name!).replace("<svg ", `<svg ${at(n)} width="${size}" height="${size}" style="stroke-width:${+(60 / size).toFixed(2)};color:${color}" `);
  return `<g>${all.filter((n) => moves || rest(n)).map((n) => one(n, "#a4abb3")).join("")}</g>${on.size ? `<g data-at="${cue}" data-fx="fade" data-hide="1">${all.filter(chosen).map((n) => one(n, "var(--green)")).join("")}</g>` : ""}`;
};

// <arrow x="150" y="26" width="1418" class="green" data-at="fwd" text="Tracing goes forward" />, a band shaped like an
// arrow, which grows from its start to its tip at its cue. way="back" points it to the left, and x is its left end.
// size="44" sets the size of its words, and what follows ;; in them is in regular weight.
const arrowTag: Tag = (page, a, count) => {
  const { moves } = timesOf(page), [x, y, w, tall] = boxOf(a, 82), color = a.class ?? "gray", back = a.way === "back", waits = /!$/.test(a["data-at"] ?? ""); // data-at="cue!" keeps it out of sight until its turn
  if (!finite(x, y, w, tall) || (moves && !a["data-at"])) return wrong(page, "an arrow needs x, y, width, and data-at");
  if (!["green", "gray"].includes(color)) return wrong(page, `an arrow cannot be "${color}"`);
  const id = `${page.id}-arrow-${count}`, tip = tall * 0.46, line = 5.5;
  // From the start (0) to the tip (w), drawn to the right; for the other way, each x is measured from the right end.
  const X = (at: number) => +(back ? x + w - at : x + at).toFixed(1), points = (list: number[][]) => `M${list.map(([at, down]) => `${X(at)} ${+(y + down).toFixed(1)}`).join("L")}Z`;
  const head = (at: number) => [[at - tip, 0], [at, tall / 2], [at - tip, tall]], hollow = (at: number) => head(at).reverse();
  const glow = tall * 3.4; // a chevron of deeper color, with a long tail, which passes along the arrow
  const type = Number(a.size ?? 36), pad = type > 40 ? 40 : 28, words = (more: string) => (a.text ? `<text x="${X(pad)}" y="${+(y + tall / 2 + type * 0.36).toFixed(1)}" text-anchor="${back ? "end" : "start"}" font-weight="500"${a.size ? ` style="font-size:${type}px"` : ""}${more}>${a.text.replace(/\s*;;\s*(.*)/, '<tspan dx="36" font-weight="400">$1</tspan>')}${a.date ? `<tspan dx="30"${more ? "" : ` style="fill:var(--on-tint)"`}>${a.date}</tspan>` : ""}</text>` : "");
  const whole = points([[0, 0], ...head(w), [0, tall]]), edge = points([...head(w), ...hollow(w - line)]);
  const ends = `x1="${back ? 1 : 0}" x2="${back ? 0 : 1}"`; // of a gradient, from the arrow's start to its tip
  const filled = `<linearGradient id="${id}-fill" ${ends}><stop offset="0" class="arrow ${color}" stop-opacity="0.3" /><stop offset="1" class="arrow ${color}" /></linearGradient>`;
  const shape = `<path d="${whole}" fill="url(#${id}-fill)" />${a.tip === "plain" ? "" : `<path d="${edge}" fill="var(--${color === "green" ? "green" : "text"})" />`}`;
  if (!moves) return `<g><defs>${filled}</defs>${shape}${words("")}</g>`;
  // Until its turn an arrow is light gray, like the line of a trail.
  return `${waits ? "" : `<g class="unlit"><linearGradient id="${id}-gray" ${ends}><stop offset="0" class="arrow ahead" stop-opacity="0.35" /><stop offset="1" class="arrow ahead" /></linearGradient><path d="${whole}" fill="url(#${id}-gray)" />${a.tip === "plain" ? "" : `<path d="${edge}" fill="#c3c8ce" />`}${words(' class="ax"')}</g>`}<g data-at="${a["data-at"]}" data-fx="flow" data-d="1.1" data-run="${back ? -w : w}">
        <defs>${filled}
        <linearGradient id="${id}-glow" ${ends}><stop offset="0" class="glow ${color}" stop-opacity="0" /><stop offset="1" class="glow ${color}" stop-opacity="0.36" /></linearGradient>
        <clipPath id="${id}-room"><rect x="${x}" y="${y}" width="${w}" height="${tall}" /></clipPath><clipPath id="${id}-shape"><path d="${whole}" /></clipPath></defs>
        <g clip-path="url(#${id}-room)"><g class="runs">${shape}</g></g>
        <g clip-path="url(#${id}-shape)"><path class="glows" opacity="0" d="${points([...head(0), ...hollow(-glow)])}" fill="url(#${id}-glow)" /></g>
        ${words("")}</g>`;
};

/** The tags, in the order they are drawn. A trail takes an ID for each stretch between two of its stops. */
const TAGS: [name: string, draw: Tag, ids?: (a: Attributes) => number][] = [
  ["pointer", pointerTag], ["bar", barTag], ["column", columnTag], ["road", roadTag], ["trail", trailTag, (a) => (a.stops ?? "").split(",").length - 1],
  ["building", buildingTag], ["icon", iconTag], ["picture", pictureTag], ["many", manyTag], ["arrow", arrowTag],
];

/** How many tags of a kind each place on a page has. Two drawings in one scene of a video share its ID, so the second
    counts on from the first: with an ID twice on the page, its road or arrow would lose its color as the first is put away. */
const counted = new WeakMap<Page, Map<string, number>>();

export const svg: Block = (page, args, items, t, width, raw) => {
  const { seconds, moves } = timesOf(page);
  // <text ring="cue">, <text hl="cue">, and <text line="cue"> mark a figure, mark words, and draw a line under them.
  let drawing = raw.replace(/<text\b([^>]*?) (ring|hl|line)="([a-z]\w*)([+-][\d.]+)?(?:=([a-z]+))?(\*)?"/gi, (_, attrs: string, how: "ring" | "hl" | "line", cue: string, offset?: string, style?: string, stay?: string) => `${stroke(page, style ?? { ring: "circle", hl: "highlight", line: "line" }[how], seconds(cue, offset), { svg: true, stay: Boolean(stay) || how === "line" })}<text${attrs}`);
  const counts = counted.get(page) ?? new Map<string, number>();
  counted.set(page, counts);
  for (const [name, draw, ids = () => 1] of TAGS) {
    const kind = `${page.id} ${name}`;
    let next = counts.get(kind) ?? 1;
    drawing = drawing.replace(new RegExp(`<${name}\\b([^>]*?)/>`, "g"), (_, attrs: string) => { const a = attributes(attrs), drawn = draw(page, a, next); if (drawn) next += ids(a); return drawn; });
    counts.set(kind, next);
  }
  // <wave y="355" data-at="r1" />, the short wave between two parts of a drawing, at the size it has between two blocks
  drawing = drawing.replace(/<wave y="(\d+)" ([^>]*?)\/>/g, (_, y: string, attrs: string) => `<g ${attrs} data-fx="fade"><path aria-hidden="true" transform="translate(0 ${+y - 9}) scale(2.237)" d="M1 4q3.83-6.5 7.667 0${"t7.667 0".repeat(9)}" style="fill:none;stroke:#bcc2c9;stroke-width:1.5;stroke-linecap:round" /></g>`);
  if (moves) {
    // A marker says where to look, so it waits for its cue, where the rest of a drawing shows in gray until then.
    drawing = drawing.replace(/<rect (?=[^>]*data-at)(?=[^>]*var\(--marker\))(?![^>]*data-hide)/g, '<rect data-hide="1" ')
      .replace(/data-at="(\w+)(!?)([+-][\d.]+)?"/g, (_, cue: string, hide: string, off?: string) => `data-t="${seconds(cue, off).toFixed(3)}"${hide ? ' data-hide="1"' : ""}`);
    for (const [, cue] of drawing.matchAll(/data-at="([^"]*)"/g)) page.fail(`${page.id}: a drawing cannot use the cue "${cue}"`);
  } else drawing = drawing.replace(/ data-fx="ink"/g, ' style="fill:var(--text)"').replace(/\s+data-(?:at|t|fx|d|hide|out|outd|run)="[^"]*"/g, "");
  const [o] = options(args), h = Number(o.h ?? 600), across = Number(o.w ?? width);
  return `<svg class="line" viewBox="0 0 ${o.w ?? width} ${h}" width="${width}" height="${h * (width / across)}">${drawing.replace(/(<text[^>]*class=")(?=ax[^>]*>[^<]*(?:[a-z]-[a-z]|\d-\d))/gi, "$1w ")}</svg>`;
};
