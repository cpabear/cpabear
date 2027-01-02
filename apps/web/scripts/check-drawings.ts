// Draws every drawing of the chapters, practice sets, and simulations it is
// given, without building the site, says what is wrong with each, and takes
// pictures of them all at three widths, to look at (npm run check-drawings --
// docs/reg/index.md).
//
//   npm run check-drawings -- <files or folders>   (none: all of them)
//     --dark        pictures of the dark page too
//     --only 2,5    only the second and the fifth drawing of the file
//     --out <dir>   where the pictures go (.docusaurus/drawings)
//
// 1. Reads each fence as the build does (plugins/remark-drawings.ts), so it
//    says what would fail the build, for every fence and not only the first.
// 2. Lays the drawings out in a browser, in a chapter's column on a desktop,
//    on a small laptop, and on a phone, and says which words lie over other words, which break in
//    the middle, and what sticks out of the column. Only a look at the
//    pictures shows the rest.
//
// The second part needs Playwright with Chromium, which the repository does
// not install. Without it, the script writes a page to open by hand.

import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import postcss from "postcss";

import { isFigureRef } from "../plugins/figure-ids";
import { QUESTION_DIRS } from "../plugins/question-ids";
import { bookStyles } from "../plugins/drawings";
import { DRAWINGS, drawingOf, PICTURES_URL, VIDEOS } from "../plugins/remark-drawings";
import { SIMULATION_DRAWINGS, simulationFiles } from "../plugins/simulation-drawings";

const SITE = path.join(__dirname, "..");
const args = process.argv.slice(2);
const option = (name: string): string | undefined => {
  const at = args.indexOf(name);
  return at < 0 ? undefined : args.splice(at, 2)[1];
};
const flag = (name: string): boolean => {
  const at = args.indexOf(name);
  if (at >= 0) args.splice(at, 1);
  return at >= 0;
};
const out = path.resolve(option("--out") ?? path.join(SITE, ".docusaurus/drawings"));
const only = option("--only")?.split(",").map(Number);
const dark = flag("--dark");

const simulations = new Set(simulationFiles(SITE));
const chapters = (place: string): string[] =>
  statSync(place).isDirectory()
    ? readdirSync(place, { recursive: true })
        .map((file) => path.join(place, String(file)))
        .filter((file) => /\.mdx?$/.test(file) || simulations.has(file))
    : [place];
const DIRS = [...QUESTION_DIRS, "simulations"];
/** Figures named by their IDs (FIG-AUD-00123), which are looked for in the book. */
const wanted = args.filter(isFigureRef);
const places = args.filter((arg) => !isFigureRef(arg));
const files = [
  ...new Set([
    ...(args.length ? places : DIRS).flatMap((place) => chapters(path.resolve(SITE, place))),
    ...(wanted.length ? DIRS.flatMap((dir) => chapters(path.join(SITE, dir))) : []).filter((file) => {
      const source = readFileSync(file, "utf8");
      return wanted.some((id) => source.includes(`\nid: ${id}\n`));
    }),
  ]),
];

