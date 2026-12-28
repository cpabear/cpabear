/* The pen that shows where to look: a circle around a figure, a line under words, an arrow to a point on a chart.

   Each stroke is a run of short pieces, a little uneven in its path and its weight, as a felt-tip pen is.
   kit.js shows them one after another, so the stroke is drawn as the voice says the words. The same words at the
   same place always give the same stroke. */
export type Point = [number, number];
export interface Box { x: number; y: number; w: number; h: number }
interface Look { weight?: number; seed?: string }
interface ArrowLook extends Look { bend?: number; both?: boolean; head?: number; stop?: Box | null }

const random = (seed: string) => {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5; let t = Math.imul(h ^ (h >>> 13), 3266489909); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
};
const round = (n: number) => Math.round(n * 10) / 10;
/** Pieces along points, thin where the pen lands and lifts. */
const pieces = (points: Point[], weight: number, wave = 0) => points.slice(1).map(([x, y], i) => {
  const [a, b] = points[i], u = (i + 0.5) / (points.length - 1), press = Math.min(1, 0.55 + u * 5, 0.5 + (1 - u) * 4);
  return `<path d="M${round(a)} ${round(b)}L${round(x)} ${round(y)}" stroke-width="${round(weight * press * (1 + 0.14 * Math.sin(u * 7 + wave)))}"/>`;
}).join("");

/** Around a box: a little more than one turn, whose ends pass each other at the top left. */
export function circle({ x, y, w, h }: Box, { weight = 5, seed = "", padX = 27, padY = 11 }: Look & { padX?: number; padY?: number } = {}): string {
  const r = random(`${seed}${round(w)}`), cx = x + w / 2, cy = y + h / 2, a = w / 2 + padX, b = h / 2 + padY;
  const from = -2.35 - r() * 0.25, turn = Math.PI * 2 + 0.42 + r() * 0.2, tilt = -0.012 - r() * 0.014, [p, q] = [r() * 6, r() * 6], points: Point[] = [];
  const square = w > h * 2.2 ? 2.7 : 2.2; // a wide box gets flatter sides, so that the corners of its words stay inside
  const count = Math.max(44, Math.round((a + b) / 7));
  for (let i = 0; i <= count; i++) {
    const u = i / count, t = from + turn * u, c = Math.cos(t), s = Math.sin(t);
    const k = (1 + 0.018 * Math.sin(t + p) + 0.014 * Math.sin(2 * t + q)) * (1.035 - 0.06 * u) / (Math.abs(c) ** square + Math.abs(s) ** square) ** (1 / square);
    const dx = a * c * k, dy = b * s * k * (1 + 0.1 * (0.5 - u));
    points.push([cx + dx - dy * tilt, cy + dy + dx * tilt]);
  }
  return pieces(points, weight, p);
}

/** Under a box, a little past both of its ends. */
export function underline({ x, y, w, h }: Box, { weight = 5, seed = "", gap = 3 }: Look & { gap?: number } = {}): string {
  const r = random(`${seed}${round(w)}`), from = [x - 5 - r() * 4, y + h + gap + 1 + r() * 2], to = [x + w + 7 + r() * 5, y + h + gap - 2 - r() * 2], sag = 2 + r() * 2.5, p = r() * 6;
  const count = Math.max(16, Math.round(w / 14)), points: Point[] = [];
  for (let i = 0; i <= count; i++) { const u = i / count; points.push([from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u + sag * Math.sin(Math.PI * u) + 0.8 * Math.sin(u * 9 + p)]); }
  return pieces(points, weight, p);
}

