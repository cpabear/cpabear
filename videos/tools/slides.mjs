/* Pictures of a built video's slides, for the grids on the site's review pages.

       node videos/tools/slides.mjs 2-7-the-indirect-method [slides]

   Writes slides.webp, one picture of them all, three to a row, each 960 by 540
   and as full as it gets, and slides.json, with each one's name and the seconds
   at which it starts and at which its picture was taken. A name is the scene's
   ID in script.md, then /2, /3, and so on for the scene's later slides; the
   title card's is "title", and the list of the video's parts is "contents".
   build.mjs --sheet saves larger pictures, to look at while you write a video.
   This is a file of its own because a change to build.mjs makes every video
   again. */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROW = 3, WIDTH = 960, HEIGHT = 540;
const folder = join(dirname(fileURLToPath(import.meta.url)), "..", "build", process.argv[2]);
const out = resolve(process.argv[3] ?? join(folder, "slides"));
const { chromium } = createRequire("/")("playwright");
const browser = await chromium.launch({ args: ["--font-render-hinting=none"] }); // see build.mjs
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(`file://${folder}/index.html`);
// The slides, as build.mjs finds them, each with the moment just before it goes.
const slides = await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  return [...document.querySelectorAll(".board, .title, .contents")].map((b) => ({
    name: b.matches(".title") ? "title" : b.matches(".contents") ? "contents" : b.closest("section").id,
    start: Number(b.dataset.startAt ?? b.dataset.t),
    full: Number(b.dataset.endAt ?? Number(b.dataset.out) + 0.28) - 0.4,
  })).sort((a, b) => a.start - b.start);
});
if (!slides.length || slides.some((s) => !(s.start >= 0 && s.full > s.start))) throw new Error(`${process.argv[2]}: a slide has no time`);
const seen = {};
for (const s of slides) if ((seen[s.name] = (seen[s.name] ?? 0) + 1) > 1) s.name += `/${seen[s.name]}`;
const shots = [];
for (const { full } of slides) {
  await page.evaluate((t) => {
    window.__timelines.main.totalTime(t, false);
    for (const s of document.querySelectorAll("section.clip")) {
      const a = Number(s.dataset.start), b = a + Number(s.dataset.duration);
      s.style.visibility = t >= a && t < b ? "visible" : "hidden";
    }
  }, full);
  shots.push((await page.screenshot({ type: "png" })).toString("base64"));
}
const all = await browser.newPage({ viewport: { width: ROW * WIDTH, height: Math.ceil(slides.length / ROW) * HEIGHT } });
await all.setContent(`<style>body{margin:0;display:flex;flex-wrap:wrap;background:#fff}img{width:${WIDTH}px;height:${HEIGHT}px}</style>${shots.map((s) => `<img src="data:image/png;base64,${s}">`).join("")}`);
await all.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
const { data } = await (await all.context().newCDPSession(all)).send("Page.captureScreenshot", { format: "webp", quality: 82 });
await browser.close();
writeFileSync(`${out}.webp`, data, "base64");
const two = (n) => Math.round(n * 100) / 100;
writeFileSync(`${out}.json`, JSON.stringify({ slides: slides.map((s) => ({ name: s.name, start: two(s.start), full: two(s.full) })) }));
console.log(`${process.argv[2]}: ${slides.length} slides, ${Math.round(Buffer.byteLength(data, "base64") / 1000)} KB`);
