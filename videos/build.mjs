/* Builds a video's HyperFrames composition from its script.

       node videos/build.mjs videos/far/2-7-the-indirect-method [--sheet]

   narrate.py runs this after it has voiced the script. It reads script.md and
   the cue times, lays each board out, sizes it to fill its room, and checks it,
   then writes videos/build/<name>/index.html. With --sheet it also saves a
   contact sheet of every board. See videos/README.md for the script's format. */
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as pen from "./kit/pen.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = dirname(HERE), SITE = join(REPO, "apps/web");
const folder = resolve(process.argv[2]);
const sheet = process.argv.includes("--sheet");
const name = basename(folder);
const section = basename(dirname(folder)).toUpperCase();
const out = join(HERE, "build", name);
const problems = [];
const fail = (message) => problems.push(message);

// ---------------------------------------------------------------- the script
const source = readFileSync(join(folder, "script.md"), "utf8");
const meta = Object.fromEntries([...source.split(/^---$/m)[1].matchAll(/^(\w+): *(.*)$/gm)].map((m) => [m[1], m[2].trim()]));
const list = JSON.parse(readFileSync(join(dirname(folder), "list.json"), "utf8"));
const place = list.findIndex((video) => video.number === meta.number);
const entry = list[place] ?? {};
const next = list[place + 1];
const CUES = JSON.parse(readFileSync(join(out, "timing.json"), "utf8"));
const total = CUES.total;
const scenes = source.split(/^## /m).slice(1).map((block) => {
  const [, heading, id] = /^(.*?)\s*\((\w+)\)\s*$/.exec(block.split("\n", 1)[0]) ?? [];
  const screen = /```screen\n([\s\S]*?)```/.exec(block)?.[1] ?? "";
  const said = [...block.replace(/```screen\n[\s\S]*?```/, "").matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].split(" ")).filter(([cue]) => cue !== "pause"); // its cues, in order
  return { id, heading, screen, said };
});

// ------------------------------------------------------------- cues and text
const used = new Set();
const cued = new Set(); // the times that something on screen is said, for the light on the words of the line that the voice is on
let scene = null; // the scene being built
let boardStart = 0;
const seconds = (cue, offset = 0) => {
  const time = CUES.scenes[scene.id][cue];
  if (time === undefined) {
    fail(`${scene.id}: there is no [${cue}] in the narration`);
    return boardStart;
  }
  used.add(`${scene.id}.${cue}`);
  cued.add((time + Number(offset)).toFixed(3));
  return time + Number(offset);
};
const CUE = /^@([a-z]\w*)([+-][\d.]+)?(?:=([a-z]+))?(!)?(\*)?\s*/i;
/** A slide stays a moment into the next one's time and then goes quickly, as the next words begin. The next one's
    heading comes 0.35 seconds into that time, so the two never show at once. */