type Drawn = { line: number; n: number; id: string; html: string };
let wrong = 0;
let count = 0;
const pages: { name: string; drawn: Drawn[] }[] = [];
for (const file of files) {
  const source = readFileSync(file, "utf8");
  const short = path.relative(SITE, file);
  const drawn: Drawn[] = [];
  let n = 0;
  for (const found of source.matchAll(simulations.has(file) ? SIMULATION_DRAWINGS : DRAWINGS)) {
    n += 1;
    const id = /^id:\s*(\S+)/m.exec(found[1])?.[1] ?? "";
    if (only && !only.includes(n)) continue;
    if (wanted.length && !places.length && !wanted.includes(id)) continue;
    const line = source.slice(0, found.index).split("\n").length;
    count += 1;
    try {
      const { title, wide, middle, phone } = drawingOf(found[1].replace(/\n$/, ""), `drawing-${n}`);
      // One in a question's explanation is a size smaller, as on the page.
      const before = source.slice(0, found.index);
      const asked = simulations.has(file) || before.lastIndexOf("<MultipleChoice") > before.lastIndexOf("</MultipleChoice>");
      const html = `<figure class="cpab-drawing"${asked ? ' data-size="question"' : ""}><figcaption>${title.replace(/`([^`]+)`/g, "<code>$1</code>")}</figcaption><div class="drawn wide">${wide}</div><div class="drawn phone middle">${middle}</div><div class="drawn phone">${phone}</div></figure>`;
      drawn.push({ line, n, id, html });
    } catch (error) {
      wrong += 1;
      console.log(`${short}:${line}: drawing ${n} cannot be drawn: ${(error as Error).message}`);
    }
  }
  if (drawn.length) {
    const name = short.replace(/^(docs|src\/pages)\//, "").replace(/^practice\//, "set-").replace(/^(\.\.\/)+(.*\/)?/, "").replace(/\.(mdx?|ts)$/, "").replaceAll("/", "-");
    pages.push({ name, drawn });
  }
}

/** The stylesheets that reach a drawing in a chapter, in the site's order. */
const styles = [
  readFileSync(require.resolve("infima/dist/css/default/default.css"), "utf8"),
  readFileSync(path.join(SITE, "src/css/custom.css"), "utf8"),
  ...["@cpabear/core/drawing/drawing.css", path.join(SITE, "src/components/Drawing/drawing.css")]
    .map((name) => require.resolve(name))
    .map((from) => postcss([bookStyles]).process(readFileSync(from, "utf8"), { from }).css),
].join("\n");
const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600&family=JetBrains+Mono:ital,wght@0,400..600;1,400..600&display=swap";
const pageOf = (drawn: Drawn[], theme: string, columns: number, width: number): string => `<!doctype html>
<html data-theme="${theme}"><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>${styles}
body { width: ${columns * (width + 40)}px; columns: ${columns}; column-gap: 0; }
section { break-inside: avoid; box-sizing: border-box; width: ${width + 40}px; padding: 8px 20px; border-bottom: 1px solid #8884; }
section > small { color: #888; } section .cpab-drawing { margin: 8px 0 !important; }</style></head>
<body>${drawn.map(({ n, line, id, html }) => `<section data-n="${n}" data-line="${line}" data-id="${id}"><small>${n} (line ${line}) ${id}</small><div class="markdown">${html}</div></section>`).join("")}</body></html>`.replaceAll(PICTURES_URL, `file://${VIDEOS}`);

/** Runs in the page: words over words, and what sticks out of its column or its svg. */
const look = (): string[] =>
  [...document.querySelectorAll("section")].flatMap((section) => {
    const drawn = [...section.querySelectorAll<HTMLElement>(".drawn")].find((one) => one.offsetParent);
    if (!drawn) return [];
    const at = `drawing ${section.dataset.n} (line ${section.dataset.line}) ${section.dataset.id}`.trim();
    const column = drawn.getBoundingClientRect();
    const words: { text: string; box: DOMRect }[] = [];
    const said = new Set<string>();
    const walk = document.createTreeWalker(drawn, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const text = walk.currentNode.textContent?.trim();
      if (!text || walk.currentNode.parentElement?.closest("defs, .drawn [aria-hidden]")) continue;
      const range = document.createRange();
      range.selectNodeContents(walk.currentNode);
      for (const box of range.getClientRects()) words.push({ text, box });
      for (const word of (walk.currentNode.textContent ?? "").matchAll(/[^\s-]{2,}/g)) {
        range.setStart(walk.currentNode, word.index);
        range.setEnd(walk.currentNode, word.index + word[0].length);
        const lines = new Set([...range.getClientRects()].map((box) => Math.round(box.top)));
        if (lines.size > 1) said.add(`${at}: "${word[0]}" breaks in the middle`);
      }
    }
    words.forEach((a, i) => {
      for (const b of words.slice(i + 1)) {
        const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
        const y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
        if (x > 2 && y > 5) said.add(`${at}: "${a.text}" lies over "${b.text}"`);
      }
      if (a.box.right > column.right + 6 || a.box.left < column.left - 6) said.add(`${at}: "${a.text}" sticks out of the column`);
    });
    for (const image of drawn.querySelectorAll("img")) {
      const box = image.getBoundingClientRect();
      if (box.right > column.right + 4) said.add(`${at}: a picture sticks out of the column`);
      if (!image.naturalWidth) said.add(`${at}: a picture did not load: ${image.src}`);
    }
    // A shape past the edge of its svg is cut off on the page, or lies over the text around it.
    for (const svg of drawn.querySelectorAll<SVGSVGElement>("svg.line")) {
      const { width, height } = svg.viewBox.baseVal;
      const all = svg.getBBox();
      const over = [all.x + all.width - width, all.y + all.height - height, -all.x, -all.y].map(Math.round);
      ["right", "bottom", "left", "top"].forEach((side, n) => {
        if (over[n] > 6) said.add(`${at}: a shape runs ${over[n]} past the ${side} of its svg (${width} by ${height})`);
      });
    }
    return [...said];
  });

async function main(): Promise<void> {
  if (!pages.length) return;
  mkdirSync(out, { recursive: true });
  let chromium;
  try {
    ({ chromium } = createRequire("/")("playwright"));
  } catch {
    for (const { name, drawn } of pages) writeFileSync(path.join(out, `${name}.html`), pageOf(drawn, "light", 1, 868));
    console.log(`Playwright is not here, so open the pages in ${out} yourself.`);
    return;
  }
  const browser = await chromium.launch();
  const jobs = pages.flatMap(({ name, drawn }) =>
    (["light", ...(dark ? ["dark"] : [])] as const).flatMap((theme) =>
      ([["wide", 868, Math.min(2, drawn.length)], ["middle", 570, Math.min(3, drawn.length)], ["phone", 358, Math.min(5, drawn.length)]] as const).map(
        ([kind, width, columns]) => ({ name, drawn, theme, kind, width, columns }),
      ),
    ),
  );
  const work = async (): Promise<void> => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const { name, drawn, theme, kind, width, columns } = job;
      const file = path.join(out, `${name}-${kind}${theme === "dark" ? "-dark" : ""}`);
      writeFileSync(`${file}.html`, pageOf(drawn, theme, columns, width));
      const page = await browser.newPage({ viewport: { width: columns * (width + 40), height: 200 }, deviceScaleFactor: kind === "wide" ? 1.5 : 1.25 });
      await page.goto(`file://${file}.html`);
      await page.evaluate(async () => {
        for (const image of document.images) image.loading = "eager";
        await Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode().catch(() => undefined))]);
      });
      if (theme === "light") {
        for (const problem of (await page.evaluate(look)) as string[]) {
          wrong += 1;
          console.log(`${name}, ${kind}: ${problem}`);
        }
      }
      await page.screenshot({ path: `${file}.png`, fullPage: true });
      await page.close();
    }
  };
  await Promise.all([work(), work()]);
  await browser.close();
  console.log(`The pictures are in ${out}`);
}

void main().then(() => {
  console.log(`${count} drawings in ${pages.length} files, ${wrong} problems`);
  process.exitCode = wrong ? 1 : 0;
});
