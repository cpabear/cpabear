/* Builds a video's HyperFrames composition from its script.

       node videos/build.mjs videos/far/2-7-the-indirect-method [--sheet]

   narrate.py runs this after it has voiced the script. It reads script.md and
   the cue times, lays each board out, sizes it to fill its room, and checks it,
   then writes videos/build/<name>/index.html. With --sheet it also saves a
   contact sheet of every board. See videos/README.md for the script's format.

   What the drawings look like is in packages/core/src/drawing, which the book
   shares: this file reads the script, says when each part comes, and puts the
   drawings on slides. */
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BLOCKS as DRAWINGS } from "../packages/core/src/drawing/blocks.ts";
import { itemOf, takeCue } from "../packages/core/src/drawing/cues.ts";
import { icon } from "../packages/core/src/drawing/icons.ts";
import { inline } from "../packages/core/src/drawing/inline.ts";
import { logoOf, logoTall } from "../packages/core/src/drawing/pictures.ts";
import { ink } from "../packages/core/src/drawing/strokes.ts";
import { cells, escape, options, px, whole } from "../packages/core/src/drawing/text.ts";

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

// -------------------------------------------------------------------- cues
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
/** A slide stays a moment into the next one's time and then goes quickly, as the next words begin. The next one's
    heading comes 0.35 seconds into that time, so the two never show at once. */
const GONE = 0.2;
const leaves = (end) => ` data-out="${(end + GONE - 0.12).toFixed(3)}" data-outd="0.12"`;
const kept = new Set(); // the times of cues marked with !, whose parts do not show before them
/** The time a little after a part, for its label, which stays hidden with it if the part is. */
const after = (time, gap) => { for (const times of [kept, cued]) if (times.has(time.toFixed(3))) times.add((time + gap).toFixed(3)); return time + gap; };
const fx = (time, effect = "rise", duration) => ` data-t="${time.toFixed(3)}"${effect === "rise" ? "" : ` data-fx="${effect}"`}${duration ? ` data-d="${duration}"` : ""}${kept.has(time.toFixed(3)) ? " data-hide" : ""}${meta.spoken && cued.has(time.toFixed(3)) ? " data-say" : ""}`;