const GONE = 0.2;
const leaves = (end) => ` data-out="${(end + GONE - 0.12).toFixed(3)}" data-outd="0.12"`;
const kept = new Set(); // the times of cues marked with !, whose parts do not show before them
/** Takes a leading @cue off a text. The third part is the pen's style, when the cue has one: @cue=yellow. */
const takeCue = (text) => {
  const m = CUE.exec(text);
  if (!m) return [null, text];
  const time = seconds(m[1], m[2]);
  if (m[4]) kept.add(time.toFixed(3));
  return [time, text.slice(m[0].length), m[3], Boolean(m[5])];
};
const COLORS = "green|gray|dark"; // green is for what the board is about, and the rest is neutral
/** Takes a cue, flags such as (total) or (hl@cue), and a color off an item. */
const take = (text) => {
  let [time, rest] = takeCue(text);
  const flags = {};
  for (let m; (m = /^\((\w+|[?!])(?:@(\w+)([+-][\d.]+)?(?:=([a-z]+))?)?\)\s*/.exec(rest)); rest = rest.slice(m[0].length)) {
    flags[m[1]] = m[2] ? seconds(m[2], m[3]) : true;
    if (m[4]) flags[`${m[1]}Style`] = m[4];
  }
  if (time === null) [time, rest] = takeCue(rest);
  const m = new RegExp(`^(${COLORS})(?: |$)`).exec(rest);
  if (m) rest = rest.slice(m[0].length);
  if (/^(blue|lemon|yellow|red|orange) /.test(rest)) fail(`${scene.id}: "${rest.slice(0, 40)}": the colors are green, for what the board is about, and gray and dark for the rest`);
  return { time, flags, color: m?.[1], rest: rest.trim() };
};
/** The time a little after a part, for its label, which stays hidden with it if the part is. */
const after = (time, gap) => { for (const times of [kept, cued]) if (times.has(time.toFixed(3))) times.add((time + gap).toFixed(3)); return time + gap; };
const fx = (time, effect = "rise", duration) => ` data-t="${time.toFixed(3)}"${effect === "rise" ? "" : ` data-fx="${effect}"`}${duration ? ` data-d="${duration}"` : ""}${kept.has(time.toFixed(3)) ? " data-hide" : ""}${meta.spoken && cued.has(time.toFixed(3)) ? " data-say" : ""}`;
const icons = join(REPO, "node_modules/lucide-react/dist/esm/icons");
/** Phosphor's bicycle (MIT License, Copyright (c) 2020 Phosphor Icons), as lines on lucide's grid: lucide's own bike has a rider. */
const EXTRA = { bicycle: '<circle cx="4.5" cy="15" r="3.75" /><circle cx="19.5" cy="15" r="3.75" /><path d="M4.5 15L9 9.1875H16.1M12.375 15L7.125 6H4.5M19.5 15L14.25 6H18a1.5 1.5 0 0 1 1.5 1.5" />' };
const icon = (id) => {
  if (EXTRA[id]) return `<svg class="icon" viewBox="0 0 24 24">${EXTRA[id]}</svg>`;
  const path = join(icons, `${id}.mjs`);
  if (!existsSync(path)) return fail(`there is no lucide icon "${id}"`), "";
  const file = readFileSync(path, "utf8"), renamed = /^export \{ default \} from '\.\/([\w-]+)\.mjs'/.exec(file);
  if (renamed) return icon(renamed[1]); // an older name
  const body = /node: (\[[\s\S]*?\n  \]|\[.*\]),?\n/.exec(file);
  const node = Function(`return ${body ? body[1] : "[]"}`)();
  if (!node.length) fail(`could not read the icon "${id}"`);
  return `<svg class="icon" viewBox="0 0 24 24">${node.map(([tag, { key, ...a }]) => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(" ")} />`).join("")}</svg>`;
};
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Keeps a line from ending inside a word such as self-insurance, in the title, a T account, and a document.
const whole = (html) => html.replace(/(?<![\w<"=-])\w+(?:-\w+)+(?![^<]*>)/g, `<span style="white-space:nowrap">$&</span>`);
/** A picture that goes with words or stands in a drawing, by its name: its file, copied beside the page, or null with a note
    that it is still to come. What it shows is in the folder's pictures.json (see tools/pictures.py). */
const SHARED = join(HERE, "pictures"); // the pictures that every video may use: one in the video's own folder by the same name wins
const shows = Object.assign({}, ...[SHARED, folder].map((d) => join(d, "pictures.json")).filter(existsSync).map((f) => JSON.parse(readFileSync(f, "utf8"))));
const pictureAt = (id) => [folder, SHARED].flatMap((d) => ["webp", "png", "jpg", "jpeg", "svg"].map((ending) => join(d, `${id}.${ending}`))).find(existsSync);
const pictureFile = (id) => {
  const at = pictureAt(id), file = at && basename(at);
  if (at) return copyFileSync(at, join(out, file)), file;
  if (!shows[id]) fail(`there is no picture "${id}" in the folder or in videos/pictures, and pictures.json does not say what it shows`);
  console.log(`note: no picture yet for "${id}": ${shows[id]?.shows ?? ""}`);
  return null;
};
const pic = (id, less = 0) => { const file = pictureFile(id); return file ? `<img class="pic" src="${file}" alt=""${less ? ` style="--less:${less.toFixed(3)}"` : ""} />` : `<span class="pic empty">${icon("image")}</span>`; };
/** Small speech bubbles over the heads in a picture, which pictures.json places: "heads": [[0.15, 0.1], ...], each from the left and the top, in the order they speak. */
const talk = (id, tall, time) => {
  const heads = shows[id]?.heads;
  if (!heads) return fail(`"${id}" cannot talk: pictures.json does not say where its heads are`), "";
  const bubble = (n) => `<svg class="bubble${n ? "" : " first"}" width="62" height="52" viewBox="0 0 62 52"><path d="M20 1h22a19 19 0 0 1 0 38H36L31 49 26 39H20a19 19 0 0 1 0-38z" />${[19, 31, 43].map((x) => `<circle cx="${x}" cy="20" r="4" />`).join("")}</svg>`;
  return `<i class="talk" data-hide="1" style="width:${px(tall * shapeOf(id))};height:${px(tall)}"${fx(time, "talk")}>${heads.map(([x, y], n) => `<i style="left:${x * 100}%;top:${y * 100}%">${bubble(n)}</i>`).join("")}</i>`;
};
/** How wide a picture is for its height. Reads the size at the start of a WebP file, the format of the videos' own pictures. */
const shapeOf = (id) => {
  const file = pictureAt(id);
  if (!file?.endsWith(".webp")) return { wide: 1.5, tall: 2 / 3 }[shows[id]?.shape] ?? 1; // still to come: the shape that pictures.json asks for
  return webpShape(readFileSync(file));
};
const webpShape = (bytes) => {
  const kind = bytes.toString("latin1", 12, 16);
  if (kind === "VP8X") return (1 + bytes.readUIntLE(24, 3)) / (1 + bytes.readUIntLE(27, 3));
  if (kind === "VP8 ") return (bytes.readUInt16LE(26) & 0x3fff) / (bytes.readUInt16LE(28) & 0x3fff);
  const bits = bytes.readUInt32LE(21); // VP8L
  return (1 + (bits & 0x3fff)) / (1 + ((bits >> 14) & 0x3fff));
};
/** A company's logo, by its name in logos/, copied beside the page: its file, and how wide it is for its height. */
const logoOf = (name) => {
  const file = ["svg", "webp"].map((ending) => `${name}.${ending}`).find((f) => existsSync(join(HERE, "logos", f)));
  if (!file) return fail(`${scene?.id ?? "the script"}: there is no logo "${name}" in videos/logos`), { src: "", shape: 1, less: 1 };
  mkdirSync(join(out, "logos"), { recursive: true });
  copyFileSync(join(HERE, "logos", file), join(out, "logos", file));
  const bytes = readFileSync(join(HERE, "logos", file)), [, wide, tall] = /viewBox="\S+ \S+ (\S+) (\S+)"/.exec(bytes.toString("latin1")) ?? [];
  return { src: `logos/${file}`, shape: file.endsWith(".svg") ? wide / tall : webpShape(bytes), less: HEAVY[name] ?? 1, under: UNDER[name] ?? 0 };
};
/** How tall a logo is, so that a long one and a square one take about the same room: between a low and a high, for an area. */
const logoTall = ({ shape, less }, area, low, high) => less * Math.min(high, Math.max(low, Math.sqrt(area / shape)));
/** Logos that are nothing but heavy capitals, as tall as the logo itself: at the size of the others, their letters look far bigger. */
const HEAVY = { asda: 0.7, ibm: 0.76 };
/** Logos with a second, smaller line under the name: how much of the logo's height is below the foot of the name. A logo beside
    one of these moves up until their names stand on one line. */
const UNDER = { softbank: 0.39 };
/** A stroke of the pen, to show what the voice is on. Each kind means one thing, the same in every video:
      ((@cue $400))         a green circle: the figure that the voice says
      ((@cue=black $300))   a black circle: a figure to compare it with, such as last year's
      __@cue words__        the green highlighter: the words that matter
      __@cue=yellow words__ the yellow highlighter: a trap, a limit, or a "no", which people get wrong
      __@cue=line words__   a green underline: words quoted exactly
      __@cue=arrow words__  an arrow at the row: the line to look at, such as a total
      __@cue=from {logo}__  an arrow from the circle before it to this: who or what the circled words are about
    A mark goes as the next one comes. One with a star, __@cue* words__, stays for as long as the slide does, and so does every underline.
    Its place is kept here, and it is drawn there once the board has its size (see kit/pen.mjs). With "svg", it is for a drawing. */
const PENS = { circle: "circle", black: "circle", highlight: "highlight", yellow: "highlight", line: "underline", arrow: "pointer", from: "link" };
const strokes = [];
const stroke = (style, t, { svg = false, stay = false, goesOn = false, color = "", shape = PENS[style], ...how } = {}) => {
  if (!shape) return fail(`${scene.id}: the pen has no style "${style}" (it has ${Object.keys(PENS).join(", ")})`), "";
  const tag = svg ? "g" : "svg";
  strokes.push({ shape, svg, ...how });
  return `<${tag} class="ink ${shape}${/black|yellow/.test(style) ? ` ${style}` : ""}"${fx(t, "pen", shape === "circle" ? 0.6 : 0.45)}${stay ? " data-stay" : ""}${goesOn ? " data-goes-on" : ""}${color ? ` style="stroke:${color}"` : ""} data-stroke="${strokes.length - 1}"></${tag}>`;
};
/** Bold, highlights, strikes, colors, icons, pictures, and line breaks. */
const inline = (text, time = null) => {
  const mark = (tag) => (_, body) => {
    const [t, rest] = takeCue(body);
    const when = t ?? (time ?? boardStart + 0.35) + 0.5;
    return tag === "mark" ? `<mark><i${fx(when, "grow", 0.45)}></i><span>${rest}</span></mark>` : `<span class="struck">${rest}<i${fx(when, "grow", 0.4)}></i></span>`;
  };
  const drawn = (shape) => (_, body, after = "") => { // a highlighter runs a little past its words, so it takes in a comma or a question mark that follows them rather than cut into it
    const [t, rest, style, stay] = takeCue(body), whole = PENS[style ?? shape] === "highlight";
    const lines = rest.split(" // "), when = t ?? (time ?? boardStart + 0.35) + 0.5; // words on two lines: a stroke for each, one after the other
    if (lines.length > 1 && !whole) fail(`${scene.id}: only a highlight can go over two lines: ${rest}`);
    return `${lines.map((line, i) => `<span class="penned">${stroke(style ?? shape, when + i * 0.35, { goesOn: i > 0, stay: stay || style === "line" })}${line}${whole && i === lines.length - 1 ? after : ""}</span>`).join("<br />")}${whole ? "" : after}`;
  };
  return escape(text)
    .replace(/==(.+?)==/g, mark("mark"))
    .replace(/~~(.+?)~~/g, mark("strike"))
    .replace(/\(\((.+?)\)\)(?!\))()/g, drawn("circle"))
    .replace(/__(?=[^_])(.+?)__([,.;:?!]*)/g, drawn("highlight"))
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/(?<![a-z]):([a-z][a-z0-9-]+):(?!\w)/g, (_, id) => icon(id))
    .replace(/!\[([\w-]+)\]/g, (_, id) => pic(id))
    .replace(/\{([a-z][\w-]*)\}/g, (_, name) => { const logo = logoOf(name); return `<img class="company" src="${logo.src}" alt="" style="--h:${logoTall(logo, 4.6, 0.7, 1.35).toFixed(3)}em" />`; })
    .replace(/\[(g|q|unit):(.+?)\]/g, '<span class="$1">$2</span>')
    .replace(/ (?=(?:Inc|Co|Corp)\.|LLP\b|LLC\b|LP\b)/g, "&nbsp;") // a company's name stays on one line
    .replace(/ \/\/ /g, "<br />");
};
/** The marker under the words of a row that lights up, one cell after another from the left. */
const under = (html, when, place = 0) => (when === undefined || !html ? html : `<span class="lit"${fx(when + place * 0.12, "under", 0.4)}>${html}</span>`);
/** "Text ;; smaller text", the first part bold unless it is told not to be. */
const pair = (text, { bold = true, time = null, lit, place } = {}) => {
  const [main, ...subs] = text.split(/\s*;;\s*/);
  const first = under(main ? (bold ? `<b>${inline(main, time)}</b>` : inline(main, time)) : "", lit, place);
  return first + subs.map((sub) => {
    const [t, rest] = takeCue(sub);
    return `<span class="sub"${t === null ? "" : fx(t)}>${inline(rest, t ?? time)}</span>`;
  }).join("");
};
const cells = (row) => row.split(/\s*(?<!\\)\|\s*/);
const options = (text) => {
  const o = {};
  const rest = text.replace(/(?:^|\s)([a-z]+)=("[^"]*"|\S+)/g, (_, k, v) => ((o[k] = v.replace(/^"|"$/g, "")), "")).trim();
  return [o, rest];
};
const step = (items, start, gap = 0.12) => {
  // An item with no cue of its own follows the one before it.
  let last = start - gap;
  return items.map((item) => (last = item.time ?? last + gap));
};
const px = (n) => `${Math.round(n * 10) / 10}px`;

// --------------------------------------------------------------- the blocks
const TICK = '<path d="M20 6 9 17l-5-5" />';
const CROSS = '<path d="M18 6 6 18M6 6l12 12" />';
const WARN = '<path d="M12 5v8M12 18.5h.01" />';
// The letters of the answer choices, drawn rather than typed: Inter at 600, each moved by eye-weight (three fifths of the way
// from the middle of its ink to its center of mass), since a D or a B set by its own spacing looks too far left in a circle.
const LETTERS = ["M31.7 68.8 45.4 29.5H54.4L68.4 68.8H60.6L53.7 48.4Q52.6 45.3 51.5 41.3Q50.4 37.3 49.1 32.2H50.5Q49.2 37.3 48.2 41.3Q47.1 45.4 46.1 48.4L39.4 68.8ZM39.7 59.1V53.4H60.4V59.1Z", "M36.3 69.6V30.3H51.3Q55.6 30.3 58.4 31.6Q61.2 33 62.6 35.3Q64 37.6 64 40.5Q64 42.9 63.1 44.6Q62.1 46.3 60.6 47.3Q59 48.4 57.1 48.9V49.2Q59.2 49.3 61.1 50.5Q63 51.7 64.3 53.8Q65.5 55.9 65.5 58.9Q65.5 61.9 64 64.3Q62.6 66.8 59.6 68.2Q56.6 69.6 52.1 69.6ZM43.3 63.7H51Q54.9 63.7 56.6 62.2Q58.4 60.7 58.4 58.3Q58.4 56.6 57.5 55.2Q56.6 53.8 55 52.9Q53.4 52.1 51.2 52.1H43.3ZM43.3 47H50.4Q52.3 47 53.8 46.3Q55.2 45.7 56.1 44.4Q57 43.1 57 41.4Q57 39.1 55.3 37.6Q53.7 36.1 50.6 36.1H43.3Z", "M51.7 70.2Q46.6 70.2 42.5 67.8Q38.4 65.4 36.1 60.9Q33.8 56.4 33.8 50Q33.8 43.7 36.1 39.2Q38.5 34.6 42.5 32.2Q46.6 29.8 51.7 29.8Q54.9 29.8 57.8 30.8Q60.6 31.7 62.8 33.4Q65 35.2 66.4 37.7Q67.8 40.2 68.3 43.4H61.2Q60.9 41.7 60 40.3Q59.2 39 57.9 38Q56.7 37.1 55.2 36.6Q53.6 36.1 51.8 36.1Q48.6 36.1 46.1 37.8Q43.6 39.4 42.2 42.5Q40.8 45.6 40.8 50Q40.8 54.5 42.2 57.6Q43.7 60.7 46.2 62.3Q48.6 63.9 51.8 63.9Q53.6 63.9 55.1 63.4Q56.7 62.9 57.9 62Q59.2 61 60 59.7Q60.9 58.3 61.2 56.6H68.3Q67.9 59.4 66.6 61.9Q65.2 64.3 63.1 66.2Q60.9 68.1 58.1 69.1Q55.2 70.2 51.7 70.2Z", "M48.6 69.7H38.7V63.6H48.3Q52.4 63.6 55.1 62.1Q57.9 60.5 59.3 57.5Q60.7 54.5 60.7 50Q60.7 45.5 59.3 42.5Q57.9 39.5 55.2 38Q52.5 36.5 48.4 36.5H38.5V30.4H48.9Q54.7 30.4 58.9 32.7Q63.1 35.1 65.4 39.5Q67.6 43.9 67.6 50Q67.6 56.1 65.4 60.5Q63.1 64.9 58.9 67.3Q54.6 69.7 48.6 69.7ZM42.4 30.4V69.7H35.3V30.4Z"];
const letter = (n, on = "", attributes = "") => `<svg class="abc${on}" viewBox="0 0 100 100"${attributes}><circle cx="50" cy="50" r="50"/><path d="${LETTERS[n]}"/></svg>`;
const symbol = (kind, attributes = "") => `<svg class="mk${kind === "x" ? " x" : kind === "!" ? " w" : ""}" viewBox="0 0 24 24"${attributes}>${kind === "x" ? CROSS : kind === "!" ? WARN : TICK}</svg>`;

const table = (args, items, start, kind) => {
  const variants = [];
  for (let m; (m = /^(left|fit|tight)\b\s*/.exec(args)); args = args.slice(m[0].length)) variants.push(m[1]);
  if (items.length > 8 && !variants.includes("tight")) variants.push("tight");
  // A statement's first part is its heading; a table's is the heading of its first column.
  let caption = "";
  let heads = args.trim(); // one with no | heads the first column alone
  if (kind === "st") [caption, heads] = args.includes("|") ? [args.slice(0, args.indexOf("|")).trim(), args.slice(args.indexOf("|"))] : [args, ""];
  // A column of amounts lines up on the right, and any other on the left.
  const amount = (raw) => /^[-+(]?\$?[\d,.]+ ?(%?\)|[%x]|[FU]|(?:b|m|tr)illion\)?)?$/.test(raw.replace(/@[a-z]\w*([+-][\d.]+)?(=[a-z]+)?!?\*?|\*\*|==|~~|__|\(\(|\)\)|^\[\w+:|\]$/gi, "").split(";;")[0].trim());
  const onRight = Array.from({ length: Math.max(...items.map((i) => cells(i.rest).length)) }, (_, c) => {
    const own = items.map((i) => (cells(i.rest)[c] ?? "").trim()).filter(Boolean);
    return c > 0 && (kind === "st" || (own.length > 0 && own.filter(amount).length * 2 >= own.length));
  });
  const columns = Math.max(...items.map((i) => cells(i.rest).length), heads ? cells(heads).length : 0);
  // Bold is for the one figure to notice. Where a column has more than one bold cell, none stands out, so all of them are plain: black, against what is still faint, is enough.
  const plain = Array.from({ length: columns }, (_, c) => c > 0 && items.filter((i) => !i.flags.total && !i.flags.double && !i.flags.label && (cells(i.rest)[c] ?? "").includes("**")).length > 1);
  const head = heads && `<thead><tr${fx(start, "fade")}>${Array.from({ length: columns }, (_, c) => cells(heads)[c] ?? "").map((c, i) => `<th${c.startsWith("<") || !onRight[i] ? ' class="l"' : ""}>${inline(c.replace(/^</, ""))}</th>`).join("")}</tr></thead>`;
  const times = step(items, start + (heads ? 0.25 : 0));
  const rows = items.map((item, n) => {
    const own = cells(item.rest);
    const f = item.flags;
    const names = Object.keys(f).filter((k) => ["total", "double", "label", "quiet"].includes(k));
    if (n === items.length - 1) names.push("last");
    const lit = f.hl === true ? times[n] + 0.45 : f.hl;
    const body = Array.from({ length: columns }, (_, c) => {
      let raw = own[c] ?? "";
      const indent = c === 0 ? /^>+/.exec(raw)?.[0].length ?? 0 : 0;
      raw = raw.slice(indent).trim();
      const left = raw.startsWith("<");
      let [t, rest] = takeCue(left ? raw.slice(1).trim() : raw);
      if (plain[c]) rest = rest.replaceAll("**", "");
      if (c > 0 && amount(rest)) rest = rest.replace(/ ((?:b|m|tr)illion)\b/, " [unit:$1]"); // the number is what to read, so its unit is quiet
      const inner = `<span${t === null ? "" : `${fx(t)} style="display:inline-block"`}>${pair(rest, { bold: false, time: t ?? times[n], lit, place: c })}</span>`;
      return `<td${left || !onRight[c] ? ' class="l"' : /[a-z]-[a-z]/i.test(rest) ? ' class="w"' : ""}${indent ? ` style="padding-left:${0.2 + indent * 1.1}em"` : ""}>${rest || kind === "st" ? inner : ""}</td>`;
    }).join("");
    return `<tr class="${names.join(" ")}"${fx(times[n], kind === "st" ? "fade" : "left")}>${body}</tr>`;
  });
  const top = caption && `<div class="cap"${fx(start)}>${pair(caption, { bold: false })}</div>`;
  return `<div class="${kind ?? "tb0"}">${top}<table class="${variants.join(" ")}">${head}<tbody>${rows.join("")}</tbody></table></div>`;
};

const scaleOf = (text) => {
  const [range, by] = text.split(":");
  const [low, high] = range.split("..").map(Number);
  return { low, high, by: Number(by) || (high - low) / 4 };
};
const EM = 36, LINE = 44; // the size of the labels on a drawing, and their line height
const GAP = 26; // between an axis and its labels
const THIN = 6, APART = 18, TALL = 76; // the fine lines of a bar: how wide, how far from one to the next, and how tall
/** About how wide a text is, for the room that a drawing leaves it. */
const wideOf = (text) => text.replace(/@[a-z]\w*([+-][\d.]+)?!?|\*\*|==|~~|__|\(\(|\)\)/g, "").length * EM * 0.54;
/** How many lines a text takes in a width. */
const linesIn = (text, width) => text.split(/ ;; | \/\/ /).reduce((lines, part) => {
  let room = 0;
  for (const word of part.split(" ")) { const w = wideOf(`${word} `); if (w > room) { lines++; room = width; } room -= w; }
  return lines;
}, 0);
/** An amount that a mark may stand on, ((@cue 300)): the amount, and how to write it with its mark. */
const amountOf = (text) => { const m = /^(\(\((?:@\S+\s+)?)(.*)(\)\))$/.exec(text.trim()) ?? [, "", text, ""]; return { bare: m[2], write: (shown) => `${m[1]}${shown}${m[3]}` }; };
const money = (n, sign) => `${n < 0 ? "-" : ""}${sign ?? ""}${Math.abs(n).toLocaleString("en-US")}`;
/** Pictures side by side, one over each column. At one height, a wide picture looks far bigger than a narrow one beside it. So the
    narrowest gets the whole height, and the others as much less as gives them all about the same area. */
const inOneSize = (items) => {
  const shapes = items.map((item) => { const name = /^!\[([\w-]+)(?: talk)?\]/.exec(item.rest)?.[1]; return name ? shapeOf(name) : Infinity; });
  return { shapes, several: shapes.filter(Number.isFinite).length > 1, less: (n) => 1 - Math.max(0.65, Math.sqrt(Math.min(...shapes) / shapes[n])) };
};
/** A picture over its column. One of several makes a small jump as the voice comes to its column, and has a pale circle behind it while the voice is there. */
const pictureOver = (id, talks, { time, spoken, tall, less, green = false }) => `<div class="top${green ? " g" : ""}"${spoken ? ` data-hide="1"${fx(time, "hop")}` : ""}>${spoken ? `<i class="halo" data-hide="1" data-shape="${shapeOf(id).toFixed(3)}"${fx(time, "halo")}></i>` : ""}${pic(id, less)}${talks ? talk(id, tall * (1 - less), time) : ""}</div>`;
const HUES = { green: "#00ab4f", gray: "#a7adb5", dark: "#1c1e21" }; // lines and dots
const FILLS = { green: "#d3ffd9", gray: "#e4e7eb", dark: "#c3c8ce" }; // bars and areas

/** A name over somebody in a picture, with the pen's arrow down to their head. pictures.json says where the top of the head is, from the left and the top of the picture: "heads": [[0.85, 0.2]]. */
const OVER = 136; // the room that a name and its arrow take over a head
const nameTag = (id, named, w, h) => {
  const head = shows[id]?.heads?.[0], [t, words] = takeCue(named), time = t ?? boardStart + 0.8;
  if (!head) return fail(`"${id}" cannot have a name: pictures.json does not say where the head is`), "";
  const [x, y] = [head[0] * w, head[1] * h];
  return `<svg class="noted" width="${px(w)}" height="${px(h)}">${stroke("circle", time, { svg: true, stay: true, shape: "arrow", seed: words, at: [[x + 50, y - 78], [x + 6, y - 8]], bend: -0.24 })}<g${fx(time, "fade")}><text x="${x + 50}" y="${y - 98}" text-anchor="middle">${escape(words)}</text></g></svg>`;
};
/** A picture from the video's folder, or, until its file is there, a marked place that says what goes in it. */
const image = (args, t, width) => {
  // image name 4:3 w=900 ;; what it shows. The name goes without its extension. "| @mi Mia" at its end names who is in it.
  const [before, named] = args.split(/\s+\|\s+/), [o, rest] = options(before);
  const [, name, across, down, about] = /^([\w-]+)(?:\s+(\d+):(\d+))?\s*(?:;;\s*(.*))?$/.exec(rest) ?? [];
  if (!name) return fail(`${folder}: cannot read "image ${args}"`), "";
  const w = Math.round(Math.min(Number(o.w ?? width), width));
  const h = Math.round((w * Number(down ?? 3)) / Number(across ?? 4));
  const at = pictureAt(name), file = at && basename(at);
  if (at) copyFileSync(at, join(out, file));
  else if (!about && !shows[name]) fail(`there is no picture "${name}" in the folder or in videos/pictures, and pictures.json does not say what it shows`);
  else console.log(`note: no picture yet for "${name}" (${w * 2} x ${h * 2} pixels): ${about ?? shows[name].shows}`);
  const inside = file ? `<img src="${file}" alt="" />` : `${icon("image")}<span>${inline(about ?? "")}</span><span class="q">${name}, ${across ?? 4}:${down ?? 3}</span>`;
  return `<div class="picture${file ? "" : " empty"}" style="width:${px(w)};height:${px(h)}${named ? `;margin-top:${px(Math.max(0, OVER - (shows[name]?.heads?.[0]?.[1] ?? 0) * h))}` : ""}"${fx(t)}>${inside}${named ? nameTag(name, named, w, h) : ""}</div>`;
};
// A bar of a column chart: a line where it ends, over a fill that fades toward where it starts.
const EDGE = { size: 5, green: "#4cc983", gray: "#8a919b", dark: "#5c636e" };
const BODY = { green: "#d3ffd9", gray: "#d5d9de", dark: "#c3c8ce" };
/** A period on a timeline is a column on its side: the line is where it begins, and the fill fades to PALE, never to nothing, so its end shows. */
const DRIFT = 340; // the width of the light that passes along it, as in kit.css
const PALE = { green: "#ecffef", gray: "#eff1f3", dark: "#e4e7eb" };
const band = (color) => `linear-gradient(${EDGE[color]}, ${EDGE[color]}) left / ${EDGE.size}px 100% no-repeat, linear-gradient(to right, ${BODY[color]}, ${PALE[color]})`;
/** A block for one month (or day, or year) is a short column. One not reached yet is paler. */
const block = (color) => `linear-gradient(${EDGE[color] ?? "#a7adb5"}, ${EDGE[color] ?? "#a7adb5"}) top / 100% ${EDGE.size - 1}px no-repeat, linear-gradient(to bottom, ${BODY[color] ?? "#e4e7eb"}, ${color === "track" ? "#f8f9fa" : PALE[color]})`;
const column = (color, down = false) => `linear-gradient(${EDGE[color]}, ${EDGE[color]}) ${down ? "bottom" : "top"} / 100% ${EDGE.size}px no-repeat, linear-gradient(to ${down ? "top" : "bottom"}, ${BODY[color]}, #ffffff)`;

/** The questions of a "stairs" or a "fork", and how many of them the story passes. */
const asks = (items, t) => {
  const times = step(items, t, 0.4);
  const steps = items.map((item, i) => {
    const [words, side, onward] = cells(item.rest), end = Boolean(item.flags.end), [ts, answer] = takeCue(side ?? ""), m = /^(.+?)\s*>\s*(.*)$/.exec(answer), result = m && take(m[2]);
    if (!end && !m) fail(`${scene.id}: a question needs an answer that leads away, such as "| No > Disclose it": ${item.rest}`);
    return { words, end, time: times[i], no: m?.[1], yes: onward ?? (/^yes/i.test(m?.[1] ?? "") ? "No" : "Yes"), result, when: ts ?? result?.time ?? times[i] + 0.9 };
  });
  if (!steps.at(-1)?.end || steps.filter((s) => s.end).length !== 1) fail(`${scene.id}: the last line says where every yes leads: - @cue (end) Accrue it`);
  const stops = items.findIndex((item) => item.flags.no);
  return { steps, left: stops < 0 ? steps.length : stops };
};
const numbered = (i, time) => `<span class="num"><em>${i + 1}</em>${time === false ? "" : `<em class="on" aria-hidden="true" data-hide="1"${fx(time, "fade")}>${i + 1}</em>`}</span>`;
/** A question, or the place where every yes leads, which turns green as the voice gets there. */
const askedWords = (s, lit) => (s.end ? `<div class="turn"${lit ? fx(s.time, "turn") : ""}>${pair(s.words, { bold: false })}</div>` : `<div class="q-is"${fx(s.time)}>${pair(s.words, { bold: false })}</div>`);

const BLOCKS = {
  image: (args, items, t, width) => image(args, t, width),
  big: (args, items, t) => `<div class="big"${fx(t)}>${pair(args, { bold: false, time: t })}</div>`,
  text: (args, items, t) => `<div class="text"${fx(t)}>${pair(args, { bold: false, time: t })}</div>`,
  cap: (args, items, t) => `<div class="cap"${fx(t)}>${pair(args, { bold: false, time: t })}</div>`,
  small: (args, items, t) => `<div class="sub label"${fx(t)}>${inline(args, t)}</div>`,
  eq: (args, items, t) => {
    const parts = cells(args).map((part) => takeCue(part));
    return `<div class="eq">${parts.map(([time, rest], n) => `<span${fx(time ?? t + n * 0.15)}>${pair(rest, { bold: false, time: time ?? t })}</span>`).join("")}</div>`;
  },
  note: (args, items, t) => {
    const { rest } = take(args);
    return `<div class="note"${fx(t)}>${pair(rest, { time: t }).replaceAll('class="sub"', 'class="t2"')}</div>`;
  },
  list: (args, items, t, width) => {
    const kind = /^(ticks|numbers|plain|x)?\s*(tight)?/.exec(args);
    const times = step(items, t, 0.15);
    let count = Number(options(args)[0].from ?? 1) - 1;
    if (kind[1] === "numbers") {
      // Set as a table: the number, the line, and, where every line has one and there is room, its second part in a column.
      const columns = width > 1200 && items.every((item) => / ;; /.test(item.rest));
      return `<div class="rows ${columns ? "three" : ""} ${kind[2] ?? ""}">${items.map((item, n) => {
        const [main, ...more] = columns ? item.rest.split(" ;; ") : [item.rest];
        const extra = more.map((part) => { const [time, rest] = takeCue(part); return `<span class="q"${time === null ? "" : fx(time)}>${inline(rest, time ?? times[n])}</span>`; }).join("");
        return `<div${fx(times[n])}><span class="n">${++count}</span><span>${pair(main, { bold: false, time: times[n] })}</span>${extra}</div>`;
      }).join("")}</div>`;
    }
    return `<div class="list ${kind[2] ?? ""}">${items.map((item, n) => {
      const f = item.flags;
      const sign = f.x || f.v || f["!"] ? (f.x ? "x" : f["!"] ? "!" : "v") : kind[1] === "ticks" ? "v" : kind[1] === "x" ? "x" : null;
      const when = f.x ?? f.v ?? f["!"];
      const lead = sign ? `<span class="spot"><i></i>${symbol(sign, fx(typeof when === "number" ? when : times[n] + 0.25, "pop"))}</span>` : kind[1] === "plain" ? "" : '<i class="dot"></i>';
      return `<div class="li"${fx(times[n])}>${lead}<div>${pair(item.rest, { bold: / ;; /.test(item.rest), time: times[n] })}</div></div>`;
    }).join("")}</div>`;
  },
  recap: (args, items, t) => {
    const wide = items.every((item) => cells(item.rest).length < 2);
    const icons = items.map((item) => /^:([a-z][a-z0-9-]+):\s*/.exec(item.rest)), iconed = icons.some(Boolean); // an icon in front of each line, in a column of its own
    if (iconed && !icons.every(Boolean)) fail(`${scene.id}: give every line of the recap an icon, or none`);
    return `<div class="rows recap${wide ? " wide" : ""}${iconed ? " iconed" : ""}">${items.map((item, n) => {
      const [label, result] = cells(item.rest.slice(icons[n]?.[0].length ?? 0));
      const [time, rest] = takeCue(result ?? "");
      return `<div${fx(item.time ?? t + n * 0.12)}>${numbered(n, item.time ?? t + n * 0.12)}${icons[n] ? icon(icons[n][1]) : ""}<span>${pair(label, { bold: false })}</span>${wide ? "" : `<span class="res"${time === null && item.time !== null ? "" : fx(time ?? t + 0.4 + n * 0.12, "left")}>${inline(rest, time)}</span>`}</div>`;
    }).join("")}</div>`;
  },
  cards: (args, items, t) => {
    const times = step(items, t, 0.2);
    // join: what stands between the cards, such as + or =. h: how tall their pictures are. logos: one height for the logos that head them.
    // cut: a picture of scissors, for a company that split. They cut each card but the last off from the next one, at its cue.
    const { join: joint, h, logos, cut } = options(args)[0];
    const pictures = items.some((item) => item.rest.startsWith("!["));
    const { shapes, several, less } = inOneSize(items);
    // A card may be headed by a logo in place of a name. They share one line, as tall as the tallest, so the words under them line up.
    const heads = items.map((item) => { const m = /^(?:!\[[\w-]+(?: talk)?\]\s*)?(?:@(\S+)\s+)?\{([a-z][\w-]*)\}\s*(?:;;|$)/.exec(item.rest); if (!m) return null; const logo = logoOf(m[2]); return { src: logo.src, tall: Number(logos ?? logoTall(logo, 10500, 36, 66)) }; });
    const line = Math.max(0, ...heads.map((head) => head?.tall ?? 0));
    const tall = Number(h ?? 330), last = items.length - 1;
    if (cut && !pictures) fail(`${scene.id}: cut= needs a picture on each card`);
    if (cut && items.length > 4) fail(`${scene.id}: cut= takes two to four cards`);
    const DASHES = `<svg width="3" height="900"><path d="M1.25 0V900" /></svg>`;
    const cutOff = (n) => `<div class="cut-off" data-hide="1"${fx(times[n] - 0.2, "cut")}><i class="dashes">${DASHES}</i><i class="dashes on" aria-hidden="true">${DASHES}</i><i class="rides">${pic(cut)}</i></div>`;
    return `<div class="cards${joint ? " joined" : ""}${pictures ? " pictures" : ""}${cut ? " cuts" : ""}${pictures && items.length > 4 ? " beside" : ""}"${pictures ? ` style="--tall:${tall}px"` : ""}>${items.map((item, n) => {
      const m = /^(?::([a-z0-9-]+):|!\[([\w-]+)( talk)?\])\s*/.exec(item.rest);
      const body = m ? item.rest.slice(m[0].length) : item.rest;
      const seen = m?.[2] && !fx(times[n]).includes("data-hide"); // a picture is in full color from the start, and only its words wait
      const top = m?.[2] ? pictureOver(m[2], m[3], { time: times[n], spoken: several && item.time != null, tall, less: less(n), green: item.color === "green" }) : m ? `<div class="top${item.color === "green" ? " g" : ""}">${icon(m[1])}</div>` : "";
      return `${n && joint ? `<span class="joint"${fx(times[n], "fade")}>${escape(cells(joint)[Math.min(n - 1, cells(joint).length - 1)])}</span>` : ""}<div class="card"${cut ? ` style="--wide:${px(tall * (1 - less(n)) * shapes[n])}"` : ""}${seen ? "" : fx(times[n])}>${top}${seen ? `<div${fx(times[n])}>` : ""}${heads[n] ? headed(body, heads[n]) : pair(body, { time: times[n] })}${seen ? "</div>" : ""}</div>${cut && n < last ? cutOff(n) : ""}`;
    }).join("")}</div>`;
    function headed(body, { src, tall }) {
      const [name, ...rest] = body.split(/\s*;;\s*/), [time] = takeCue(name);
      return `<span class="mark" style="--line:${line}px"><img class="company" src="${src}" alt=""${time === null ? "" : fx(time, "fade")} style="--h:${tall.toFixed(1)}px" /></span>${pair(["", ...rest].join(" ;; "))}`;
    }
  },
  buckets: (args, items, t, width) => {
    const groups = [];
    for (const item of items) item.depth ? groups.at(-1).inside.push(item) : groups.push({ ...item, inside: [] });
    const [o] = options(args);
    const shares = o.widths ? o.widths.split(":").map(Number) : groups.map(() => 1);
    const room = (n) => ((width - 132 * (groups.length - 1)) * shares[n]) / shares.reduce((a, b) => a + b, 0); // 132 is the 3em between two
    const pictures = groups.some((group) => group.rest.startsWith("![")), { several, less } = inOneSize(groups), tall = Number(o.h ?? 190);
    return `<div class="buckets${pictures ? " pictures" : ""}" style="${pictures ? `--tall:${tall}px;` : ""}grid-template-columns:${o.widths ? o.widths.split(":").map((w) => `${w}fr`).join(" ") : `repeat(${groups.length}, minmax(0, 1fr))`}">${groups.map((group, n) => {
      const start = group.time ?? t + n * 0.12;
      const times = step(group.inside, start + 0.4);
      const [head, name, talks] = /^(?:!\[([\w-]+)( talk)?\]\s*)?/.exec(group.rest);
      return `<div class="bucket">${name ? pictureOver(name, talks, { time: start, spoken: several && group.time != null, tall, less: less(n) }) : ""}${group.inside.filter((item) => item.rest.startsWith("image ")).map((item) => image(item.rest.slice(6), item.time ?? start, room(n))).join("")}<div class="name"${fx(start)}>${pair(group.rest.slice(head.length))}</div>${group.inside.map((item, i) => item.rest.startsWith("image ") ? "" : `<div class="in"${fx(times[i])}>${pair(item.rest, { bold: / ;; /.test(item.rest), time: times[i] })}</div>`).join("")}</div>`;
    }).join("")}</div>`;
  },
  blocks: (args, items, t) => {
    // blocks 24 ;; Day one | Month 12 | Month 24, then fills: - @cue lemon 3
    const [o, rest] = options(args);
    const [count, labels] = rest.split(/\s*;;\s*/);
    const fills = [];
    for (const item of items) for (let i = 0; i < Number(item.rest); i++) fills.push([item.color ?? "green", (item.time ?? t + 0.6) + i * Number(o.pace ?? 0.12)]);
    return `<div${fx(t)}><div class="blocks">${Array.from({ length: Number(count) }, (_, i) => `<div style="background:${block("track")}">${fills[i] ? `<i style="background:${block(fills[i][0])}"${fx(fills[i][1], "grow", 0.3)}></i>` : ""}</div>`).join("")}</div>${labels ? `<div class="blabels sub">${cells(labels).map((l) => `<span>${inline(l)}</span>`).join("")}</div>` : ""}</div>`;
  },
  table: (args, items, t) => table(args, items, t),
  statement: (args, items, t) => table(args, items, t, "st"),
  journal: (args, items, t) => {
    const times = step(items, t + 0.3, 0.25);
    return `<div class="jr"><table><thead><tr${fx(t, "fade")}><th>${inline(args)}</th><th>Debit</th><th>Credit</th></tr></thead><tbody>${items.map((item, n) => {
      const m = /^(Dr|Cr)\.? (.*?)\s*\|\s*(.*)$/.exec(item.rest);
      if (!m) return fail(`${scene.id}: a journal line should read "Dr Account | amount": ${item.rest}`), "";
      const lit = item.flags.hl === true ? times[n] + 0.5 : item.flags.hl;
      const amount = `<td>${under(inline(m[3], times[n]), lit, 1)}</td>`;
      return `<tr class="${m[1] === "Cr" ? "cr" : ""}${n === items.length - 1 ? " last" : ""}"${fx(times[n], "left")}><td>${under(inline(m[2]), lit)}</td>${m[1] === "Dr" ? `${amount}<td></td>` : `<td></td>${amount}`}</tr>`;
    }).join("")}</tbody></table></div>`;
  },
  tacct: (args, items, t) => {
    // tacct Allowance, then: - left Write-offs | 300 and - right (total) Ending balance | 900
    const times = step(items, t + 0.3, 0.25);
    const side = (which) => items.map((item, n) => {
      const m = /^(left|right)\s+(.*)$/.exec(item.rest);
      if (!m) return fail(`${scene.id}: a T-account line should start with left or right: ${item.rest}`), "";
      if (m[1] !== which) return "";
      const { flags, rest } = take(m[2]);
      const f = { ...item.flags, ...flags };
      const [label, amount] = cells(rest);
      const [ta, value] = takeCue(amount ?? "");
      const lit = f.hl === true ? times[n] + 0.4 : f.hl;
      return `<div class="te${f.total ? " total" : ""}"${fx(times[n])}><span>${under(whole(inline(label)), lit)}</span><span${ta === null ? "" : fx(ta)}>${under(inline(value, times[n]), lit, 1)}</span></div>`;
    }).join("");
    return `<div class="ta"><div class="cap"${fx(t)}>${pair(args, { bold: false })}</div><div class="side">${side("left")}</div><div class="side">${side("right")}</div></div>`;
  },
  doc: (args, items, t) => {
    const times = step(items, t + 0.3, 0.08);
    const [title, sub] = args.split(/\s*;;\s*/);
    return `<div class="doc"${fx(t)}>${title ? `<h3>${inline(title)}</h3>` : ""}${sub ? `<div class="sub">${inline(sub)}</div>` : ""}${items.map((item, n) => {
      const f = item.flags;
      const lit = f.hl === true ? times[n] + 0.4 : f.hl;
      const own = cells(item.rest);
      return `<div class="dl${f.total ? " total" : ""}${f.label ? " label" : ""}"${fx(times[n], "fade")}>${own.map((c, place) => { const [tc, r] = takeCue(c); return `<span${tc === null ? "" : fx(tc)}>${under(whole(inline(r, times[n])), lit, place)}</span>`; }).join("")}</div>`;
    }).join("")}</div>`;
  },
  code: (args, items, t) => {
    // code The query, then: - @a SELECT customer_id and - @b (hl@c) > , SUM(total), where each > is an indent of two spaces
    const times = step(items, t + 0.2, 0.08);
    return `<div class="query">${args ? `<div class="cap"${fx(t)}>${inline(args)}</div>` : ""}${items.map((item, n) => {
      const [, indent, line] = /^((?:> )*)(.*)$/.exec(item.rest);
      if (indent.length + line.replace(/==(?:@\w+(?:[+-][\d.]+)?!? )?/g, "").length > 56) fail(`${scene.id}: a line of code this long is hard to read (56 characters at most): ${line}`);
      const lit = item.flags.hl === true ? times[n] + 0.4 : item.flags.hl;
      return `<div${fx(times[n], "fade")}>${"  ".repeat(indent.length / 2)}${under(inline(line, times[n]), lit)}</div>`;
    }).join("")}</div>`;
  },
  stack: (args, items, t, width) => {
    // stack max=2000 Standalone prices: $2,000, then: - @a blue 800 $800 ;; Phone
    const [o, label] = options(args);
    // A dashed line at a value: - (mark) @line 90000 90% line
    const marks = items.filter((item) => item.flags.mark);
    const parts = items.filter((item) => !item.flags.mark).map((item) => ({ ...item, value: Number(/^[\d.]+/.exec(item.rest)?.[0] ?? 0), body: item.rest.replace(/^[\d.]+\s*/, "") }));
    const sum = parts.reduce((s, p) => s + p.value, 0);
    const max = Number(o.max ?? sum);
    if (sum > max * 1.001) fail(`${scene.id}: a stack's parts add up to ${sum}, over its max of ${max}`);
    const times = step(parts, t + 0.3, 0.3);
    // A bar is a row of fine lines. Each part takes its share of them, and one line is left out between two parts.
    const all = Math.round((width - THIN) / APART) + 1;
    const x = (n) => Math.round((n * (width - THIN)) / (all - 1));
    let reached = 0, end = 0;
    const lines = [], labels = [];
    parts.forEach((p, n) => {
      reached += p.value;
      const from = end;
      end = Math.min(Math.max(Math.round((reached / max) * all), from + 1), all);
      const last = parts[n + 1] && end - from > 2 ? end - 1 : end;
      const path = Array.from({ length: Math.max(last - from, 1) }, (_, i) => `M${x(from + i) - x(from) + THIN / 2} 0V${TALL}`).join("");
      lines.push(`<svg class="lines ${p.flags.hatch ? "hatch" : (p.color ?? "gray")}" style="left:${px(x(from))}" width="${x(Math.max(last - 1, from)) - x(from) + THIN}" height="${TALL}"${fx(times[n], "sweep")}><path d="${path}" /></svg>`);
      const over = x(from) + Math.max(...p.body.split(/;;|\/\//).map(wideOf)) > width; // a label with no room to its right ends where the bar does
      if (p.body) labels.push(`<div class="${over ? "at-end" : ""}" style="margin-left:${px(over ? 0 : x(from))}"${fx(after(times[n], 0.35), "fade")}>${pair(p.body)}</div>`);
    });
    for (const mark of marks) {
      const [, value, words] = /^([\d.]+)\s*(.*)$/.exec(mark.rest);
      lines.push(`<div class="at" style="left:${px((value / max) * width)}"${fx(mark.time ?? t + 0.5, "fade")}><b>${inline(words)}</b></div>`);
    }
    return `<div class="stk">${label ? `<div class="cap"${fx(t)}>${pair(label, { bold: false })}</div>` : ""}<div class="bar" style="width:${px(width)}">${lines.join("")}</div>${labels.length ? `<div class="under">${labels.join("")}</div>` : ""}</div>`;
  },
  columns: (args, items, t, width) => {
    // columns h=460 $ stacked, then a legend line and: - @a Year 1 | 400 | 200
    const [o, words] = options(args);
    const sign = words.includes("$") ? "$" : "";
    const stacked = words.includes("stacked");
    const quiet = words.includes("bare"); // no amounts over the columns
    const legend = items.filter((i) => i.flags.legend);
    const data = items.filter((i) => !i.flags.legend).map((i) => ({ ...i, own: cells(i.rest) }));
    const series = legend.map((l, n) => ({ color: l.color ?? ["green", "gray", "dark"][n], label: l.rest }));
    const height = Number(o.h ?? 480);
    const values = data.map((d) => d.own.slice(1).map((v) => { const [tv, r] = takeCue(v); const { bare, write } = amountOf(r), value = Number(bare.replace(/[$,%]/g, "")); return { tv, value, text: write(/[^\d.,-]/.test(bare) ? bare : money(value, sign)) }; }));
    const high = Number(o.max ?? Math.max(...values.map((v) => (stacked ? v.reduce((s, x) => s + x.value, 0) : Math.max(...v.map((x) => x.value))))));
    const slot = width / data.length;
    const room = height - LINE - 8;
    const times = step(data, t + 0.35, 0.18);
    // A part too short for its amount: the amounts of that part go beside the columns, or over them if it is the top part, all of them, so they match.
    const beside = series.map((_, i) => stacked && values.some((v) => v[i]?.value && (v[i].value / high) * room < LINE + 4));
    let html = "";
    data.forEach((d, n) => {
      const list = values[n];
      const wide = Math.min(slot * 0.72, (stacked ? 1 : list.length) * 220);
      const left = n * slot + (slot - wide) / 2;
      let base = 0;
      list.forEach((v, s) => {
        const tall = v.value ? Math.max((v.value / high) * room, EDGE.size) : 0;
        const w = stacked ? wide : wide / list.length - 6;
        const x = stacked ? left : left + s * (wide / list.length) + 3;
        const when = v.tv ?? times[n] + s * 0.15;
        const color = d.color && !series[s] ? d.color : series[s]?.color ?? "gray";
        html += `<div class="colbar" style="left:${px(x)};width:${px(w)};top:${px(LINE + 8 + room - base - tall)};height:${px(tall)};background:${column(color)}"${fx(when, "up")}></div>`;
        if (!quiet && beside[s] && s === series.length - 1) html += `<div class="val" style="left:${px(x - 60)};width:${px(w + 120)};top:${px(room - base - tall + 4)}"${fx(after(when, 0.35), "fade")}>${inline(v.text)}</div>`;
        else if (!quiet && beside[s]) html += `<div class="val" style="left:${px(x + w + 18)};width:${px((slot - wide) / 2 - 18)};text-align:left;top:${px(Math.min(LINE + 8 + room - base - tall / 2 - LINE / 2, height - LINE - 4))}"${fx(after(when, 0.35), "fade")}>${inline(v.text)}</div>`;
        else if (!quiet) html += `<div class="val" style="left:${px(x - 60)};width:${px(w + 120)};top:${px(stacked ? LINE + 8 + room - base - tall / 2 - LINE / 2 : room - tall - 2)}"${fx(after(when, 0.35), "fade")}>${inline(v.text)}</div>`;
        if (stacked) base += tall;
      });
      html += `<div class="lab" style="left:${px(n * slot + 20)};width:${px(slot - 40)};top:${px(height + GAP)}"${fx(times[n], "fade")}>${inline(d.own[0])}</div>`;
    });
    return `${series.length ? `<div class="legend"${fx(t, "fade")}>${series.map((s) => `<span><i style="background:${BODY[s.color]};border-top:${EDGE.size}px solid ${EDGE[s.color]}"></i>${inline(s.label)}</span>`).join("")}</div>` : ""}<div class="plot" style="height:${height + GAP + LINE * Number(o.lines ?? Math.max(...data.map((d) => linesIn(d.own[0], slot - 40))))}px;width:${px(width)}">${html}<div class="base" style="top:${height}px"${fx(t, "fade")}></div></div>`;
  },
  bridge: (args, items, t, width) => {
    // bridge h=520 $, then: - @a (start) Net income | 500, - Depreciation | +80, - (total) Cash | 640
    const [o, words] = options(args);
    const sign = words.includes("$") ? "$" : "";
    const height = Number(o.h ?? 500);
    let level = 0;
    const bars = items.map((item) => {
      const [label, amount] = cells(item.rest);
      const { bare, write } = amountOf(amount), value = Number(bare.replace(/[$,+]/g, ""));
      const whole = item.flags.start || item.flags.total;
      const from = whole ? 0 : level;
      if (item.flags.total && Math.abs(level - value) > 0.51) fail(`${scene.id}: the bridge reaches ${level}, not ${value}`);
      level = whole ? value : level + value;
      return { ...item, label, value, write, from, to: level, whole };
    });
    const high = Number(o.max ?? Math.max(...bars.flatMap((b) => [b.from, b.to])));
    const low = Number(o.min ?? Math.min(0, ...bars.flatMap((b) => [b.from, b.to])));
    const top = LINE + 14;
    const y = (v) => top + ((high - Math.max(v, low)) / (high - low)) * (height - top);
    const slot = width / bars.length;
    const times = step(bars, t + 0.3, 0.3);
    let html = "";
    bars.forEach((b, n) => {
      const upper = y(Math.max(b.from, b.to));
      const tall = Math.max(y(Math.min(b.from, b.to)) - upper, EDGE.size);
      const color = b.color ?? (b.whole || b.value < 0 ? "gray" : "green");
      const down = b.to < b.from; // the line goes where the step ends
      html += `<div class="brbar" style="left:${px(n * slot + slot * 0.13)};width:${px(slot * 0.74)};top:${px(upper)};height:${px(tall)};background:${column(color, down)};transform-origin:center ${down ? "top" : "bottom"}"${fx(times[n], "up")}></div>`;
      html += `<div class="val" style="left:${px(n * slot)};width:${px(slot)};top:${px(upper - LINE - 8)}"${fx(after(times[n], 0.3), "fade")}>${inline(b.write(b.whole ? money(b.value, sign) : `${b.value < 0 ? "-" : "+"}${money(Math.abs(b.value), sign)}`))}</div>`;
      html += `<div class="lab" style="left:${px(n * slot + 20)};width:${px(slot - 40)};top:${px(height + GAP)}"${fx(times[n], "fade")}>${inline(b.label)}</div>`;
    });
    return `<div class="plot" style="height:${height + GAP + LINE * Number(o.lines ?? Math.max(...bars.map((b) => linesIn(b.label, slot - 40))))}px;width:${px(width)}">${html}<div class="base" style="top:${px(y(Math.max(low, 0)))}"${fx(t, "fade")}></div></div>`;
  },
  chart: (args, items, t, width) => {
    // chart h=560 x=0..24 y=0..1800:600 $ xt="0 Day one, 12 Month 12, 24 Month 24"
    const [o, words] = options(args);
    const sign = words.includes("$") ? "$" : "";
    const H = Number(o.h ?? 580);
    const X = scaleOf(o.x), Y = scaleOf(o.y);
    const ticks = o.xt ? o.xt.split(/,\s*/).map((s) => [Number(/^[\d.]+/.exec(s)[0]), s.replace(/^[\d.]+\s*/, "")]) : [];
    const ending = items.filter((i) => /^(\w+ )?(line|hline|dot)/.test(i.rest) && / ;; /.test(i.rest) && !/\bat=/.test(i.rest)).flatMap((i) => i.rest.split(" ;; ")[1].split(" // "));
    const right = Number(o.right ?? (ending.length ? Math.max(...ending.map(wideOf)) + 40 : ticks.length ? wideOf(ticks.at(-1)[1]) / 2 + 10 : 20));
    const leftPad = Number(o.left ?? Math.max(...[Y.low, Y.high].map((v) => wideOf(money(v, sign)))) + 40);
    const x = (v) => leftPad + ((v - X.low) / (X.high - X.low)) * (width - leftPad - right);
    const y = (v) => 16 + ((Y.high - v) / (Y.high - Y.low)) * (H - 100);
    let html = "";
    for (let v = Y.low; v <= Y.high + 1e-6; v += Y.by) html += `<path class="gr" d="M${x(X.low)} ${y(v)}H${x(X.high)}" /><text class="ax" x="${leftPad - 18}" y="${y(v) + 15}" text-anchor="end">${money(Math.round(v * 100) / 100, sign)}${words.includes("%") ? "%" : ""}</text>`;
    ticks.forEach(([v, label], n) => (html += `<text class="ax" x="${x(v)}" y="${H - 18}" text-anchor="${n === 0 ? "start" : n === ticks.length - 1 && right < 60 ? "end" : "middle"}">${escape(label)}</text>`));
    html = `<g${fx(t, "fade")}>${html}</g>`;
    const painted = items.some((i) => /^area\b/.test(i.rest)); // where a label may sit on a color
    const drawn = items.flatMap((i) => /\bline\s/.exec(i.rest.split(" ;; ")[0]) ? [[...i.rest.split(" ;; ")[0].matchAll(/(?<![\w=.,-])(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [x(+m[1]), y(+m[2])])] : []);
    // How far to move a label placed with at=, so that its words and the lines have 12 px between them
    const nudge = (left, base, rows, dash) => {
      const wide = dash + Math.max(...rows.map(wideOf)), low = /[gjpqy,;()$]/.test(rows.at(-1)) ? 8 : 0, end = base + (rows.length - 1) * LINE;
      const clear = (by) => drawn.every((line) => line.slice(1).every((b, i) => {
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
    const pointing = ([left, top, right, bottom], own, to) => {
      const cross = (p, q, a, b) => { const side = (u, v, w) => Math.sign((v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])); return side(p, q, a) !== side(p, q, b) && side(a, b, p) !== side(a, b, q); };
      const spots = own.slice(1).flatMap((b, i) => { const a = own[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) || 1; return Array.from({ length: n + 1 }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); });
      const aims = to === undefined ? spots : [spots.reduce((best, s) => (Math.abs(s[0] - x(+to)) < Math.abs(best[0] - x(+to)) ? s : best))];
      const ways = [[(left + right) / 2, top - 12, 0, -1], [(left + right) / 2, bottom + 12, 0, 1], [left - 14, (top + bottom) / 2, -1, 0], [right + 14, (top + bottom) / 2, 1, 0]].flatMap(([a, b, outX, outY]) => aims.map((aim) => {
        const far = Math.hypot(aim[0] - a, aim[1] - b), out = ((aim[0] - a) * outX + (aim[1] - b) * outY) / far;
        return { from: [a, b], aim, far, ok: far >= 66 && out > 0.5 && !drawn.some((line) => line.slice(1).some((q, i) => !(own.some((s) => s[0] === q[0] && s[1] === q[1]) && own.some((s) => s[0] === line[i][0] && s[1] === line[i][1])) && cross([a, b], aim, line[i], q))) };
      })).filter((w) => w.ok);
      return ways.length ? ways.reduce((best, w) => (w.far < best.far ? w : best)) : null;
    };
    const times = step(items, t + 0.4, 0.5);
    // (ring@cue), (hl@cue), and (line@cue) put a circle, a highlight, or a line on a label's words.
    const marked = (flags, i) => (i ? "" : [["ring", "circle"], ["hl", "highlight"], ["line", "line"]].filter(([flag]) => typeof flags[flag] === "number").map(([flag, style]) => stroke(flags[`${flag}Style`] ?? style, flags[flag], { svg: true })).join(""));
    items.forEach((item, n) => {
      const [spec, text] = item.rest.split(/\s*;;\s*/);
      const [oo, body] = options(spec);
      // The pen's notes on a chart: a ring around a point or a date, an arrow from words to a point, a measure between two points, and words alone.
      const noted = /^(ring|arrow|span|note)\s+(.*)$/.exec(body);
      if (noted) {
        const time = times[n], seed = `${scene.id}${n}`, ends = [...noted[2].matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [x(+m[1]) + Number(oo.dx ?? 0), y(+m[2]) + Number(oo.dy ?? 0)]);
        const draws = (shape, how) => stroke("circle", time, { svg: true, stay: shape === "arrow", seed, shape, ...how });
        // "date 8" is the label on the axis at 8
        const date = /(?:^| )date (-?[\d.]+)$/.exec(noted[2]), label = date && ticks.find(([v]) => v === +date[1])?.[1];
        if (date && !label) return fail(`${scene.id}: the chart has no date at ${date[1]} for the pen`);
        let place = ends[0], anchor = oo.anchor ?? "start", late = 0;
        if (noted[1] === "ring") {
          const w = Number(oo.w ?? (date ? wideOf(label) : 70)), h = Number(oo.h ?? (date ? 40 : 56)), [cx, cy] = date ? [x(+date[1]), H - 30] : ends[0];
          html += draws("circle", { at: [{ x: cx - w / 2, y: cy - h / 2, w, h }], padX: date ? 26 : 12 });
          if (text) place = [cx + w / 2 + 34, cy + 13];
        } else if (noted[1] === "arrow") {
          // Its words stand where it starts. It is aimed at the middle of its target, a point or a date, and stops just short of it.
          const from = ends[0], to = date ? [x(+date[1]), H - 30] : ends[1], left = to[0] < from[0];
          if (!to) return fail(`${scene.id}: an arrow needs two points, or a point and a date: ${item.rest}`);
          const gap = Number(oo.gap ?? 16), w = (date ? wideOf(label) : 0) + gap * 2, h = (date ? 34 : 0) + gap * 2;
          html += draws("arrow", { at: [from, to], bend: Number(oo.bend ?? (left ? 0.16 : -0.16)), ...(gap ? { stop: { x: to[0] - w / 2, y: to[1] - h / 2, w, h } } : {}) });
          anchor = oo.anchor ?? (left ? "start" : "end");
          place = [from[0] + (anchor === "start" ? 14 : -14), from[1] + 13];
          if (oo.over) [anchor, place] = ["middle", [from[0], from[1] - 20 - (text.split(" // ").length - 1) * LINE]]; // the words stand over the start of an arrow that points down
        } else if (noted[1] === "span") {
          html += draws("arrow", { at: ends, bend: 0, both: true });
          anchor = oo.anchor ?? "end"; late = 0.2;
          place = [(ends[0][0] + ends[1][0]) / 2 + (anchor === "start" ? 24 : -24), (ends[0][1] + ends[1][1]) / 2 + 13];
        }
        if (text) html += `<g${fx(after(time, late), "fade")}>${text.split(" // ").map((line, i) => `${marked(item.flags, i)}<text x="${place[0]}" y="${place[1] + i * LINE}" text-anchor="${anchor}" font-weight="500"${item.flags.hl ? "" : ' class="clear"'}>${escape(line)}</text>`).join("")}</g>`;
        return;
      }
      const kind = /^(line|area|dot|hline|vline)\s*/.exec(body);
      const color = item.color ?? kind?.color ?? "green";
      if (!kind) return fail(`${scene.id}: a chart item should be a line, area, dot, hline, or vline, or one of the pen's (ring, arrow, span, note): ${item.rest}`);
      const m = new RegExp(`^(${COLORS})\\s+`).exec(body.slice(kind[0].length));
      const hue = m?.[1] ?? color;
      const tail = body.slice(kind[0].length + (m?.[0].length ?? 0)).trim();
      const points = tail.split(/\s+/).map((p) => p.split(",").map(Number));
      const time = times[n];
      const path = points.map(([a, b], i) => `${i ? "L" : "M"}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join("");
      const duration = Number(oo.dur ?? 1.6);
      let at = oo.at?.split(",").map(Number);
      let anchor = "start", dx = 0, dy = 15, later = 0.3;
      if (kind[1] === "line") {
        html += `<path d="${path}" fill="none" stroke="${HUES[hue]}" stroke-width="8" stroke-linejoin="round" stroke-linecap="${oo.dash ? "butt" : "round"}" pathLength="1000" ${oo.dash ? `stroke-dasharray="${oo.dash === "1" ? "14 10" : oo.dash}"${fx(time, "fade")}` : `style="stroke-dasharray:1000 1000"${fx(time, "draw", duration)}`} />`;
        at ??= points.at(-1); if (!oo.at) dx = 20;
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
      const rows = text ? text.split(" // ") : [], by = text && oo.at && kind[1] !== "area" ? nudge(x(at[0]) + dx, y(at[1]) + dy, rows, 0) : 0;
      // A line's label placed with at= has an arrow to its line, in the line's color. Where a chart has more than one line and no room for it, a small square of that color goes before the label.
      let key = 0;
      if (text && oo.at && kind[1] === "line") {
        const left = x(at[0]) + dx, base = y(at[1]) + dy + by, way = pointing([left, base - 27, left + Math.max(...rows.map(wideOf)), base + (rows.length - 1) * LINE + 4], points.map((p) => [x(p[0]), y(p[1])]), oo.to);
        if (way) html += stroke("circle", after(time, later), { svg: true, stay: true, seed: `${scene.id}${n}`, shape: "arrow", color: HUES[hue], at: [way.from, way.aim], bend: Number(oo.bend ?? (way.aim[0] < way.from[0] ? 0.16 : -0.16)), stop: { x: way.aim[0] - 16, y: way.aim[1] - 16, w: 32, h: 32 } });
        else if (oo.to) fail(`${scene.id}: the label "${text}" has no clear way to its line at ${oo.to}`);
        else if (drawn.length > 1) key = 34;
      }
      if (text) html += `<g${fx(after(time, later), "fade")}>${key ? `<rect x="${x(at[0]) + dx - key}" y="${y(at[1]) + dy + by - 23}" width="20" height="20" rx="4" fill="${HUES[hue]}" />` : ""}${text.split(" // ").map((line, i) => `${marked(item.flags, i)}<text x="${x(at[0]) + dx}" y="${y(at[1]) + dy + by + i * LINE}" text-anchor="${anchor}" font-weight="500"${kind[1] === "area" || painted || item.flags.hl ? "" : ' class="clear"'}>${escape(line)}</text>`).join("")}</g>`;
    });
    return `<svg class="line" viewBox="0 0 ${width} ${H}" width="${width}" height="${H}">${html}</svg>`;
  },
  timeline: (args, items, t, width) => {
    // timeline 0..24, then: - @a 0 Day one ;; Contract signed, - @b span green 3..9 Service, and - @c year gray 0..12 Year 1,
    // which puts a band for the year in place of the line, with its name where it starts
    const [o, words] = options(args);
    const { low, high } = scaleOf(words.split(/\s/)[0]);
    const pad = Number(o.pad ?? 130);
    const at = (v) => pad + ((v - low) / (high - low)) * (width - 2 * pad);
    const events = items.filter((i) => !/^(span|year)\b/.test(i.rest)).map((i) => /^(-?[\d.]+)\s*(\^)?\s*(.*)$/.exec(i.rest)).filter(Boolean);
    const near = (which) => { const xs = events.filter((e) => Boolean(e[2]) === which).map((e) => at(+e[1])).sort((a, b) => a - b); return Math.min(460, ...xs.slice(1).map((x, n) => x - xs[n] - 24)); };
    const own = { up: Number(o.w ?? Math.max(near(true), 200)), down: Number(o.w ?? Math.max(near(false), 200)) };
    const tall = (which) => Math.max(0, ...events.filter((e) => Boolean(e[2]) === (which === "up")).map((e) => { const [oo, body] = options(e[3]); return linesIn(body, Number(oo.w ?? own[which])) * (LINE + 1); }));
    const lines = { up: Number(o.up ?? tall("up")), down: Number(o.down ?? tall("down")) };
    const spans = items.filter((i) => /^span\b/.test(i.rest)), years = items.filter((i) => /^year\b/.test(i.rest)), YEAR = 54;
    const over = years.length ? YEAR / 2 - 4 + (spans.length ? 10 : 0) : 0, under = years.length ? 12 : 0; // how much further the years reach than the line and its ticks
    const rows = Math.max(0, ...spans.map((s) => Number(options(s.rest)[0].row ?? 1)));
    const bar = 76;
    const clear = 32; // from a label above the axis to the bands, or to the axis
    const axis = lines.up + rows * (bar + 10) + (lines.up ? clear : 16) + 10 + over;
    const times = step(items, t + 0.5, 0.25);
    // The line is light gray, and black reaches each event as the voice does.
    let html = years.length ? "" : `<div class="axis ahead" style="top:${axis}px"${fx(t, "fade")}></div>`;
    const stops = years.length ? [] : items.map((item, n) => ({ x: at(Number(/^-?[\d.]+/.exec(item.rest)?.[0] ?? NaN)), t: times[n] })).filter((s) => Number.isFinite(s.x)).sort((a, b) => a.t - b.t || a.x - b.x);
    const last = Math.max(...stops.map((s) => s.x));
    let reach = 0;
    if (!stops.length && !years.length) html += `<div class="axis" style="top:${axis}px"${fx(t, "grow", 0.8)}></div>`;
    for (const s of stops) {
      const to = s.x === last ? width : s.x + 2;
      if (to <= reach) continue;
      html += `<div class="axis" data-hide="1" style="top:${axis}px;left:${px(reach)};right:auto;width:${px(to - reach)}"${fx(Math.max(t, s.t - 0.25), "grow", 0.55)}></div>`;
      reach = to;
    }
    items.forEach((item, n) => {
      if (years.includes(item)) {
        const m = new RegExp(`^year\\s+(?:(${COLORS})\\s+)?(-?[\\d.]+)\\.\\.(-?[\\d.]+)\\s*(.*)$`).exec(item.rest);
        if (!m) return fail(`${scene.id}: a year should read "year gray 0..12 Year 1": ${item.rest}`);
        const from = +m[2] <= low ? 0 : at(+m[2]), to = +m[3] >= high ? width : at(+m[3]) - 4;
        const color = m[1] ?? "gray", ticked = events.some((e) => +e[1] === +m[2]); // a tick marks where it begins, so it needs no line of its own
        const fill = color === "gray" ? "linear-gradient(to right, #e7eaed, #f3f4f6)" : `linear-gradient(to right, ${BODY[color]}, ${PALE[color]})`; // paler than a gray period, which may stand over it
        html = `<div class="span year" style="background:${ticked ? "" : `linear-gradient(${EDGE[color]}, ${EDGE[color]}) left / ${EDGE.size}px 100% no-repeat, `}${fill};left:${px(from)};width:${px(to - from)};top:${axis + 2 - YEAR / 2}px;height:${YEAR}px"${fx(times[n], "grow", 0.7)}><span${fx(times[n] + 0.4, "fade")}>${inline(m[4])}</span></div>${html}`;
        return;
      }
      if (spans.includes(item)) {
        const [oo, body] = options(item.rest.replace(/^span\s*/, ""));
        const m = new RegExp(`^(?:(${COLORS})\\s+)?(-?[\\d.]+)\\.\\.(-?[\\d.]+)\\s*(.*)$`).exec(body);
        if (!m) return fail(`${scene.id}: a span should read "span lemon 3..9 Label": ${item.rest}`);
        const row = Number(oo.row ?? 1);
        const from = at(+m[2]) - EDGE.size / 2, w = at(+m[3]) - at(+m[2]) - 4;
        html += `<div class="span" style="background:${band(m[1] ?? "gray")};left:${px(from)};width:${px(w)};top:${axis - over - 8 - row * (bar + 10)}px;height:${bar}px"${fx(times[n], "grow", 0.7)}><i class="drift ${m[1] ?? "gray"}"><i data-run="${Math.round(w) + DRIFT}" data-hide="1"${fx(times[n] + 0.4, "pass")}></i></i><span${fx(times[n] + 0.4, "fade")}>${inline(m[4])}</span></div>`;
        return;
      }
      const m = /^(-?[\d.]+)\s*(\^)?\s*(.*)$/.exec(item.rest);
      if (!m) return fail(`${scene.id}: a timeline event should start with its position: ${item.rest}`);
      const [oo, body] = options(m[3]);
      const x = at(+m[1]);
      let w = Number(oo.w ?? own[m[2] ? "up" : "down"]);
      // Near an end, a label that fits between its tick and the edge still sits under its tick.
      const half = Math.min(x, width - x);
      if (half < w / 2 && Math.max(...body.split(/\s*;;\s*/).map(wideOf)) / 2 + 6 <= half) w = 2 * half;
      const left = Math.min(Math.max(x - w / 2, 0), width - w);
      const align = left === 0 && x < w / 2 - 20 ? "left" : left === width - w && x > left + w / 2 + 20 ? "right" : "center";
      const tick = `style="left:${px(x - 2.5)};${years.length ? `top:${axis + 2 - YEAR / 2}px;height:${YEAR}px` : `top:${axis - 13}px;height:31px`}"`;
      html += `<div class="tick ahead" ${tick}${fx(t, "fade")}></div><div class="tick" data-hide="1" ${tick}${fx(times[n] + 0.1, "fade", 0.3)}></div>`;
      html += `<div class="ev" style="left:${px(left)};width:${w}px;text-align:${align};${m[2] ? `bottom:${lines.down + 41 + under + over + rows * (bar + 10) + clear}px` : `top:${axis + 38 + under}px`}"${fx(times[n])}>${pair(body, { time: times[n] })}</div>`;
    });
    return `<div class="tl" style="height:${axis + 41 + under + lines.down}px;width:${px(width)}">${html}</div>`;
  },
  // Questions with a yes or a no, in order. "stairs" goes down a step for each yes, and "fork" is a line that goes on for each
  // yes, with a branch for each no. Both take the lines of a flow: - @q1 Is it probable? | @n1 No > Disclose it   and at the
  // end   - @fin (end) Accrue it. (no) in front of a question says that the story leaves there, so nothing past it lights up.
  // Stairs take a last line   - @sep (note) Reported separately   which the pen writes over the last step, with an arrow down to it.
  stairs: (args, all, t, width) => {
    const items = all.filter((item) => !item.flags.note), notes = all.filter((item) => item.flags.note);
    const { steps, left } = asks(items, t), n = steps.length, gap = 6, w = (width - gap * (n - 1)) / n, L = 45, DISC = 62, IN = 50, FADE = 180, FLOOR = 96;
    const rise = Number(options(args)[0].rise ?? (n > 3 ? 124 : 150));
    const room = (i) => w - (i ? IN : 0) - 12, lines = (s, i) => s.words.split(/\s*;;\s*/).reduce((sum, part) => sum + linesIn(part, room(i)), 0);
    const top = Math.max(...steps.map((s, i) => lines(s, i) * L + 14 + (s.end ? 0 : DISC) - i * rise)), tall = top + (n - 1) * rise + FLOOR;
    const fill = (edge, body) => `linear-gradient(${edge}, ${edge}) top / 100% 4px no-repeat, linear-gradient(to bottom, ${body}, #ffffff)`;
    const drop = (yes) => `<svg width="24" height="${rise}"><path d="M12 5V${rise - 16}M3 ${rise - 25}L12 ${rise - 16}L21 ${rise - 25}" /><text x="12" y="${rise / 2 + 7}">${yes}</text></svg>`; // from the end of one step to the start of the next
    return `<div class="stairs" style="width:${px(width)};height:${px(tall)}">${steps.map((s, i) => {
      const x = i * (w + gap), y = top + i * rise, lit = i <= left, at = `left:${px(x)};top:${px(y)};width:${px(w)};height:${s.end ? FLOOR : FADE}px`;
      const said = notes.map((note) => { // over the words of the last step, and lined up with them
        const rows = note.rest.split(" // "), over = y - 10 - lines(s, i) * L, x1 = x + IN;
        return `<svg class="noted" width="${px(width)}" height="${px(tall)}">${stroke("circle", note.time ?? s.time + 1, { svg: true, stay: true, shape: "arrow", seed: note.rest, at: [[x1 + 132, over - 104], [x1 + 104, over - 8]], bend: -0.2 })}<g${fx(note.time ?? s.time + 1, "fade")}>${rows.map((row, r) => `<text x="${x1}" y="${over - 126 - (rows.length - 1 - r) * L}">${escape(row)}</text>`).join("")}</g></svg>`;
      });
      return `<div class="tread" style="${at};background:${fill("var(--ahead)", "#f1f3f5")}"></div>`
        + (lit ? `<div class="tread" data-hide="1" style="${at};background:${fill(EDGE[s.end ? "green" : "gray"], s.end ? BODY.green : "#e1e4e8")}"${fx(s.time, "sweep", 0.8)}></div>` : "")
        + `<div class="ask" style="left:${px(x + (i ? IN : 0))};bottom:${px(tall - y + 10)};width:${px(room(i))}">${s.end ? "" : numbered(i, lit && s.time)}${askedWords(s, lit)}</div>`
        + (s.no ? `<div class="no" style="left:${px(x + 22)};top:${px(y + 20)};width:${px(w - 80)}"${fx(s.when)}>${s.no}: ${pair(s.result.rest, { bold: false })}</div>` : "")
        + (s.end ? said.join("") : [["", 0], ...(i < left ? [[" on", 1]] : [])].map(([on, goes]) => `<div class="yes${on}"${goes ? ' aria-hidden="true" data-hide="1"' : ""} style="left:${px(x + w + gap / 2 - 50)};top:${px(y)};height:${px(rise)}"${goes ? fx(steps[i + 1].time - 0.25, "bob") : ""}>${drop(s.yes)}</div>`).join(""));
    }).join("")}</div>`;
  },
  fork: (args, items, t, width) => {
    const { steps, left } = asks(items, t), o = options(args)[0], R = 31, L = 57, branch = Number(o.branch ?? 860);
    let y = R; const rows = steps.map((s) => { const at = y, no = at + Math.max(86, (s.words.split(/\s*;;\s*/).length - 1) * L + 80); y = no + 128; return { ...s, at, no: s.no && no, word: s.no }; });
    const last = rows.at(-1), tall = last.at + R + 4, line = (from, to) => `top:${px(from)};height:${px(to - from)}`;
    const reached = Math.min(left, rows.length - 1);
    return `<div class="fork" style="width:${px(width)};height:${px(tall)}"><div class="thread" style="${line(R, last.at)}"></div>`
      + rows.slice(0, reached).map((s, i) => `<div class="thread lit-on" data-hide="1" style="${line(s.at, rows[i + 1].at)}"${fx(rows[i + 1].time - 0.45, "down", 0.6)}></div>`).join("")
      + `<div class="thread glint" data-hide="1" style="${line(R, rows[reached].at)}" data-run="${rows[reached].at - R + 140}"${fx(rows[reached].time + 0.4, "fall")}><i></i></div>`
      + rows.map((s, i) => {
        const lit = i <= left, out = `M0 0V${s.no - s.at - 50}Q0 ${s.no - s.at} 50 ${s.no - s.at}H${branch}`, tip = `M${branch - 11} ${s.no - s.at - 11}l11 11l-11 11`;
        return (s.no ? `<svg class="branch" style="top:${px(s.at)}" width="${branch + 40}" height="${s.no - s.at + 20}"><path d="${out}${tip}" /></svg>`
          // Where the answer is no, the story leaves: one line runs from the question's circle to the arrow's tip.
          + (i === left ? `<svg class="branch taken" data-hide="1" style="top:${px(s.at)}" width="${branch + 40}" height="${s.no - s.at + 20}"${fx(s.when, "leave", 1.1)}><path d="${out.replace("M0 0", `M0 ${R}`)}" pathLength="1000" /><path d="${tip}" /></svg>` : `<svg class="branch on" data-hide="1" style="top:${px(s.at)}" width="${branch + 40}" height="${s.no - s.at + 20}"${fx(s.when, "sweep", 0.8)}><path d="${out}${tip}" /></svg>`)
          + `<div class="way" style="left:${branch - 70}px;top:${px(s.no - 58)}">${s.word}</div>${i === left ? `<div class="way goes" aria-hidden="true" data-hide="1" style="left:${branch - 70}px;top:${px(s.no - 58)}"${fx(s.when + 0.6, "fade")}>${s.word}</div>` : ""}<div class="out${i === left ? " goes" : ""}" style="left:${branch + 66}px;top:${px(s.no - L / 2)};width:${px(width - branch - 66)}"${fx(s.result.time ?? s.when + 0.3)}>${pair(s.result.rest, { bold: false })}</div>`
          + (i < left ? [false, true] : [false]).map((on) => `<div class="way on-line${on ? " goes" : ""}" style="top:${px((s.no + rows[i + 1].at - R) / 2 - 22)}"${on ? ` aria-hidden="true" data-hide="1"${fx(rows[i + 1].time - 0.25, "fade")}` : ""}><svg width="62" height="45"><text x="31" y="33">${s.yes}</text></svg></div>`).join("") : "")
          + `<div class="stop-at" style="top:${px(s.at - R)}">${s.end ? `<em>${icon("check")}</em>${lit ? `<em class="on end" data-hide="1"${fx(s.time, "pop")}>${icon("check")}</em>` : ""}` : numbered(i, lit && s.time)}</div>`
          + `<div class="ask" style="top:${px(s.at - L / 2)};width:${px(width - 100)}">${askedWords(s, lit)}</div>`;
      }).join("") + `</div>`;
  },
  flow: (args, items, t) => {
    // - @q1 Is it probable? ;; note | No > Disclose it ;; note | Yes   and at the end   - (end) Accrue it
    const times = step(items, t, 0.4);
    const wire = Math.max(200, ...items.map((item) => wideOf(/^(.*?)\s*>/.exec(cells(item.rest)[1] ?? "")?.[1] ?? "") + 60));
    return `<div class="flow" style="--wire:${px(wire)}">${items.map((item, n) => {
      const last = n === items.length - 1;
      if (item.flags.end) return `<div class="gend"${fx(times[n])}>${pair(item.rest)}</div>`;
      const [question, side, onward] = cells(item.rest);
      const [ts, answer] = takeCue(side ?? "");
      const m = /^(.+?)\s*>\s*(.*)$/.exec(answer);
      const result = m && take(m[2]);
      const when = ts ?? result?.time ?? times[n] + 0.9;
      const down = item.flags.down === undefined ? times[n + 1] : item.flags.down;
      return `<div class="gate"><div class="qbox"${fx(times[n])}>${pair(question, { bold: false })}</div>${m ? `<div class="wire"${fx(when, "fade")}><span>${escape(m[1])}</span></div><div class="out"${fx(result.time ?? when + 0.15, "left")}>${pair(result.rest, { bold: false })}</div>` : ""}</div>${last ? "" : `<div class="down"${fx(typeof down === "number" ? down - 0.1 : when, "fade")}><span>${onward ?? (m ? (/^yes/i.test(m[1]) ? "No" : "Yes") : "")}</span></div>`}`;
    }).join("")}</div>`;
  },
  tree: (args, items, t) => {
    // Nested by two spaces a level.
    const times = step(items, t, 0.2);
    const nodes = items.map((item, n) => ({ ...item, time: times[n], kids: [] }));
    const roots = [];
    const trail = [];
    for (const node of nodes) {
      (node.depth ? trail[node.depth - 1].kids : roots).push(node);
      trail[node.depth] = node;
    }
    const draw = (node, top) => `<div class="tn">${top ? "" : `<i class="wh"${fx(node.time, "fade")}></i><i class="wv"${fx(node.time, "fade")}></i>`}<div class="tb"${fx(node.time)}>${pair(node.rest, { bold: top || / ;; /.test(node.rest) })}</div>${node.kids.length ? `<div class="tk"><i class="stem"${fx(node.kids[0].time, "fade")}></i>${node.kids.map((kid) => draw(kid, false)).join("")}</div>` : ""}</div>`;
    return `<div class="tree">${roots.map((root) => draw(root, true)).join("")}</div>`;
  },
  icon: (args, items, t) => `<div style="text-align:center;font-size:4em"${fx(t, "pop")}>${inline(args)}</div>`,
  bear: (args, items, t) => {
    const [o, id] = options(args);
    return `<img class="art" src="${bear(id)}" style="height:${o.h ?? 420}px" alt=""${fx(t, "pop")} />`;
  },
  shot: (args, items, t, width) => {
    // shot file.png w=1200 (its own pixels 1600x900), then: - @a box 100,200,300,80 and - @b fill ...
    const [o, file] = options(args);
    const [pw, ph] = pngSize(join(folder, file));
    copyFileSync(join(folder, file), join(out, basename(file)));
    const w = Number(o.w ?? Math.min(width, 1600));
    const k = w / pw;
    return `<div class="shot" style="width:${px(w)};height:${px(ph * k)}"${fx(t)}><img src="${basename(file)}" alt="" />${items.map((item, n) => {
      // A box is numbered in order, or takes the number of the line it goes with, or none: box 100,200,300,80 ;; 2
      const m = /^(box|fill)\s+([\d.]+),([\d.]+),([\d.]+),([\d.]+)(?:\s*;;\s*(\d+|none))?$/.exec(item.rest);
      if (!m) return fail(`${scene.id}: a part of a picture should read "box x,y,width,height": ${item.rest}`), "";
      return `<div class="bx${m[1] === "fill" ? " fillbx" : ""}" style="left:${px(m[2] * k)};top:${px(m[3] * k)};width:${px(m[4] * k)};height:${px(Math.min(m[5], ph - m[3] - 4) * k)}"${fx(item.time ?? t + 1, "fade")}${item.flags.until ? ` data-out="${item.flags.until.toFixed(3)}"` : ""}>${m[1] === "box" && m[6] !== "none" ? `<b>${m[6] ?? n + 1}</b>` : ""}</div>`;
    }).join("")}</div>`;
  },
  svg: (args, items, t, width, raw) => {
    // Any drawing, with data-at="cue+0.5" and data-fx on its parts. Two tags draw amounts as the other blocks do, and one draws a direction:
    // <bar x="0" y="0" width="600" class="green" />, a bar of fine lines (lines="30" sets how many), and
    // <column x="0" y="0" width="230" height="300" class="gray" />, a bar that stands up.
    // <arrow x="150" y="26" width="1418" class="green" data-at="fwd" text="Tracing goes forward" />, a band shaped like an
    // arrow, which grows from its start to its tip at its cue. way="back" points it to the left, and x is its left end.
    // size="44" sets the size of its words, and what follows ;; in them is in regular weight.
    // <pointer from="1420 20" to="1526 62" class="green" data-at="e3+0.4" bend="-0.3" />, the pen's arrow from some words
    // to what they are about, in its color: green, gray, or dark.
    const marked = raw.replace(/<text\b([^>]*?) (ring|hl|line)="([a-z]\w*)([+-][\d.]+)?(?:=([a-z]+))?(\*)?"/gi, (_, attrs, how, cue, offset, style, stay) => `${stroke(style ?? { ring: "circle", hl: "highlight", line: "line" }[how], seconds(cue, offset), { svg: true, stay: Boolean(stay) || how === "line" })}<text${attrs}`);
    const pointed = marked.replace(/<pointer\b([^>]*?)\/>/g, (_, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), [from, to] = [a.from, a.to].map((point) => (point ?? "").split(/[ ,]+/).map(Number)), color = a.class ?? "green", cue = /^(\w+?)([+-][\d.]+)?$/.exec(a["data-at"] ?? "");
      if (!cue || ![from, to].every((point) => point.length === 2 && point.every(Number.isFinite)) || !HUES[color]) return fail(`${scene.id}: a pointer needs from="x y", to="x y", data-at, and green, gray, or dark for its class`), "";
      return stroke("circle", seconds(cue[1], cue[2]), { svg: true, stay: true, shape: "arrow", color: HUES[color], seed: `${scene.id}${a.from}`, at: [from, to], bend: Number(a.bend ?? 0.2) });
    });
    const drawn = pointed.replace(/<(bar|column)\b([^>]*?)\/>/g, (_, tag, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
      const [x, y, w, tall, color] = [+a.x, +a.y, +a.width, +(a.height ?? TALL), a.class ?? "gray"];
      if (![x, y, w, tall].every(Number.isFinite)) return fail(`${scene.id}: a ${tag} needs x, y, and width${tag === "column" ? ", and height" : ""}`), "";
      if (!(tag === "bar" ? ["green", "gray", "dark", "hatch"] : ["green", "gray", "dark"]).includes(color)) return fail(`${scene.id}: a ${tag} cannot be "${color}"`), "";
      const cues = Object.entries(a).filter(([k]) => k.startsWith("data-")).map(([k, v]) => ` ${k}="${v}"`).join("");
      if (tag === "column") return `<foreignObject x="${x}" y="${y}" width="${w}" height="${tall}"${cues}><div style="height:calc(100% - 2px);background:${column(color)}"></div></foreignObject>`; // its foot stops just above the line it stands on
      const n = Math.max(1, Number(a.lines ?? Math.round((w - THIN) / APART) + 1));
      const at = (i) => +(x + THIN / 2 + (n > 1 ? (i * (w - THIN)) / (n - 1) : 0)).toFixed(1);
      return `<g class="lines ${color}"${cues}><path d="${Array.from({ length: n }, (_, i) => `M${at(i)} ${y}v${tall}`).join("")}" /></g>`;
    });
    // <icon name="truck" x="495" y="168" size="52" />, a lucide icon with its middle at x and its top at y.
    // <trail y="268" stops="c1 150, c2 495, c3 840" />, a dot at each stop, joined by small chevrons that point the way.
    // All of it is light gray until black runs along it to reach each dot at its cue.
    // <road y="80" from="166" to="1514" around="840" data-at="truck" />, the same chevrons between two places, with room
    // around what stands on it (around="840 1200" for two). A darker wave keeps running along it. class="green" draws a
    // green one over it at its cue. curve="250 250 360 250 340 110 480 110", in place of y, from, and to, bends it: where
    // it starts, the two points that pull it, and where it ends, as in an SVG path's C.
    // <text ring="cue">, <text hl="cue">, and <text line="cue"> mark a figure, mark words, and draw a line under them.
    let arrows = 0, trails = 0, roads = 0;
    const along = (p) => { // small chevrons along a curve, about 25 px apart, each turned the way it runs
      const spot = (t) => [0, 1].map((i) => (1 - t) ** 3 * p[i] + 3 * (1 - t) ** 2 * t * p[2 + i] + 3 * (1 - t) * t ** 2 * p[4 + i] + t ** 3 * p[6 + i]);
      const spots = Array.from({ length: 401 }, (_, k) => spot(k / 400)), far = [0];
      spots.slice(1).forEach((q, k) => far.push(far[k] + Math.hypot(q[0] - spots[k][0], q[1] - spots[k][1])));
      const n = Math.round(far[400] / 24.6);
      return Array.from({ length: n + 1 }, (_, k) => {
        const i = Math.min(Math.max(far.findIndex((f) => f >= (far[400] * k) / n - 1e-6), 1), 399), [x, y] = spots[k === 0 ? 0 : k === n ? 400 : i];
        const turn = Math.atan2(spots[i + 1][1] - spots[i - 1][1], spots[i + 1][0] - spots[i - 1][0]);
        const point = (dx, dy) => `${+(x + dx * Math.cos(turn) - dy * Math.sin(turn)).toFixed(1)} ${+(y + dx * Math.sin(turn) + dy * Math.cos(turn)).toFixed(1)}`;
        return `M${point(-3.8, -7)}L${point(3.8, 0)}L${point(-3.8, 7)}`;
      }).join("");
    };
    const withRoads = drawn.replace(/<road\b([^>]*?)\/>/g, (_, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
      const bend = a.curve?.split(/[\s,]+/).map(Number), [y, from, to, green] = [...(bend?.length === 8 ? [bend[1], bend[0], bend[6]] : [+a.y, +a.from, +a.to]), a.class === "green"], cue = /^(\w+)([+-][\d.]+)?$/.exec(a["data-at"] ?? "");
      if (![y, from, to].every(Number.isFinite) || !cue) return fail(`${scene.id}: a road needs y, from, and to, or a curve of eight numbers, and data-at`), "";
      const way = Math.sign(to - from), stands = (a.around ?? "").split(/[\s,]+/).filter(Boolean).map(Number), n = Math.round(Math.abs(to - from) / 24.6), step = (to - from) / n;
      const d = bend ? along(bend) : Array.from({ length: n + 1 }, (_, k) => from + step * k).filter((x) => stands.every((s) => Math.abs(x - s) >= 104))
        .map((x) => `M${+(x - way * 3.8).toFixed(1)} ${y - 7}L${+(x + way * 3.8).toFixed(1)} ${y}L${+(x - way * 3.8).toFixed(1)} ${y + 7}`).join("");
      const id = `${scene.id}-road-${++roads}`, wide = 420, when = (later) => `data-at="${cue[1]}+${+(Number(cue[2] ?? 0) + later).toFixed(2)}"`.replace("+-", "-");
      const row = (color) => `<path d="${d}" fill="none" stroke="var(--${color})" stroke-width="2.5" />`, ys = bend ? [1, 3, 5, 7].map((i) => bend[i]) : [y], top = Math.min(...ys) - 12, tall = Math.max(...ys) + 12 - top; // a curve may bow past its ends
      const room = `maskUnits="userSpaceOnUse" x="${Math.min(from, to) - 12}" y="${top}" width="${Math.abs(to - from) + 24}" height="${tall}"`;
      const start = way > 0 ? from - wide : from; // the wave starts just before the road and leaves at its end
      return (green
        ? `<mask id="${id}-in" ${room}><path d="${bend ? `M${bend.slice(0, 2).join(" ")}C${bend.slice(2).join(" ")}` : `M${from - way * 12} ${y}H${to + way * 12}`}"${bend ? ` fill="none" stroke-linecap="round"` : ""} stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" ${when(0)} data-fx="draw" data-d="1.1" data-hide="1" /></mask><g mask="url(#${id}-in)">${row("green")}</g>`
        : `<g ${when(0)} data-fx="fade">${row("road")}</g>`)
        + `<linearGradient id="${id}-soft"><stop offset="0" stop-color="#fff" stop-opacity="0" /><stop offset="0.5" stop-color="#fff" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></linearGradient>`
        + `<mask id="${id}" ${room}><rect x="${start}" y="${top}" width="${wide}" height="${tall}" fill="url(#${id}-soft)" ${when(green ? 1.2 : 0.7)} data-fx="pass" data-run="${to - from + way * wide}" data-hide="1" /></mask><g mask="url(#${id})">${row(green ? "green-text" : "quiet")}</g>`;
    });
    const withArrows = withRoads.replace(/<trail\b([^>]*?)\/>/g, (_, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
      const stops = (a.stops ?? "").split(/\s*,\s*/).map((s) => /^(\w+)([+-][\d.]+)?\s+(-?[\d.]+)$/.exec(s)).map((m) => m && { cue: m[1], off: Number(m[2] ?? 0), x: Number(m[3]) });
      if (!Number.isFinite(+a.y) || stops.length < 2 || !stops.every(Boolean)) return fail(`${scene.id}: a trail needs y, and stops such as "c1 150, c2 495"`), "";
      const when = (s, later) => { const n = +(s.off + later).toFixed(2); return `data-at="${s.cue}${n < 0 ? "" : "+"}${n}"`; }, dot = (s) => `cx="${s.x}" cy="${a.y}" r="8"`;
      const y = +a.y, chevrons = (from, to) => { // evenly spaced, about 25 px apart
        const way = Math.sign(to - from), n = Math.round(Math.abs(to - from) / 24.6), step = (to - from) / n;
        return Array.from({ length: n - 1 }, (_, k) => { const x = from + step * (k + 1); return `M${+(x - way * 3.8).toFixed(1)} ${y - 7}L${+(x + way * 3.8).toFixed(1)} ${y}L${+(x - way * 3.8).toFixed(1)} ${y + 7}`; }).join("");
      };
      const row = (n, color) => `<path d="${chevrons(stops[n].x, stops[n + 1].x)}" fill="none" stroke="var(--${color})" stroke-width="2.5" />`;
      return stops.slice(1).map((s, n) => row(n, "ahead")).join("") + stops.map((s) => `<circle ${dot(s)} fill="var(--ahead)" />`).join("")
        + stops.slice(1).map((s, n) => { // the black chevrons show where a white line, drawn along them, has reached
          const id = `${scene.id}-trail-${++trails}`, left = Math.min(stops[n].x, s.x);
          return `<mask id="${id}" maskUnits="userSpaceOnUse" x="${left}" y="${y - 12}" width="${Math.abs(s.x - stops[n].x)}" height="24"><path d="M${stops[n].x} ${y}H${s.x}" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" ${when(s, -0.4)} data-fx="draw" data-d="0.7" data-hide="1" /></mask><g mask="url(#${id})">${row(n, "text")}</g>`;
        }).join("")
        + stops.map((s, n) => `<circle ${dot(s)} fill="var(--text)" ${when(s, n ? 0.2 : 0)} data-fx="fade" data-d="0.25" data-hide="1" />`).join("");
    }).replace(/<building\b([^>]*?)\/>/g, (_, attrs) => {
      // <building x="0" y="10" width="700" height="400" green="k2" />, a plain gray shape with a roof and no outline, x its
      // left side and y the top of its roof. The roof has the same slope at every width. It turns green at its cue.
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), [x, y, w, tall] = [+a.x, +a.y, +a.width, +a.height];
      if (![x, y, w, tall].every(Number.isFinite)) return fail(`${scene.id}: a building needs x, y, width, and height`), "";
      const eave = +(y + w * 0.12).toFixed(1), shape = `<path d="M${x} ${eave}L${x + w / 2} ${y}L${x + w} ${eave}V${y + tall}H${x}Z"`;
      return `<g${a["data-at"] ? ` data-at="${a["data-at"]}" data-fx="fade"` : ""}>${shape} style="fill:var(--building)" />${a.green ? `${shape} style="fill:var(--tint)" data-at="${a.green}" data-fx="fade" data-hide="1" />` : ""}</g>`;
    }).replace(/<icon\b([^>]*?)\/>/g, (_, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), size = +(a.size ?? 52);
      if (![+a.x, +a.y, size].every(Number.isFinite) || !a.name) return fail(`${scene.id}: an icon needs name, x, and y`), "";
      const line = size < 62 ? 3.9 : 4.8, tone = a.class ? `;color:${{ green: "var(--green-text)", gray: "#a4abb3" }[a.class]}` : ""; // lines about as thick at every size
      return icon(a.name).replace("<svg ", `<svg x="${+a.x - size / 2}" y="${a.y}" width="${size}" height="${size}" style="stroke-width:${+(line * 24 / size).toFixed(2)}${tone}"${a["data-at"] ? ` data-at="${a["data-at"]}"` : ""} `);
    // <picture name="cafe" x="300" y="420" width="260" height="260" />, a picture that stands on y with its middle at x, as large
    // as fits in its width and height.
    }).replace(/<picture\b([^>]*?)\/>/g, (_, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), [x, y, w, tall] = [+a.x, +a.y, +a.width, +a.height];
      if (![x, y, w, tall].every(Number.isFinite) || !a.name) return fail(`${scene.id}: a picture needs name, x, y, width, and height`), "";
      const file = pictureFile(a.name), cues = Object.entries(a).filter(([k]) => k.startsWith("data-")).map(([k, v]) => ` ${k}="${v}"`).join("");
      return file ? `<image href="${file}" x="${x - w / 2}" y="${y - tall}" width="${w}" height="${tall}" preserveAspectRatio="xMidYMax meet"${cues} />` : `<g${cues}><rect x="${x - w / 2}" y="${y - tall}" width="${w}" height="${tall}" rx="10" style="fill:var(--track)" />${icon("image").replace("<svg ", `<svg x="${x - 30}" y="${y - tall / 2 - 30}" width="60" height="60" `)}</g>`;
    // <many name="store" count="60" across="10" x="0" y="0" size="38" step="50" green="3" data-at="e1" />, many of one icon in
    // rows, gray, of which the first few (or, as green="4 17 38", those numbers) turn green at the cue. With picture="shop" in place
    // of the name, many of one picture: green= gives those their colors, gone= takes them away, from a grid
    // in full color, and closed= does too, and then puts a small red sign on each, one after the other.
    }).replace(/<many\b([^>]*?)\/>/g, (_, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), [x, y, count, across, size] = [+a.x, +a.y, +a.count, +a.across, +(a.size ?? 38)], step = +(a.step ?? size * 1.3);
      if (![x, y, count, across, size, step].every(Number.isFinite) || !(a.name || a.picture) || !a["data-at"]) return fail(`${scene.id}: "many" needs name (or picture), count, across, x, y, and data-at`), "";
      const picked = (a.closed ?? a.gone ?? a.green ?? "").split(/[\s,]+/).filter(Boolean).map(Number), on = new Set(picked.length === 1 ? Array.from({ length: picked[0] }, (_, i) => i + 1) : picked);
      const at = (n) => `x="${+(x + ((n - 1) % across) * step).toFixed(1)}" y="${+(y + Math.floor((n - 1) / across) * step).toFixed(1)}"`;
      if (a.picture) {
        const file = pictureFile(a.picture), draw = (which) => Array.from({ length: count }, (_, i) => i + 1).filter(which).map((n) => file ? `<image href="${file}" ${at(n)} width="${size}" height="${size}" />` : `<rect ${at(n)} width="${size}" height="${size}" rx="8" style="fill:var(--track)" />`).join("");
        const chosen = (n) => on.has(n), rest = (n) => !on.has(n), gray = ' style="filter:grayscale(1) opacity(0.7)"';
        const mid = (n) => `${+(x + ((n - 1) % across) * step + size / 2).toFixed(1)} ${+(y + Math.floor((n - 1) / across) * step + size / 2).toFixed(1)}`, r = +(size * 0.27).toFixed(1), slash = +(r * Math.SQRT1_2).toFixed(1);
        const signs = a.closed ? [...on].map((n, i) => `<g transform="translate(${mid(n)})"><g class="shut" style="stroke-width:${+(size * 0.083).toFixed(1)}" data-t="${(seconds(a["data-at"]) + 0.5 + i * 0.25).toFixed(3)}" data-fx="pop" data-hide="1"><circle r="${r}" /><path d="M-${slash} -${slash}L${slash} ${slash}" /></g></g>`).join("") : "";
        return a.gone ?? a.closed ? `<g>${draw(rest)}</g><g style="filter:grayscale(1) opacity(0.35)">${draw(chosen)}</g><g data-out="${seconds(a["data-at"]).toFixed(3)}" data-outd="0.6">${draw(chosen)}</g>${signs}`
          : `<g${gray}>${draw(rest)}</g><g${gray}>${draw(chosen)}</g><g data-at="${a["data-at"]}" data-fx="fade" data-hide="1">${draw(chosen)}</g>`;
      }
      const one = (n, color) => icon(a.name).replace("<svg ", `<svg ${at(n)} width="${size}" height="${size}" style="stroke-width:${+(60 / size).toFixed(2)};color:${color}" `);
      const all = Array.from({ length: count }, (_, i) => i + 1);
      return `<g>${all.map((n) => one(n, "#a4abb3")).join("")}</g>${on.size ? `<g data-at="${a["data-at"]}" data-fx="fade" data-hide="1">${all.filter((n) => on.has(n)).map((n) => one(n, "var(--green)")).join("")}</g>` : ""}`;
    // <wave y="355" data-at="r1" />, the short wave between two parts of a drawing, at the size it has between two blocks
    }).replace(/<wave y="(\d+)" ([^>]*?)\/>/g, (_, y, attrs) => `<g ${attrs} data-fx="fade"><path aria-hidden="true" transform="translate(0 ${y - 9}) scale(2.237)" d="M1 4q3.83-6.5 7.667 0${"t7.667 0".repeat(9)}" style="fill:none;stroke:#bcc2c9;stroke-width:1.5;stroke-linecap:round" /></g>`)
    .replace(/<arrow\b([^>]*?)\/>/g, (_, attrs) => {
      const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
      const [x, y, w, tall, color, back] = [+a.x, +a.y, +a.width, +(a.height ?? 82), a.class ?? "gray", a.way === "back"], waits = /!$/.test(a["data-at"] ?? ""); // data-at="cue!" keeps it out of sight until its turn
      if (![x, y, w, tall].every(Number.isFinite) || !a["data-at"]) return fail(`${scene.id}: an arrow needs x, y, width, and data-at`), "";
      if (!["green", "gray"].includes(color)) return fail(`${scene.id}: an arrow cannot be "${color}"`), "";
      const id = `${scene.id}-arrow-${++arrows}`, tip = tall * 0.46, line = 5.5;
      // From the start (0) to the tip (w), drawn to the right; for the other way, each x is measured from the right end.
      const X = (at) => +(back ? x + w - at : x + at).toFixed(1), points = (list) => `M${list.map(([at, down]) => `${X(at)} ${+(y + down).toFixed(1)}`).join("L")}Z`;
      const head = (at) => [[at - tip, 0], [at, tall / 2], [at - tip, tall]], hollow = (at) => head(at).reverse();
      const glow = tall * 3.4; // a chevron of deeper color, with a long tail, which passes along the arrow
      const type = Number(a.size ?? 36), pad = type > 40 ? 40 : 28, words = (more) => (a.text ? `<text x="${X(pad)}" y="${+(y + tall / 2 + type * 0.36).toFixed(1)}" text-anchor="${back ? "end" : "start"}" font-weight="500"${a.size ? ` style="font-size:${type}px"` : ""}${more}>${a.text.replace(/\s*;;\s*(.*)/, '<tspan dx="36" font-weight="400">$1</tspan>')}${a.date ? `<tspan dx="30"${more ? "" : ` style="fill:var(--on-tint)"`}>${a.date}</tspan>` : ""}</text>` : "");
      const whole = points([[0, 0], ...head(w), [0, tall]]), edge = points([...head(w), ...hollow(w - line)]);
      // Until its turn an arrow is light gray, like the line of a trail.
      return `${waits ? "" : `<g class="unlit"><linearGradient id="${id}-gray" x1="${back ? 1 : 0}" x2="${back ? 0 : 1}"><stop offset="0" class="arrow ahead" stop-opacity="0.35" /><stop offset="1" class="arrow ahead" /></linearGradient><path d="${whole}" fill="url(#${id}-gray)" />${a.tip === "plain" ? "" : `<path d="${edge}" fill="#c3c8ce" />`}${words(' class="ax"')}</g>`}<g data-at="${a["data-at"]}" data-fx="flow" data-d="1.1" data-run="${back ? -w : w}">
        <defs><linearGradient id="${id}-fill" x1="${back ? 1 : 0}" x2="${back ? 0 : 1}"><stop offset="0" class="arrow ${color}" stop-opacity="0.3" /><stop offset="1" class="arrow ${color}" /></linearGradient>
        <linearGradient id="${id}-glow" x1="${back ? 1 : 0}" x2="${back ? 0 : 1}"><stop offset="0" class="glow ${color}" stop-opacity="0" /><stop offset="1" class="glow ${color}" stop-opacity="0.36" /></linearGradient>
        <clipPath id="${id}-room"><rect x="${x}" y="${y}" width="${w}" height="${tall}" /></clipPath><clipPath id="${id}-shape"><path d="${whole}" /></clipPath></defs>
        <g clip-path="url(#${id}-room)"><g class="runs"><path d="${whole}" fill="url(#${id}-fill)" />${a.tip === "plain" ? "" : `<path d="${edge}" fill="var(--${color === "green" ? "green" : "text"})" />`}</g></g>
        <g clip-path="url(#${id}-shape)"><path class="glows" opacity="0" d="${points([...head(0), ...hollow(-glow)])}" fill="url(#${id}-glow)" /></g>
        ${words("")}</g>`;
    });
    const [o] = options(args);
    const h = Number(o.h ?? 600);
    // A marker says where to look, so it waits for its cue, where the rest of a drawing shows in gray until then.
    const withMarkers = withArrows.replace(/<rect (?=[^>]*data-at)(?=[^>]*var\(--marker\))(?![^>]*data-hide)/g, '<rect data-hide="1" ');
    const withCues = withMarkers.replace(/data-at="(\w+)(!?)([+-][\d.]+)?"/g, (_, cue, hide, off) => `data-t="${seconds(cue, off).toFixed(3)}"${hide ? ' data-hide="1"' : ""}`);
    for (const [, cue] of withCues.matchAll(/data-at="([^"]*)"/g)) fail(`${scene.id}: a drawing cannot use the cue "${cue}"`);
    return `<svg class="line" viewBox="0 0 ${o.w ?? width} ${h}" width="${width}" height="${h * (width / (o.w ?? width))}">${withCues.replace(/(<text[^>]*class=")(?=ax[^>]*>[^<]*(?:[a-z]-[a-z]|\d-\d))/gi, "$1w ")}</svg>`;
  },
  /** The countdown, for a problem in the video's own words: the facts beside it, and [stop] and [pause 8] in the narration. */
  countdown: (args) => countdown(args),
  answers: (args, items, t) => {
    const q = question();
    const long = q.choices.some((c) => c.plain.length > 34);
    const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    const found = items.map((item) => ({ ...item, parts: item.rest.split(/\s*;;\s*/) }));
    for (const f of found) if (f.parts[0] !== "" && !q.choices.some((c) => c.plain === f.parts[0] || (f.parts[0].endsWith("...") && c.plain.startsWith(f.parts[0].slice(0, -3))))) fail(`${scene.id}: "${f.parts[0]}" is not a choice of ${q.id}`);
    return `<div class="answers">${q.choices.map((c, n) => {
      const f = found.find((x) => c.plain === x.parts[0] || (x.parts[0].endsWith("...") && c.plain.startsWith(x.parts[0].slice(0, -3))));
      if (!f) return fail(`${scene.id}: no answer line for the choice "${c.plain}"`), "";
      if (f.time === null) fail(`${scene.id}: the answer line for "${c.plain}" needs a cue`);
      const time = f.time ?? t;
      return `<div class="ans${long ? " long" : ""}"${fx(t + n * 0.06, "fade")}>${letter(n)}${c.right ? letter(n, " on", fx(time + 0.05, "pop")) : ""}<b>${c.html}</b>${f.parts[1] ? `<span class="sub"${fx(time + 0.35, "fade")}>${inline(f.parts[1], time)}</span>` : ""}</div>`;
    }).join("")}</div>`;
  },
};
const pngSize = (path) => { const b = readFileSync(path); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

// ------------------------------------------------------ questions and bears
const docs = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? docs(join(dir, e.name)) : /\.mdx?$/.test(e.name) ? [join(dir, e.name)] : []));
const askedIDs = [meta.question ?? entry.question ?? []].flat().flatMap((ids) => ids.split(/,\s*/)); // more than one in a video of worked problems
const isQuestion = (id) => /^question\d*$/.test(id);
const asked = {};
/** A scene's practice question, word for word from its chapter or practice set: the first for `question` and `answer`, the second for `question2` and `answer2`. */
function question() {
  const n = Number(/\d*$/.exec(scene.id)[0] || 1), id = askedIDs[n - 1];
  if (asked[n]) return asked[n];
  if (!id) throw new Error(`${scene.id}: the list names ${askedIDs.length} question(s)`);
  const file = ["docs", "practice"].flatMap((dir) => docs(join(SITE, dir))).find((path) => readFileSync(path, "utf8").includes(`id="${id}"`));
  if (!file) throw new Error(`no question ${id} in apps/web/docs or apps/web/practice`);
  const body = new RegExp(`<MultipleChoice id="${id}">([\\s\\S]*?)</MultipleChoice>`).exec(readFileSync(file, "utf8"))[1];
  const text = (s) => escape(s.trim())
    .replace(/(?<!\\)\$([^$]+?)(?<!\\)\$/g, (math, inside) => { const power = /^([A-Za-z])\^(\d)$/.exec(inside); return power ? `${power[1]}<sup>${power[2]}</sup>` : (fail(`question ${id} has math this script cannot show: ${math}`), ""); }) // $R^2$
    .replace(/\\([$%*_|])/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(?<!\w)\*(\S.*?)\*(?!\w)/g, "$1").replace(/&lt;br ?\/?&gt;/g, "<br />").replace(/`/g, "")
    .replace(/\b(Years?|Level|Part|Section|Form|Step|January|February|March|April|May|June|July|August|September|October|November|December) (?=\d)/g, "$1\u00a0").replace(/(\d) (?=(million|billion)\b)/g, "$1\u00a0"); // so "Year" and "1" stay on one line
  // What the question asks, its last sentence, goes in a paragraph of its own, so the viewer finds it at a glance.
  const asks = (s) => {
    const at = [...s.matchAll(/([\w.]*)[.)] (?=([A-Z]\w*))/g)].filter((m) => !/^(Co|Inc|Corp|Ltd|U\.S|No|vs)$/.test(m[1]) || /^(What|Which|How)$/.test(m[2])).at(-1);
    return at && s.endsWith("?") ? [s.slice(0, at.index + at[0].length - 1), s.slice(at.index + at[0].length)] : [s];
  };
  const first = body.search(/^- /m);
  const stem = body.slice(0, first).trim().split(/\n\s*\n/).map((part) => {
    if (part.startsWith("|")) {
      const rows = part.split("\n").map((row) => row.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/));
      const align = rows[1].map((c) => (/-:$/.test(c.trim()) ? (c.trim().startsWith(":") ? "c" : "n") : "l"));
      const tr = (row, tag) => `<tr>${row.map((c, i) => `<${tag} class="${align[i]}">${text(c)}</${tag}>`).join("")}</tr>`;
      return `<table><thead>${tr(rows[0], "th")}</thead><tbody>${rows.slice(2).map((r) => tr(r, "td")).join("")}</tbody></table>`;
    }
    if (part.startsWith("```")) return fail(`question ${id} has a code fence, which this script cannot show`), "";
    if (part.startsWith("- ") || part.startsWith("* ")) return `<ul>${part.split(/\n[-*] /).map((l) => `<li>${text(l.replace(/^[-*] /, ""))}</li>`).join("")}</ul>`;
    return asks(part.replace(/\n/g, " ")).map((p) => `<p>${text(p)}</p>`).join("");
  }).join("");
  const choices = [...body.slice(first).matchAll(/^- (\[o\] )?(.+)$/gm)].map((m) => ({ right: Boolean(m[1]), html: text(m[2]), plain: m[2].replace(/\\([$%*_|])/g, "$1").replace(/\*\*/g, "").replace(/\s+/g, " ").trim() }));
  return (asked[n] = { id, stem, choices });
}
const images = ["auth", "home/marquee", "practice", "home/sections", "home", "flashcards", "about", "blueprint", "ask-ai"];
function bear(id) {
  const file = id.startsWith("bear") ? id : `bear-${id}`;
  const dir = images.find((d) => existsSync(join(SITE, "static/img", d, `${file}.webp`)));
  if (!dir) return fail(`there is no picture "${file}"`), "";
  copyFileSync(join(SITE, "static/img", dir, `${file}.webp`), join(out, "kit", `${file}.webp`));
  return `kit/${file}.webp`;
}

// ------------------------------------------------------ boards and scenes
/** Reads a board's lines into blocks, each with its items. */
const parse = (lines) => {
  const blocks = [];
  let area = "full";
  for (const line of lines) {
    if (!line.trim()) continue;
    let m;
    if ((m = /^\[(left|right|full)(?: (\d+))?\]$/.exec(line.trim()))) { area = m[1]; blocks.push({ area, share: m[2] && Number(m[2]) }); continue; }
    if ((m = /^# (.*)$/.exec(line))) { blocks.push({ kind: "head", args: m[1] }); continue; }
    if (/^\s*- /.test(line) && blocks.at(-1)?.kind && blocks.at(-1).kind !== "svg") {
      const depth = Math.floor(/^\s*/.exec(line)[0].length / 2);
      blocks.at(-1).items.push({ ...take(line.trim().slice(2)), depth });
      continue;
    }
    if (blocks.at(-1)?.kind === "svg" && /^\s*</.test(line)) { blocks.at(-1).raw += `${line}\n`; continue; }
    if ((m = /^([a-z]+)\b[ ]?(.*)$/.exec(line)) && (BLOCKS[m[1]] || m[1] === "strip" || m[1] === "logo")) { blocks.push({ kind: m[1], args: m[2], items: [], area, raw: "" }); continue; }
    fail(`${scene.id}: cannot read this line of the screen: ${line}`);
  }
  return blocks;
};

const WIDE = meta.spoken ? 1580 : 1680; // how wide a board is: a new video leaves 220px at the right, against 120px at the left (kit.css has it too)
const LOGO_GAP = 48; // between two logos by the title (kit.css has it too)
const strips = meta.strip ? cells(meta.strip) : null;
const stripHTML = [];
let stripOff = Infinity; // when "strip off" puts the steps away, for boards about something else
let boardCount = 0;
const board = (lines, start, end, last) => {
  boardStart = start;
  const blocks = parse(lines);
  const head = blocks.find((b) => b.kind === "head");
  const begin = start + 0.35;
  for (const b of blocks.filter((x) => x.kind === "strip")) {
    // strip 2, and later strip done 2 @cue The result. strip off puts the steps away from this board on.
    if (b.args === "off") { stripOff = Math.min(stripOff, start); continue; }
    const m = /^(done )?(\d)\s*(.*)$/.exec(b.args);
    const [time, text] = takeCue(m[3]);
    stripHTML.push({ step: Number(m[2]), done: Boolean(m[1]), time: time ?? begin, begin, text });
  }
  // logo @we wework | @forty softbank: small logos, each from its cue. h=52 gives them one height, for logos that share a mark.
  // They stand close over the words that they belong to: those beside a picture, or those a board opens with. A board of
  // anything else, such as a chart or a table, has them at the right end of the title's line.
  const inside = blocks.filter((b) => b.kind && !["head", "strip", "logo"].includes(b.kind)), left = inside.filter((b) => b.area === "left");
  const led = left.length === 1 && left[0].kind === "image" ? inside.find((b) => b.area === "right") : ["big", "text"].includes(inside[0]?.kind) ? inside[0] : undefined;
  const logos = blocks.filter((x) => x.kind === "logo").flatMap((b) => { const [o, rest] = options(b.args); return cells(rest).map((part) => [part, o.h]); }).map(([part, h]) => {
    const [time, name] = takeCue(part), logo = logoOf(name.trim()), tall = h ? Number(h) : logoTall(logo, 8200, 30, 66);
    return { wide: tall * logo.shape, foot: tall * (0.5 - logo.under), under: logo.under, html: (up) => `<img class="company" src="${logo.src}" alt=""${time === null ? (led ? fx(begin, "fade") : "") : fx(time, "fade")} style="--h:${tall.toFixed(1)}px${up > 0 ? `;position:relative;top:${-up.toFixed(1)}px` : ""}" />` };
  }), foot = logos.find((l) => l.under)?.foot ?? Infinity, logoRow = logos.map((l) => l.html(foot === Infinity ? 0 : l.foot - foot)).join("");
  const drawn = (list, width) => list.map((b) => {
    const [time, args] = takeCue(b.args), block = BLOCKS[b.kind](args, b.items, time ?? begin + (head ? 0.15 : 0), width, b.raw);
    return logos.length && b === led ? `<div class="led"><div class="over">${logoRow}</div>${block}</div>` : block;
  }).join("\n");
  const parts = []; // the board from top to bottom, each part with its kind
  let row = null;
  const flush = () => {
    if (!row) return;
    const leftShare = row.left.share ?? (row.right.share ? 100 - row.right.share : 50);
    const wl = Math.round((WIDE - 120) * (leftShare / 100)), wr = WIDE - 120 - wl;
    // Two sections of the same kind get a thin line between them. A drawing or a document marks its own edge.
    const alike = row.left.list[0]?.kind === row.right.list[0]?.kind && ["cap", "big", "text", "note", "list", "eq", "table", "journal", "statement"].includes(row.left.list[0]?.kind);
    // The line belongs to the second section, so it comes with it when all of that section is hidden until its cue.
    const [first, second] = [drawn(row.left.list, wl), drawn(row.right.list, wr)], waits = [...second.matchAll(/<div[^>]*? data-t="([\d.]+)"[^>]*>/g)];
    const awaited = alike && waits.length && waits.every(([tag]) => tag.includes(" data-hide")) ? fx(Math.min(...waits.map((m) => Number(m[1]))), "fade") : "";
    parts.push(["row", `<div class="row${alike ? " alike" : ""}"><div class="col" style="width:${wl}px">${first}</div><div class="col" style="width:${wr}px"${awaited}>${second}</div></div>`]);
    row = null;
  };
  for (const b of blocks) {
    if (["head", "strip", "logo"].includes(b.kind)) continue;
    if (!b.kind) {
      if (b.area === "full") flush();
      else {
        if (b.area === "left" && row) flush();
        row ??= { left: { list: [] }, right: { list: [] } };
        if (b.share) row[b.area].share = b.share;
      }
    } else if (b.area === "full" || !b.area) { flush(); parts.push([b.kind, drawn([b], WIDE)]); } else row[b.area].list.push(b);
  }
  flush();
  // The website's short wave before the last part, for a board that turns out to have the room (see ROOMY). None after words that lead into a figure, or before its caption. It comes with that part when the part is hidden until its cue, as a countdown is.
  const leads = ["big", "text", "note", "list", "eq", "cap", "small"], [before, final] = parts.slice(-2).map(([kind]) => kind);
  const awaited = final && /^(?:(?:<div class="rows[^>]*>)?<div[^>]*? data-t="([\d.]+)"[^>]*? data-hide|<div class="stop"><div class="dial" data-t="([\d.]+)")/.exec(parts.at(-1)[1])?.slice(1).find(Boolean);
  if (final && !leads.includes(before) && !["cap", "small"].includes(final)) parts.splice(-1, 0, ["wave", `<svg class="wave" viewBox="0 0 78.67 8"${fx(awaited ? Number(awaited) : begin, "fade").replace(" data-hide", "")}${awaited ? " data-hide" : ""}><path aria-hidden="true" d="M1 4q3.83-6.5 7.667 0${"t7.667 0".repeat(9)}" /></svg>`]);
  // One mark at a time: a circle or a line goes as the next mark comes. The arrows and labels on a chart stay, and so does a circle that an arrow leaves from.
  const [ht, title] = head ? takeCue(head.args) : [null, ""];
  let heading = head ? inline(title) : "", html = parts.map(([, part]) => part).join("");
  const marks = [...(heading + html).matchAll(/ class="ink[^>]*? data-t="([\d.]+)"([^>]*?) data-stroke="(\d+)"/g)].map((m) => ({ t: Number(m[1]), stays: m[2].includes("data-stay"), n: m[3], joins: m[0].startsWith(' class="ink link'), first: m[2].includes("data-goes-on") ? Number(m[1]) - 0.35 : Number(m[1]) })).sort((a, b) => a.t - b.t);
  for (const { first, n } of marks.filter((m) => !m.stays)) { const next = marks.find((m) => m.t > first + 0.9 && !m.joins); if (next) [heading, html] = [heading, html].map((part) => part.replace(` data-stroke="${n}"`, ` data-out="${(next.t - 0.1).toFixed(3)}" data-stroke="${n}"`)); }
  const asks = scenes.findIndex((s) => isQuestion(s.id));
  const striped = strips && stripHTML.length && scene.id !== "hook" && start < stripOff && (asks < 0 || scenes.indexOf(scene) < asks);
  boardCount++;
  return `<div class="board${head ? "" : " headless"}${striped ? " striped" : ""}" id="b${boardCount}" data-start-at="${start.toFixed(2)}" data-end-at="${end.toFixed(2)}"${last && scene.keep ? "" : `${leaves(end)}`}>${head ? `<div class="head"${fx(ht ?? begin)}${logos.length && !led ? ` style="padding-right:${Math.round(logos.reduce((sum, l) => sum + l.wide + LOGO_GAP, 20))}px"` : ""}>${heading}${logos.length && !led ? `<span class="logos">${logoRow}</span>` : ""}</div>` : ""}<div class="body">${html}</div></div>`;
};

/** The dial that counts down while the viewer works: from [stop], through [pause 8]. */
function countdown(then) {
  const c = CUES.scenes[scene.id], stopAt = seconds("stop"), pause = c.pause ?? stopAt, count = Math.round(c.pauseLength ?? 8);
  const digits = Array.from({ length: count }, (_, i) => `<div class="n" data-fx="set" data-t="${(i ? pause + i : stopAt + 0.4).toFixed(3)}" data-out="${(pause + i + 0.99).toFixed(3)}" data-outd="0.01">${count - i}</div>`).join("");
  // A watch's ticks, five a second: the marks of a mask, with a gray ring under it and a green one that runs out.
  const ticks = Array.from({ length: 40 }, (_, i) => `<path d="M125 6V38" transform="rotate(${(i + 0.5) * 9} 125 125)" />`).join(""), ring = (color, rest = "") => `<circle cx="125" cy="125" r="103" stroke="${color}" transform="rotate(-90 125 125)"${rest} />`;
  return `<div class="stop"><div class="dial"${fx(stopAt + 0.2, "fade")}><svg viewBox="0 0 250 250"><mask id="ticks-${scene.id}" maskUnits="userSpaceOnUse" x="0" y="0" width="250" height="250"><g stroke="#fff" stroke-width="7">${ticks}</g></mask><g mask="url(#ticks-${scene.id})">${ring("#dadde1")}${ring("#00ab4f", ` pathLength="1000" style="stroke-dasharray:1000 1000"${fx(pause, "undraw", count)}`)}</g></svg>${digits}</div><p${fx(stopAt)}><b>Stop the video</b><span>${inline(then || "Work it out")}</span></p></div>`;
}

/** What the screen says while "In this video..." is said: the title card with the video's parts beside it. Each scene's
    heading in script.md names a part. The hook, the answer, the recap, and the end screen are not among them. A cue
    after [title] names the parts that the voice is about to mention, by their IDs, and their numbers light up. A part
    that no cue names lights on the way from the one before it to the next, or after the last words, so none is left out. */
function contents(from, to) {
  const asked = scenes.find((s) => isQuestion(s.id)), listed = scenes.filter((s) => !/^(hook|recap|outro|answer\d*)$/.test(s.id) && (!isQuestion(s.id) || s === asked));
  const named = scene.said.slice(scene.said.findIndex(([cue]) => cue === "title") + 1).map((ids) => [seconds(ids[0]), ids.map((id) => {
    const place = listed.findIndex((s) => s.id === id);
    if (place < 0) fail(`${scene.id}: after [title], a cue names parts of the video by their IDs, and [${ids.join(" ")}] has "${id}"`);
    return place;
  })]);
  const lights = [], known = new Set(named.flatMap(([, places]) => places));
  const shown = (n) => from + GONE + 0.6 + 0.26 * n; // when a line has come in: the times are kit.js's
  if (named.length) {
    const first = Math.min(...known), early = Math.max(0.3, (named[0][0] - shown(0)) / first); // the parts before the first one that is named
    for (let n = 0; n < first; n++) lights.push([Math.min(shown(0) + n * early, named[0][0] - 0.01), [n]]);
    named.forEach(([t, places], i) => {
      const next = named[i + 1]?.[0] ?? to, passed = listed.map((_, n) => n).filter((n) => n > first && !known.has(n) && places.includes([...known].filter((k) => k < n).reduce((a, b) => Math.max(a, b))));
      // The named ones have more than half of the time, and the last ones wait for the end of the words.
      const begin = i < named.length - 1 ? t + (next - t) * (passed.length > 1 ? 0.45 : 0.6) : Math.max(t + 0.8, to - 1.5);
      lights.push([t, places], ...passed.map((n, k) => [begin + ((next - begin) * k) / passed.length, [n]]));
    });
  }
  const parts = listed
    .map((s) => (!isQuestion(s.id) ? s.heading : askedIDs.length > 1 ? `${askedIDs.length} practice questions` : "A practice question"));
  const row = Math.min(118, 836 / parts.length); // rows spread over the room they have, never further apart than this
  // The wave between the two halves, from the top of the first number to the bottom of the last, and two waves more at each end to move in
  const tall = row * (parts.length - 1) + Math.min(58, row * 0.72), turn = tall / Math.round(tall / 34.3), waves = Math.round(tall / turn) + 4;
  const wave = `<svg class="ripple" width="18" height="${tall.toFixed(1)}" data-turn="${turn.toFixed(3)}"><path d="M9 ${(-2 * turn).toFixed(2)}q-14.6 ${(turn / 4).toFixed(3)} 0 ${(turn / 2).toFixed(3)}${`t0 ${(turn / 2).toFixed(3)}`.repeat(waves * 2 - 1)}" /></svg>`;
  const name = whole(inline(meta.title.replaceAll(" // ", " "))).replace(/ (\d+:)/, "&nbsp;$1"); // "Cash flows 1:" stays in one piece
  return `<div class="contents" data-end-at="${to}" data-t="${(from + GONE).toFixed(3)}" data-fx="fade" data-d="0.3"${leaves(to)}${lights.length ? ` data-lights="${JSON.stringify(lights.map(([t, places]) => [+t.toFixed(3), places]))}"` : ""} style="--row:${row.toFixed(2)}px;--rows:${parts.length};--size:44px"><div><img src="${bear(meta.bear ?? "far")}" alt=""${fx(from + 0.1, "pop")} /><h1${fx(from + 0.2)}>${name}</h1></div>${wave}<ol>${parts.map((part, i) => `<li><em>${i + 1}</em><span>${whole(inline(part))}</span></li>`).join("")}</ol></div>`;
}

const sectionsHTML = [];
rmSync(join(out, "kit"), { recursive: true, force: true });
mkdirSync(join(out, "kit"), { recursive: true });
cpSync(join(HERE, "kit"), join(out, "kit"), { recursive: true });
const gsap = join(process.env.HOME, ".cache/cpabear-videos/gsap.min.js");
copyFileSync(gsap, join(out, "kit/gsap.min.js"));

for (const own of scenes) {
  scene = own;
  const c = CUES.scenes[scene.id];
  let html = "";
  if (isQuestion(scene.id)) {
    const q = question();
    const long = q.choices.some((x) => x.plain.length > 34);
    const beside = Math.max(520, Math.round(Math.max(...q.choices.map((x) => x.plain.length)) * 44 * 0.55) + 90); // short choices get the room to stay on one line
    boardStart = c.start;
    if (c.pause === undefined) fail(`${scene.id}: the narration needs [pause 8] after [stop]`);
    boardCount++;
    html = `<div class="board" id="b${boardCount}" data-start-at="${c.start}" data-end-at="${c.end}"${leaves(c.end)}><div class="qlabel"${fx(c.start + 0.35, "fade")}><b>${askedIDs.length > 1 ? `Question ${Number(scene.id.slice(8) || 1)} of ${askedIDs.length}` : "Practice question"}</b><span>${q.id}</span></div>
      <div class="qgrid" style="grid-template-columns:${long || beside > 780 ? "1fr 1fr" : `1fr ${beside}px`}"><div class="stem"${fx(c.start + 0.45)}>${q.stem}</div><div class="qright"><div class="choices${long ? "" : " short"}"${fx(c.start + 0.7)}>${q.choices.map((x, n) => `<div>${letter(n)}<span>${x.html}</span></div>`).join("")}</div>
      ${countdown()}</div></div></div>`;
  } else {
    const boards = [];
    let lines = [];
    let from = c.start;
    for (const line of scene.screen.split("\n")) {
      const m = /^---\s*(.*)$/.exec(line);
      if (m) {
        const [time] = takeCue(m[1]);
        if (time === null) fail(`${scene.id}: a new board needs a cue: ${line}`);
        const at = (time ?? from) - 0.2; // the old board is gone as the words begin
        boards.push([lines, from, at]);
        lines = [];
        from = at;
      } else lines.push(line);
    }
    const titled = scene.id === "hook" ? seconds("title") : null;
    boards.push([lines, from, titled ?? c.end]);
    html = boards.filter(([l]) => l.some((x) => x.trim())).map(([l, a, b], i, all) => board(l, a, b, i === all.length - 1)).join("\n");
    if (titled) html += contents(titled, c.end);
    if (scene.id === "outro") {
      copyFileSync(join(HERE, "kit/bears-building.webp"), join(out, "kit/bears-building.webp"));
      boardCount++;
      // "Inventory: the chapter and its practice questions" is the chapter in black, with what is there under it in gray.
      const [, chapter, there] = /^(.*?): (the chapter.*)$/.exec(meta.links ?? `${entry.chapter}: the chapter and its practice questions`) ?? [, meta.links, ""];
      if (c.date !== undefined) seconds("date"); // the last words, which change nothing on screen
      const arrow = c.next !== undefined && next ? BLOCKS.svg("h=130", [], 0, 1680, `<arrow x="0" y="0" width="1680" height="130" size="44" class="green" data-at="next" text="Next ;; ${inline(next.title)}" />`) : "";
      html = `<div class="board outro" id="b${boardCount}" data-start-at="${c.start}" data-end-at="${c.end}"><img class="logo" src="kit/cpa-bear-wordmark.webp" alt=""${fx(c.start + 0.3, "fade")} /><img class="art" src="kit/bears-building.webp" alt=""${fx(c.start + 0.5, "pop")} /><div class="links"${fx(seconds("links"))}><b>${inline(chapter)}</b>${there ? `<span>${inline(there[0].toUpperCase() + there.slice(1))}</span>` : ""}</div>${arrow ? `<div class="next">${arrow}</div>` : ""}<div class="footer"><span${fx(c.start + 0.5, "fade")}>Follows the CPA Exam Blueprints</span><b${fx(seconds("links"))}>${icon("globe")}cpabear.com</b></div></div>`;
    }
  }
  sectionsHTML.push(`<section id="${scene.id}" class="clip" data-start="${c.start}" data-duration="${(Math.min(c.end + GONE, total) - c.start).toFixed(3)}">\n${html}\n</section>`);
}
// The title card has the time before the first word, and is there from the first frame.
const opening = CUES.scenes[scenes[0].id].start;
sectionsHTML.unshift(`<section id="front" class="clip" data-start="0" data-duration="${opening + GONE}">\n<div class="title" data-start-at="0" data-end-at="${opening}"${leaves(opening)}><div class="art"><i></i><img src="${bear(meta.bear ?? "far")}" alt="" /></div><h1>${whole(inline(meta.title))}</h1>${meta.subtitle ? `<p>${inline(meta.subtitle)}</p>` : ""}</div>\n</section>`);
for (const s of scenes) for (const cue of Object.keys(CUES.scenes[s.id])) if (!["start", "end", "pause", "pauseLength"].includes(cue) && !used.has(`${s.id}.${cue}`)) fail(`${s.id}: [${cue}] is in the narration but nothing on screen uses it`);

const lastScene = CUES.scenes[scenes.at(-1).id];
let strip = "";
if (strips && stripHTML.length) {
  const until = Math.min(stripOff, CUES.scenes.question?.start ?? lastScene.start);
  // A step with only a "done" line starts with that line's board, not when its result is said.
  const starts = strips.map((_, i) => stripHTML.find((s) => s.step === i + 1 && !s.done)?.time ?? stripHTML.find((s) => s.step === i + 1)?.begin);
  const from = Math.min(...stripHTML.map((s) => s.time), ...starts.filter(Boolean));
  // Dots run from one circle to the next, and a straight black line covers them as the next step begins.
  const run = 1720 / strips.length - 60, gaps = Math.round((run - 8) / 18);
  const dots = `<svg width="${run.toFixed(1)}" height="8">${Array.from({ length: gaps + 1 }, (_, n) => `<circle cx="${(4 + (n * (run - 8)) / gaps).toFixed(1)}" cy="4" r="4" />`).join("")}</svg>`;
  strip = `<div class="strip" style="grid-template-columns:repeat(${strips.length},1fr)"${fx(from - 0.3)}${leaves(until)}>${strips.map((label, i) => {
    const done = stripHTML.find((s) => s.step === i + 1 && s.done), begins = starts[i], next = starts[i + 1], reached = i ? 0.45 : 0;
    return `<div><div class="way">${i < strips.length - 1 ? dots : ""}${next ? `<i${fx(next, "grow")}></i>` : ""}<em>${i + 1}</em>${begins ? `<em class="on"${fx(begins + reached, "fade")}>${i + 1}</em>` : ""}</div><b${begins ? fx(begins + reached, "ink") : ""}>${inline(label)}</b>${done?.text ? `<span${fx(done.time + 0.15)}>${inline(done.text)}</span>` : ""}</div>`;
  }).join("")}</div>`;
}
// The video's name is there from the first frame, under the title card too, until the end screen, which has a line of its own.
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>${meta.number} ${escape(meta.title.replaceAll(" // ", " "))}</title>
    <script src="kit/gsap.min.js"></script>
    <link rel="stylesheet" href="kit.css" />
  </head>
  <body>
    <div id="root"${meta.spoken ? ` data-spoken="${meta.spoken}"` : ""} data-composition-id="main" data-start="0" data-duration="${total}" data-width="1920" data-height="1080" data-fps="30">
      <audio id="voice" src="narration.wav" data-start="0" data-duration="${total}" data-track-index="0"></audio>
      ${strip}
      <div class="footer"${leaves(lastScene.start)}><span><b class="code">${section}</b> ${inline(meta.title.replaceAll(" // ", " "))}</span><img src="kit/cpa-bear-wordmark.webp" alt="" /></div>
${sectionsHTML.join("\n")}
    </div>
    <script src="kit.js"></script>
  </body>
</html>
`;
copyFileSync(join(HERE, "kit/kit.css"), join(out, "kit.css"));
copyFileSync(join(HERE, "kit/kit.js"), join(out, "kit.js"));
if (/[\u2014\u2013\u2192\u2190\u2026\u2212\u2018\u2019\u201c\u201d\u2022\u00a0]/.test(source)) fail("script.md has a character that AGENTS.md rules out");
for (const m of html.matchAll(/>([^<>]*@[a-z]\w*[^<>]*)</gi)) fail(`a cue was not read here: "${m[1].trim()}"`);
const page = join(out, "index.html");
writeFileSync(page, html);

// ------------------------------------------- fit each board, then check it
const { chromium } = createRequire("/")("playwright");
// Without the flag, each letter's width depends on the machine's font settings, so text that fits on one runs over on another.
const browser = await chromium.launch({ args: ["--font-render-hinting=none"] });
const tab = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
tab.on("pageerror", (error) => fail(`script error: ${error.message}`));
const ruler = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await ruler.addInitScript(() => (window.MEASURING = true));
await ruler.goto(`file://${page}`);
await ruler.evaluate(() => document.fonts.ready);
await ruler.addStyleTag({ content: ".hl, mark > i { display: none !important; } .lit { margin: 0 !important; padding: 0 !important; }" }); // a highlight reaches past its text on purpose
const ROOMY = 200; // a board with this many pixels to spare gets a wave as its separator
// Text is easier to read when it stops well short of the right edge, so a board with the height for it wraps its text early (see "open" in kit.css).
const OPEN = meta.spoken ? [260, 220, 180, 140] : [], SPARE = 36, GROWS = 70; // how much to leave at the right, the most first; what has to be left over below; and how much taller the board may get, about a line (none for a table's rows and for cards)
const GAPS = (process.env.GAPS ?? "2.4em,2em").split(","); // the space between a table's columns, the most first; 1.4em (kit.css) where none of these fits
const sizes = await ruler.evaluate(([ROOMY, OPEN, SPARE, GROWS, GAPS]) => {
  const result = {};
  const crowds = (el) => el.nextElementSibling && el.getBoundingClientRect().right > el.nextElementSibling.getBoundingClientRect().left - 20; // a bar's label runs into the next
  for (const box of document.querySelectorAll(".board")) {
    const body = box.querySelector(".body, .qgrid");
    if (!body) continue;
    const asked = body.classList.contains("qgrid");
    const fits = () => {
      if (!asked && body.scrollHeight > body.clientHeight + 1) return false;
      const edge = body.getBoundingClientRect();
      if (asked) {
        const stop = body.querySelector(".stop").getBoundingClientRect(), choices = body.querySelector(".choices").getBoundingClientRect(), stem = body.querySelector(".stem");
        return choices.bottom < stop.top - 24 && stem.scrollWidth < stem.clientWidth + 2 && stem.lastElementChild.getBoundingClientRect().bottom < edge.bottom + 2;
      }
      for (const el of body.querySelectorAll("*:not(.hl, .bx b, [data-fx=flow], [data-fx=flow] g, .glows, .drift *, .dashes *)")) {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > edge.right + 3 || r.left < edge.left - 14 || r.bottom > edge.bottom + 2)) return false;
        if (el.matches(".under > div") && crowds(el)) return false;
        if (el.matches(".col, .card, .tb, .span, .bucket, .qbox, .out, .te, .ans, td, th, .doc") && el.scrollWidth > el.clientWidth + 2) return false;
      }
      return true;
    };
    // Two sizes of text for the boards, so that they match one another. A long question may go lower.
    const allowed = asked ? [1, 0.91, 0.82, 0.77, 0.73, 0.68] : [1, 0.82];
    const bottom = allowed.at(-1);
    let k = allowed.find((size) => { body.style.setProperty("--k", size); return fits(); }) ?? 0, columns = "";
    if (asked && k < 0.8) { // a long question beside short choices reads larger with more of the width
      const even = body.style.gridTemplateColumns;
      for (const wide of ["1.25fr 1fr", "1.5fr 1fr"]) {
        body.style.gridTemplateColumns = wide;
        const larger = allowed.find((size) => { body.style.setProperty("--k", size); return fits(); }) ?? 0;
        if (larger > k) [k, columns] = [larger, wide];
      }
      body.style.gridTemplateColumns = columns || even;
      body.style.setProperty("--k", k);
    }
    const head = box.querySelector(".head");
    const wraps = head && head.getBoundingClientRect().height > 90;
    let used = 0;
    const own = asked ? [] : [...body.children].filter((el) => !el.matches(".wave"));
    const spare = () => { const at = own.map((el) => el.getBoundingClientRect()); return own.length ? body.clientHeight - (Math.max(...at.map((r) => r.bottom)) - Math.min(...at.map((r) => r.top))) : 0; };
    const reach = () => { // how far right the board's text goes, without what stands in a drawing or along a line
      let right = 0; const words = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
      while (words.nextNode()) if (words.currentNode.data.trim() && !words.currentNode.parentElement.closest("svg, .tl, .plot, .months, .stk, .legend, .stairs, .fork")) { const r = document.createRange(); r.selectNodeContents(words.currentNode); for (const q of r.getClientRects()) right = Math.max(right, q.right); }
      return right;
    };
    let open = 0;
    if (!asked && !box.classList.contains("outro") && k >= bottom) for (const room of OPEN) {
      const edge = body.getBoundingClientRect().right, less = room - (1800 - edge), before = spare(), rows = [...body.querySelectorAll("tr, .card")], were = rows.map((el) => el.offsetHeight);
      if (less <= 0 || reach() <= 1800 - 180) break;
      body.style.setProperty("--open", `${less}px`); body.classList.add("open");
      if (fits() && rows.every((el, i) => el.offsetHeight <= were[i] + 4) && spare() >= Math.max(before - GROWS, Math.min(SPARE, before)) && reach() <= 1800 - room + 2) { open = less; break; }
      body.classList.remove("open");
    }
    // A table's columns stand well apart where the page has the width: no line may wrap for it, and the room at the right stays.
    let gap = "";
    if (!asked && k >= bottom && body.querySelector("table")) {
      const rows = [...body.querySelectorAll("tr")], were = rows.map((el) => el.offsetHeight), most = Math.max(1800 - (OPEN.at(-1) ?? 0), reach());
      for (const wide of GAPS) {
        body.style.setProperty("--gap", wide);
        if (fits() && rows.every((el, i) => el.offsetHeight <= were[i] + 1) && reach() <= most + 1) { gap = wide; break; }
        body.style.removeProperty("--gap");
      }
    }
    const roomy = own.length > 0 && spare() >= ROOMY;
    // One wave to a board: across it above the last part, or else upright between two sections side by side.
    let waved = !roomy ? "" : own.length < body.children.length ? " waved" : [...body.querySelectorAll(".row.alike, .buckets")].some((el) => el.children.length === 2) ? " upright" : "";
    if (waved) { // the wave takes room of its own, so the board has to fit with it too
      body.classList.add(waved.trim());
      if (!fits()) { body.classList.remove(waved.trim()); waved = ""; }
    }
    for (const el of own) used += el.getBoundingClientRect().height + 60;
    const why = [];
    if (k < bottom) { // say what does not fit
      const edge = body.getBoundingClientRect();
      if (body.scrollHeight > body.clientHeight + 1) why.push(`${body.scrollHeight - body.clientHeight}px too tall`);
      for (const el of body.querySelectorAll("*:not(.hl, .bx b, [data-fx=flow], [data-fx=flow] g, .glows, .drift *, .dashes *)")) {
        const r = el.getBoundingClientRect();
        if (why.length < 3 && ((r.width && (r.right > edge.right + 3 || r.left < edge.left - 14)) || (el.matches(".under > div") && crowds(el)) || (el.matches(".col, .card, .tb, .span, .bucket, .qbox, .out, .te, .ans, td, th, .doc") && el.scrollWidth > el.clientWidth + 2))) why.push(`too wide: "${el.textContent.trim().slice(0, 40)}"`);
      }
    }
    result[box.id] = [Number(Math.max(k, bottom).toFixed(2)), k >= bottom, box.closest("section").id, wraps, asked || box.classList.contains("outro") ? 1 : used / body.clientHeight, why.join("; "), waved, columns, open, gap];
  }
  return result;
}, [ROOMY, OPEN, SPARE, GROWS, GAPS]);
// The name of the next video stays on one line, short of the arrow's tip.
const nextWide = await ruler.$$eval(".outro .next text", (all) => Math.max(0, ...all.map((t) => t.getComputedTextLength())));
const nextSize = Math.min(44, Math.floor((44 * 1520) / nextWide));
if (nextSize < 36) fail(`outro: the next video's title is too long for the arrow (${nextSize}px)`);
// The names of the video's parts are one size, as large as the longest name and the rows allow.
const [part, partWide, rowTall] = await ruler.$eval(".contents ol", (ol) => { const all = [...ol.querySelectorAll("span")], long = all.reduce((a, b) => (b.offsetWidth > a.offsetWidth ? b : a)); return [long.textContent, long.offsetWidth, ol.firstElementChild.offsetHeight]; });
const byWidth = Math.max(Math.floor((44 * 688) / partWide), Math.min(36, Math.floor((44 * 760) / partWide))); // a long one may take some of the room at the right
const partSize = Math.min(44, Math.floor(rowTall * 0.62), byWidth);
if (partSize < 36) fail(byWidth < 36 ? `the heading "${part}" is too long for the list of the video's parts (${partSize}px); shorten it` : "too many scenes for the list of the video's parts; put two together");
// How much room each choice's explanation takes, which kit.js opens as it comes.
const room = await ruler.$$eval(".ans", (all) => all.map((a) => (a.querySelector(".sub")?.getBoundingClientRect().height ?? 0).toFixed(1)));
let choice = 0;
let final = html.replace(/<div class="ans\b(?!wers)/g, (m) => `${m.replace("<div", `<div data-room="${room[choice++]}"`)}`);
const startOf = Object.fromEntries([...html.matchAll(/id="(b\d+)" data-start-at="([\d.]+)" data-end-at="([\d.]+)"/g)].map((m) => [m[1], [Number(m[2]), Number(m[3])]]));
for (const [id, [k, ok, scene0, wraps, share, why, waved, columns, open, gap]] of Object.entries(sizes)) {
  const where = `${scene0} (${startOf[id].map((t) => t.toFixed(0)).join("-")} s)`;
  if (!ok) fail(`${where}: too much for one screen even at the smallest size; split it or cut it (${why})`);
  if (ok && k < 1 && share < 1 && id !== `b${boardCount}`) console.log(`note: ${where}: small text (${Math.round(44 * k)}px); with fewer words, or a second board, it would match the others`);
  if (wraps) fail(`${where}: the heading runs onto a second line; shorten it`);
  if (share < 0.34 && startOf[id][1] - startOf[id][0] > 9) fail(`${where}: a mostly empty screen for ${(startOf[id][1] - startOf[id][0]).toFixed(0)} seconds; add to it, or put it on the board before or after`);
  if (columns) final = final.replace(new RegExp(`(id="${id}"[\\s\\S]*?class="qgrid" style="grid-template-columns:)[^"]*`), `$1${columns}`);
  final = final.replace(new RegExp(`(id="${id}"[\\s\\S]*?class="(?:body|qgrid)"(?: style=")?)`), (m) => (m.endsWith('style="') ? `${m}--k:${k};` : m.replace(/class="(body|qgrid)"$/, `class="$1${waved}${open ? " open" : ""}" style="--k:${k}${open ? `;--open:${open}px` : ""}${gap ? `;--gap:${gap}` : ""}"`)));
}
if (partSize < 44) final = final.replace("--size:44px", `--size:${partSize}px`);
if (nextSize < 44) final = final.replace(/(<div class="next">[\s\S]*?)(?=<div class="footer">)/, (part) => part.replaceAll("font-size:44px", `font-size:${nextSize}px`));
writeFileSync(page, final);
if (strokes.length) { // the pen's strokes, now that every word is in its place
  await ruler.goto(`file://${page}`);
  await ruler.evaluate(() => document.fonts.ready);
  const boxes = await ruler.$$eval("[data-stroke]", (all) => all.map((el) => {
    let words = el.matches("g") ? el.nextElementSibling : el.parentElement;
    while (words?.matches("g.ink")) words = words.nextElementSibling;
    const b = !el.matches("g") ? { x: 0, y: 0, width: words.offsetWidth, height: words.offsetHeight } : words?.matches("text") ? words.getBBox() : null;
    let around = null; // an arrow leaves from the circle before it on the board
    if (el.matches(".link")) {
      const circle = [...el.closest(".board").querySelectorAll("svg.ink")].filter((c) => c.matches(".circle") && c.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING).at(-1)?.parentElement.getBoundingClientRect(), here = words.getBoundingClientRect();
      if (circle) around = { x: circle.x - here.x, y: circle.y - here.y, w: circle.width, h: circle.height };
    }
    return [Number(el.dataset.stroke), b && { x: b.x, y: b.y, w: b.width, h: b.height }, words?.textContent ?? "", around];
  }));
  for (const [n, box, words, around] of boxes) {
    const { shape, svg, at, ...how } = strokes[n];
    if (around) how.around = around;
    const drawn = shape === "link" && !around ? null : pen[shape](...(at ?? [box]), { seed: words, ...how });
    if (drawn === null) fail("a mark with =from needs a circle before it on the board, which reaches farther to the right than what it points at");
    final = final.replace(` data-stroke="${n}">`, () => `>${drawn ?? ""}`);
  }
  writeFileSync(page, final);
}
await tab.goto(`file://${page}`);
await tab.evaluate(() => document.fonts.ready);
const boards = await tab.$$eval(".board, .title, .contents", (all) => all.map((b) => ({ id: b.id, scene: b.closest("section").id, start: Number(b.dataset.startAt ?? b.dataset.t), end: Number(b.dataset.endAt) })));
const show = (time) => tab.evaluate((t) => {
  window.__timelines.main.seek(t, false);
  for (const s of document.querySelectorAll("section.clip")) { const a = Number(s.dataset.start), b = a + Number(s.dataset.duration); s.style.visibility = t >= a && t < b ? "visible" : "hidden"; }
}, time);
const shots = [];
for (const b of boards) {
  const time = b.end - 0.4;
  await show(time);
  const found = await tab.evaluate((id) => {
    const seen = [];
    const visible = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility === "hidden") return 0; o *= Number(s.opacity); } return o; };
    const walker = document.createTreeWalker(document.querySelector("#root"), NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode()); ) {
      const text = n.textContent.trim();
      if (!text || visible(n.parentElement) < 0.5 || n.parentElement.closest(".stairs [aria-hidden], .fork [aria-hidden], .recap .num [aria-hidden]")) continue; // a part that is lit lies over its gray copy
      const range = document.createRange(); range.selectNodeContents(n);
      for (const r of range.getClientRects()) if (r.width > 1) seen.push({ text: text.slice(0, 40), r: [r.left, r.top, r.right, r.bottom], size: parseFloat(getComputedStyle(n.parentElement).fontSize) * (n.parentElement.closest("svg")?.getScreenCTM?.()?.a ?? 1), n });
    }
    const notes = new Set();
    for (const a of seen) {
      if (a.size < 27.5 && !a.n.parentElement.closest(".strip em, .contents em, .recap .num em, .bx b, sup")) notes.add(`text under 28px (${a.size.toFixed(0)}px): "${a.text}"`);
      if (a.r[0] < 40 || a.r[2] > 1885 || a.r[1] < 20 || a.r[3] > 1062) notes.add(`text runs off the screen: "${a.text}"`);
    }
    for (const el of document.querySelectorAll(".picture.empty")) if (visible(el) > 0.5 && !el.querySelector(".noted") && el.scrollHeight > el.clientHeight + 1) notes.add(`the words of the image placeholder "${el.querySelector(".q").textContent}" do not fit in it`);
    for (let i = 0; i < seen.length; i++) for (let j = i + 1; j < seen.length; j++) {
      const a = seen[i], b = seen[j];
      if (a.n === b.n || a.n.parentElement.closest(".stop, .strip em") || b.n.parentElement.closest(".stop .n")) continue;
      const w = Math.min(a.r[2], b.r[2]) - Math.max(a.r[0], b.r[0]), h = Math.min(a.r[3], b.r[3]) - Math.max(a.r[1], b.r[1]);
      if (w > 4 && h > Math.min(a.size, b.size) * 0.42) notes.add(`"${a.text}" and "${b.text}" overlap`);
    }
    // A chart's label may not sit across one of its lines.
    for (const svg of document.getElementById(id)?.querySelectorAll("svg.line") ?? []) {
      const lines = [...svg.querySelectorAll("path[fill=none], path[stroke-dasharray]")].filter((l) => !l.matches(".gr, [aria-hidden]") && !l.closest(".icon"));
      for (const text of svg.querySelectorAll("text:not(.ax)")) {
        if (text.closest("[aria-hidden]")) continue;
        const r = text.getBoundingClientRect();
        for (const line of lines) {
          const m = line.getScreenCTM(), length = line.getTotalLength();
          for (let d = 0; d <= length; d += 6) {
            const q = line.getPointAtLength(d).matrixTransform(m);
            if (q.x > r.left && q.x < r.right && q.y > r.top + 6 && q.y < r.bottom - 6) { notes.add(`the chart label "${text.textContent.slice(0, 40)}" sits across a line; move it with at=x,y`); break; }
          }
        }
      }
    }
    return [...notes];
  }, b.id ?? "");
  for (const note of found) fail(`${b.scene} at ${time.toFixed(1)} s: ${note}`);
  if (sheet) shots.push([`${b.scene} ${b.start.toFixed(0)}-${b.end.toFixed(0)} s`, await tab.screenshot({ type: "jpeg", quality: 70 })]);
  if (sheet && process.argv.includes("--early") && b.end - b.start > 6) {
    await show(b.start + 2.2);
    shots.push([`${b.scene} at ${(b.start + 2.2).toFixed(0)} s, early`, await tab.screenshot({ type: "jpeg", quality: 70 })]);
  }
}
// A long stretch in which nothing changes loses the viewer.
const times = [...final.matchAll(/data-t="([\d.]+)"/g)].map((m) => Number(m[1])).filter((t) => t >= 0).sort((a, b) => a - b);
const pausesAt = scenes.map((s) => CUES.scenes[s.id]).filter((s) => s.pauseLength > 4).map((s) => s.pause);
times.push(total);
const slow = [], STILL = meta.spoken ? 8 : 13;
for (let i = 1; i < times.length; i++) if (times[i] - times[i - 1] > STILL && !pausesAt.some((at) => at >= times[i - 1] - 1 && at <= times[i])) slow.push(`${times[i - 1].toFixed(0)}-${times[i].toFixed(0)} s`);
if (slow.length) console.log(`note: nothing changes on screen for over ${STILL} s at ${slow.join(", ")}`);
if (sheet) {
  const per = 9;
  for (const old of readdirSync(out)) if (/^sheet-\d+\.png$/.test(old)) rmSync(join(out, old)); // a longer build may have left more
  for (let p = 0; p * per < shots.length; p++) {
    await tab.setViewportSize({ width: 1620, height: 990 });
    await tab.setContent(`<style>body{margin:0;background:#777;display:grid;grid-template-columns:repeat(3,534px);gap:6px 9px;font:15px sans-serif;color:#fff}img{width:534px;display:block}</style>${shots.slice(p * per, (p + 1) * per).map(([label, data]) => `<div><img src="data:image/jpeg;base64,${data.toString("base64")}">${label}</div>`).join("")}`);
    await tab.screenshot({ path: join(out, `sheet-${p + 1}.png`) });
  }
  console.log(`sheets: ${Array.from({ length: Math.ceil(shots.length / per) }, (_, p) => join(out, `sheet-${p + 1}.png`)).join(" ")}`);
}
await browser.close();
console.log(`${meta.number}: ${(total / 60).toFixed(1)} min, ${boards.length} boards`);
for (const p of new Set(problems)) console.log(`problem: ${p}`);
process.exitCode = problems.length ? 1 : 0;