/** Over a box, as a highlighter is drawn across words: slanted ends and edges that are not quite straight. */
export function highlight({ x, y, w, h }: Box, { seed = "", padX = 6, top = 0.1, foot = 0.06 }: { seed?: string; padX?: number; top?: number; foot?: number } = {}): string {
  const r = random(`${seed}${round(w)}`), [p, q] = [r() * 6, r() * 6], left = x - padX, wide = w + padX * 2, slant = 3 + r() * 2, tilt = (r() - 0.7) * 3;
  const count = Math.max(10, Math.round(w / 22)), over: Point[] = [], under: Point[] = [];
  for (let i = 0; i <= count; i++) {
    const u = i / count, a = left + wide * u;
    over.push([a + slant, y + h * top + tilt * u + 1.1 * Math.sin(u * 7 + p)]);
    under.push([a - slant, y + h * (1 - foot) + tilt * u + 1.1 * Math.sin(u * 6 + q)]);
  }
  return over.slice(1).map((b, i) => { const more = i + 2 < over.length ? 1 : 0; return `<path d="M${round(over[i][0])} ${round(over[i][1])}L${round(b[0] + more)} ${round(b[1])}L${round(under[i + 1][0] + more)} ${round(under[i + 1][1])}L${round(under[i][0])} ${round(under[i][1])}Z"/>`; }).join("");
}

/** From one point to another, bent to one side, with a head at its tip, or at both ends. With "stop", a box, the arrow is
    aimed at the middle of the box and ends at its edge, so its head always points at what it is about. */
export function arrow([x1, y1]: Point, [x2, y2]: Point, { weight = 5, seed = "", bend = 0.16, both = false, head = 24, stop = null }: ArrowLook = {}): string {
  const r = random(`${seed}${round(x1 + y2)}`), mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend, p = r() * 6;
  const at = (u: number): Point => [(1 - u) ** 2 * x1 + 2 * u * (1 - u) * mx + u * u * x2, (1 - u) ** 2 * y1 + 2 * u * (1 - u) * my + u * u * y2 + 0.8 * Math.sin(u * 8 + p)];
  const inside = ([x, y]: Point) => stop && x > stop.x && x < stop.x + stop.w && y > stop.y && y < stop.y + stop.h;
  let end = 1;
  while (end > 0.3 && inside(at(end))) end -= 0.004;
  const long = Math.hypot(at(end)[0] - x1, at(end)[1] - y1), count = Math.max(14, Math.round(long / 10)), shaft = Array.from({ length: count + 1 }, (_, i) => at((i / count) * end));
  const size = Math.min(head, long * 0.4);
  const barbs = (path: Point[]) => { // two short strokes that end at the tip, on either side of the way the shaft comes in
    const [tx, ty] = path[0], [bx, by] = path.find(([x, y]) => Math.hypot(x - tx, y - ty) >= size * 0.9) ?? path.at(-1)!, way = Math.atan2(by - ty, bx - tx);
    return [0.5 + r() * 0.08, -0.46 - r() * 0.08].map((turn) => { const tail = [tx + size * Math.cos(way + turn), ty + size * Math.sin(way + turn)]; return pieces([0, 1, 2, 3, 4].map((i): Point => [tx + ((tail[0] - tx) * i) / 4, ty + ((tail[1] - ty) * i) / 4]), weight); }).join("");
  };
  return pieces(shaft, weight, p) + barbs([...shaft].reverse()) + (both ? barbs(shaft) : "");
}

/** From the circle around some words to the end of a line below it, such as a logo: it leaves the circle at its lower right
    and comes in level from the right, or is null where there is no room. "around" is the box of the circle's words. */
export function link({ x, y, w, h }: Box, { around, gap = 20, padX = 27, padY = 11, ...how }: ArrowLook & { around: Box; gap?: number; padX?: number; padY?: number }): string | null {
  const from: Point = [around.x + around.w / 2 + (around.w / 2 + padX) * 0.55, around.y + around.h + padY + 2], to: Point = [x + w + gap, y + h / 2];
  if (from[0] - to[0] < 60) return null; // no room for it
  return arrow(from, to, { bend: (to[1] - from[1]) / (2 * (to[0] - from[0])), ...how });
}

/** An arrow at the start of a line, from the space before it. */
export const pointer = ({ x, y, h }: Box, { gap = 18, long = 74, ...how }: ArrowLook & { gap?: number; long?: number } = {}): string => arrow([x - gap - long, y + h / 2 + 5], [x - gap, y + h / 2 + 1], { head: 22, bend: -0.05, ...how });