// ------------------------------------------------ what the drawings ask for
const icons = join(REPO, "node_modules/lucide-react/dist/esm/icons");
/** What is inside the svg of a lucide icon, or null when there is none by that name. */
const lucide = (id) => {
  const path = join(icons, `${id}.mjs`);
  if (!existsSync(path)) return null;
  const file = readFileSync(path, "utf8"), renamed = /^export \{ default \} from '\.\/([\w-]+)\.mjs'/.exec(file);
  if (renamed) return lucide(renamed[1]); // an older name
  const body = /node: (\[[\s\S]*?\n  \]|\[.*\]),?\n/.exec(file);
  const node = Function(`return ${body ? body[1] : "[]"}`)();
  if (!node.length) fail(`could not read the icon "${id}"`);
  return node.map(([tag, { key, ...a }]) => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(" ")} />`).join("");
};
/** Pictures, by their names. What each shows is in the folder's pictures.json (see tools/pictures.py). */
const SHARED = join(HERE, "pictures"); // the pictures that every video may use: one in the video's own folder by the same name wins
const shows = Object.assign({}, ...[SHARED, folder].map((d) => join(d, "pictures.json")).filter(existsSync).map((f) => JSON.parse(readFileSync(f, "utf8"))));
const pictureAt = (id) => [folder, SHARED].flatMap((d) => ["webp", "png", "jpg", "jpeg", "svg"].map((ending) => join(d, `${id}.${ending}`))).find(existsSync);
/** How wide a WebP picture is for its height, from the start of its file. It is the format of the videos' own pictures. */
const webpShape = (bytes) => {
  const kind = bytes.toString("latin1", 12, 16);
  if (kind === "VP8X") return (1 + bytes.readUIntLE(24, 3)) / (1 + bytes.readUIntLE(27, 3));
  if (kind === "VP8 ") return (bytes.readUInt16LE(26) & 0x3fff) / (bytes.readUInt16LE(28) & 0x3fff);
  const bits = bytes.readUInt32LE(21); // VP8L
  return (1 + (bits & 0x3fff)) / (1 + ((bits >> 14) & 0x3fff));
};
/** What the drawings need from this page, which packages/core/src/drawing/page.ts describes. The files are copied beside the page. */
const strokes = [];
const slide = {
  get id() { return scene?.id ?? "the script"; },
  fail,
  note: (message) => console.log(`note: ${message}`),
  icon: lucide,
  picture: (id) => {
    const at = pictureAt(id), about = shows[id];
    if (at) copyFileSync(at, join(out, basename(at)));
    return { src: at ? basename(at) : null, shape: at?.endsWith(".webp") ? webpShape(readFileSync(at)) : { wide: 1.5, tall: 2 / 3 }[about?.shape] ?? 1, about }; // one still to come has the shape that pictures.json asks for
  },
  logo: (id) => {
    const file = ["svg", "webp"].map((ending) => `${id}.${ending}`).find((f) => existsSync(join(HERE, "logos", f)));
    if (!file) return null;
    mkdirSync(join(out, "logos"), { recursive: true });
    copyFileSync(join(HERE, "logos", file), join(out, "logos", file));
    const bytes = readFileSync(join(HERE, "logos", file)), [, wide, tall] = /viewBox="\S+ \S+ (\S+) (\S+)"/.exec(bytes.toString("latin1")) ?? [];
    return { src: `logos/${file}`, shape: file.endsWith(".svg") ? wide / tall : webpShape(bytes) };
  },
  strokes,
  clock: { get start() { return boardStart; }, seconds, hold: (time) => kept.add(time.toFixed(3)), after, fx },
};

// ---------------------------------------- the blocks that only a video has
// The letters of the answer choices, drawn rather than typed: Inter at 600, each moved by eye-weight (three fifths of the way
// from the middle of its ink to its center of mass), since a D or a B set by its own spacing looks too far left in a circle.
const LETTERS = ["M31.7 68.8 45.4 29.5H54.4L68.4 68.8H60.6L53.7 48.4Q52.6 45.3 51.5 41.3Q50.4 37.3 49.1 32.2H50.5Q49.2 37.3 48.2 41.3Q47.1 45.4 46.1 48.4L39.4 68.8ZM39.7 59.1V53.4H60.4V59.1Z", "M36.3 69.6V30.3H51.3Q55.6 30.3 58.4 31.6Q61.2 33 62.6 35.3Q64 37.6 64 40.5Q64 42.9 63.1 44.6Q62.1 46.3 60.6 47.3Q59 48.4 57.1 48.9V49.2Q59.2 49.3 61.1 50.5Q63 51.7 64.3 53.8Q65.5 55.9 65.5 58.9Q65.5 61.9 64 64.3Q62.6 66.8 59.6 68.2Q56.6 69.6 52.1 69.6ZM43.3 63.7H51Q54.9 63.7 56.6 62.2Q58.4 60.7 58.4 58.3Q58.4 56.6 57.5 55.2Q56.6 53.8 55 52.9Q53.4 52.1 51.2 52.1H43.3ZM43.3 47H50.4Q52.3 47 53.8 46.3Q55.2 45.7 56.1 44.4Q57 43.1 57 41.4Q57 39.1 55.3 37.6Q53.7 36.1 50.6 36.1H43.3Z", "M51.7 70.2Q46.6 70.2 42.5 67.8Q38.4 65.4 36.1 60.9Q33.8 56.4 33.8 50Q33.8 43.7 36.1 39.2Q38.5 34.6 42.5 32.2Q46.6 29.8 51.7 29.8Q54.9 29.8 57.8 30.8Q60.6 31.7 62.8 33.4Q65 35.2 66.4 37.7Q67.8 40.2 68.3 43.4H61.2Q60.9 41.7 60 40.3Q59.2 39 57.9 38Q56.7 37.1 55.2 36.6Q53.6 36.1 51.8 36.1Q48.6 36.1 46.1 37.8Q43.6 39.4 42.2 42.5Q40.8 45.6 40.8 50Q40.8 54.5 42.2 57.6Q43.7 60.7 46.2 62.3Q48.6 63.9 51.8 63.9Q53.6 63.9 55.1 63.4Q56.7 62.9 57.9 62Q59.2 61 60 59.7Q60.9 58.3 61.2 56.6H68.3Q67.9 59.4 66.6 61.9Q65.2 64.3 63.1 66.2Q60.9 68.1 58.1 69.1Q55.2 70.2 51.7 70.2Z", "M48.6 69.7H38.7V63.6H48.3Q52.4 63.6 55.1 62.1Q57.9 60.5 59.3 57.5Q60.7 54.5 60.7 50Q60.7 45.5 59.3 42.5Q57.9 39.5 55.2 38Q52.5 36.5 48.4 36.5H38.5V30.4H48.9Q54.7 30.4 58.9 32.7Q63.1 35.1 65.4 39.5Q67.6 43.9 67.6 50Q67.6 56.1 65.4 60.5Q63.1 64.9 58.9 67.3Q54.6 69.7 48.6 69.7ZM42.4 30.4V69.7H35.3V30.4Z"];
const letter = (n, on = "", attributes = "") => `<svg class="abc${on}" viewBox="0 0 100 100"${attributes}><circle cx="50" cy="50" r="50"/><path d="${LETTERS[n]}"/></svg>`;
const BLOCKS = {
  ...DRAWINGS,
  bear: (_, args, items, t) => {
    const [o, id] = options(args);
    return `<img class="art" src="${bear(id)}" style="height:${o.h ?? 420}px" alt=""${fx(t, "pop")} />`;
  },
  shot: (_, args, items, t, width) => {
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
  /** The countdown, for a problem in the video's own words: the facts beside it, and [stop] and [pause 8] in the narration. */
  countdown: (_, args) => countdown(args),
  answers: (_, args, items, t) => {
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
      return `<div class="ans${long ? " long" : ""}"${fx(t + n * 0.06, "fade")}>${letter(n)}${c.right ? letter(n, " on", fx(time + 0.05, "pop")) : ""}<b>${c.html}</b>${f.parts[1] ? `<span class="sub"${fx(time + 0.35, "fade")}>${inline(slide, f.parts[1], time)}</span>` : ""}</div>`;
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
      blocks.at(-1).items.push(itemOf(slide, line));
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
    const [time, text] = takeCue(slide, m[3]);
    stripHTML.push({ step: Number(m[2]), done: Boolean(m[1]), time: time ?? begin, begin, text });
  }
  // logo @we wework | @forty softbank: small logos, each from its cue. h=52 gives them one height, for logos that share a mark.
  // They stand close over the words that they belong to: those beside a picture, or those a board opens with. A board of
  // anything else, such as a chart or a table, has them at the right end of the title's line.
  const inside = blocks.filter((b) => b.kind && !["head", "strip", "logo"].includes(b.kind)), left = inside.filter((b) => b.area === "left");
  const led = left.length === 1 && left[0].kind === "image" ? inside.find((b) => b.area === "right") : ["big", "text"].includes(inside[0]?.kind) ? inside[0] : undefined;
  const logos = blocks.filter((x) => x.kind === "logo").flatMap((b) => { const [o, rest] = options(b.args); return cells(rest).map((part) => [part, o.h]); }).map(([part, h]) => {
    const [time, name] = takeCue(slide, part), logo = logoOf(slide, name.trim()), tall = h ? Number(h) : logoTall(logo, 8200, 30, 66);
    return { wide: tall * logo.shape, foot: tall * (0.5 - logo.under), under: logo.under, html: (up) => `<img class="company" src="${logo.src}" alt=""${time === null ? (led ? fx(begin, "fade") : "") : fx(time, "fade")} style="--h:${tall.toFixed(1)}px${up > 0 ? `;position:relative;top:${-up.toFixed(1)}px` : ""}" />` };
  }), foot = logos.find((l) => l.under)?.foot ?? Infinity, logoRow = logos.map((l) => l.html(foot === Infinity ? 0 : l.foot - foot)).join("");
  const drawn = (list, width) => list.map((b) => {
    const [time, args] = takeCue(slide, b.args), block = BLOCKS[b.kind](slide, args, b.items, time ?? begin + (head ? 0.15 : 0), width, b.raw);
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
  const [ht, title] = head ? takeCue(slide, head.args) : [null, ""];
  let heading = head ? inline(slide, title) : "", html = parts.map(([, part]) => part).join("");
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
  return `<div class="stop"><div class="dial"${fx(stopAt + 0.2, "fade")}><svg viewBox="0 0 250 250"><mask id="ticks-${scene.id}" maskUnits="userSpaceOnUse" x="0" y="0" width="250" height="250"><g stroke="#fff" stroke-width="7">${ticks}</g></mask><g mask="url(#ticks-${scene.id})">${ring("#dadde1")}${ring("#00ab4f", ` pathLength="1000" style="stroke-dasharray:1000 1000"${fx(pause, "undraw", count)}`)}</g></svg>${digits}</div><p${fx(stopAt)}><b>Stop the video</b><span>${inline(slide, then || "Work it out")}</span></p></div>`;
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
  const name = whole(inline(slide, meta.title.replaceAll(" // ", " "))).replace(/ (\d+:)/, "&nbsp;$1"); // "Cash flows 1:" stays in one piece
  return `<div class="contents" data-end-at="${to}" data-t="${(from + GONE).toFixed(3)}" data-fx="fade" data-d="0.3"${leaves(to)}${lights.length ? ` data-lights="${JSON.stringify(lights.map(([t, places]) => [+t.toFixed(3), places]))}"` : ""} style="--row:${row.toFixed(2)}px;--rows:${parts.length};--size:44px"><div><img src="${bear(meta.bear ?? "far")}" alt=""${fx(from + 0.1, "pop")} /><h1${fx(from + 0.2)}>${name}</h1></div>${wave}<ol>${parts.map((part, i) => `<li><em>${i + 1}</em><span>${whole(inline(slide, part))}</span></li>`).join("")}</ol></div>`;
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
        const [time] = takeCue(slide, m[1]);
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
      const arrow = c.next !== undefined && next ? DRAWINGS.svg(slide, "h=130", [], 0, 1680, `<arrow x="0" y="0" width="1680" height="130" size="44" class="green" data-at="next" text="Next ;; ${inline(slide, next.title)}" />`) : "";
      html = `<div class="board outro" id="b${boardCount}" data-start-at="${c.start}" data-end-at="${c.end}"><img class="logo" src="kit/cpa-bear-wordmark.webp" alt=""${fx(c.start + 0.3, "fade")} /><img class="art" src="kit/bears-building.webp" alt=""${fx(c.start + 0.5, "pop")} /><div class="links"${fx(seconds("links"))}><b>${inline(slide, chapter)}</b>${there ? `<span>${inline(slide, there[0].toUpperCase() + there.slice(1))}</span>` : ""}</div>${arrow ? `<div class="next">${arrow}</div>` : ""}<div class="footer"><span${fx(c.start + 0.5, "fade")}>Follows the CPA Exam Blueprints</span><b${fx(seconds("links"))}>${icon(slide, "globe")}cpabear.com</b></div></div>`;
    }
  }
  sectionsHTML.push(`<section id="${scene.id}" class="clip" data-start="${c.start}" data-duration="${(Math.min(c.end + GONE, total) - c.start).toFixed(3)}">\n${html}\n</section>`);
}
// The title card has the time before the first word, and is there from the first frame.
const opening = CUES.scenes[scenes[0].id].start;
sectionsHTML.unshift(`<section id="front" class="clip" data-start="0" data-duration="${opening + GONE}">\n<div class="title" data-start-at="0" data-end-at="${opening}"${leaves(opening)}><div class="art"><i></i><img src="${bear(meta.bear ?? "far")}" alt="" /></div><h1>${whole(inline(slide, meta.title))}</h1>${meta.subtitle ? `<p>${inline(slide, meta.subtitle)}</p>` : ""}</div>\n</section>`);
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
    return `<div><div class="way">${i < strips.length - 1 ? dots : ""}${next ? `<i${fx(next, "grow")}></i>` : ""}<em>${i + 1}</em>${begins ? `<em class="on"${fx(begins + reached, "fade")}>${i + 1}</em>` : ""}</div><b${begins ? fx(begins + reached, "ink") : ""}>${inline(slide, label)}</b>${done?.text ? `<span${fx(done.time + 0.15)}>${inline(slide, done.text)}</span>` : ""}</div>`;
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
      <div class="footer"${leaves(lastScene.start)}><span><b class="code">${section}</b> ${inline(slide, meta.title.replaceAll(" // ", " "))}</span><img src="kit/cpa-bear-wordmark.webp" alt="" /></div>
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
    const drawn = ink(strokes[n], { box, words, around });
    if (drawn === null) fail("a mark with =from needs a circle before it on the board, which reaches farther to the right than what it points at");
    final = final.replace(` data-stroke="${n}">`, () => `>${drawn ?? ""}`);
  }
  writeFileSync(page, final);
}
await tab.goto(`file://${page}`);
await tab.evaluate(() => document.fonts.ready);
const boards = await tab.$$eval(".board, .title, .contents", (all) => all.map((b) => ({ id: b.id, kind: b.className, scene: b.closest("section").id, start: Number(b.dataset.startAt ?? b.dataset.t), end: Number(b.dataset.endAt) })));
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
const slow = [], STILL = meta.spoken ? 8 : 13, moving = boards.filter((b) => /contents|outro/.test(b.kind)); // the list of parts and the end screen always have something moving
for (let i = 1; i < times.length; i++) if (times[i] - times[i - 1] > STILL && !moving.some((b) => times[i - 1] >= b.start - 1.5 && times[i - 1] < b.end) && !pausesAt.some((at) => at >= times[i - 1] - 1 && at <= times[i])) slow.push(`${times[i - 1].toFixed(0)}-${times[i].toFixed(0)} s`);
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
