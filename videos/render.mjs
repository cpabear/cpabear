/* Renders a built video to an MP4.

       node videos/render.mjs 2-7-the-indirect-method [out.mp4] [--from 96 --to 156]

   Most frames of these videos repeat the one before, so this captures only the
   frames in which something moves and holds each one for as long as it lasts.
   `hyperframes render` on the same folder gives the same pictures, more slowly. */
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { cpus, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FPS = 30;
const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? Number(args.splice(args.indexOf(name), 2)[1]) : null);
const from = option("--from"), to = option("--to");
const folder = join(dirname(fileURLToPath(import.meta.url)), "build", args[0]);
const out = resolve(args[1] ?? join(folder, `${args[0]}.mp4`));
const { chromium } = createRequire("/")("playwright");
const began = Date.now();

const open = async () => {
  const browser = await chromium.launch({ args: ["--font-render-hinting=none"] }); // see build.mjs
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(`file://${folder}/index.html`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    const clips = [...document.querySelectorAll("section.clip")].map((s) => [s, Number(s.dataset.start), Number(s.dataset.start) + Number(s.dataset.duration)]);
    window.showFrame = (t) => {
      window.__timelines.main.totalTime(t, false);
      for (const [s, a, b] of clips) s.style.visibility = t >= a - 1e-6 && t < b - 1e-6 ? "visible" : "hidden";
    };
  });
  return { browser, page, cdp: await page.context().newCDPSession(page) };
};

const workers = await Promise.all(Array.from({ length: Math.min(cpus().length, 4) }, open));
const { total, moves } = await workers[0].page.evaluate(() => ({
  total: Number(document.querySelector("#root").dataset.duration),
  moves: [
    ...window.__timelines.main.getChildren(true, true, false).map((t) => [t.startTime(), t.startTime() + t.totalDuration()]),
    ...[...document.querySelectorAll("section.clip")].flatMap((s) => { const a = Number(s.dataset.start), b = a + Number(s.dataset.duration); return [[a, a], [b, b]]; }),
  ],
}));
const first = Math.round((from ?? 0) * FPS), last = Math.ceil((to ?? total) * FPS);
const changes = new Set([first]);
for (const [a, b] of moves) for (let f = Math.max(first, Math.floor(a * FPS)); f <= Math.min(last - 1, Math.ceil(b * FPS) + 1); f++) changes.add(f);
const frames = [...changes].sort((a, b) => a - b);

const shots = mkdtempSync(join(tmpdir(), "cpabear-video-"));
mkdirSync(shots, { recursive: true });
// The frames take a gigabyte or two, so they go however this ends: finished, failed, or stopped.
process.on("exit", () => rmSync(shots, { recursive: true, force: true }));
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(signal, () => process.exit(1));
let nextFrame = 0;
await Promise.all(workers.map(async ({ browser, page, cdp }) => {
  // Each takes a run of frames at a time, so that it mostly seeks forward.
  for (let i = (nextFrame += 12) - 12; i < frames.length; i = (nextFrame += 12) - 12)
    for (const frame of frames.slice(i, i + 12)) {
      await page.evaluate((t) => window.showFrame(t), frame / FPS);
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png", optimizeForSpeed: true });
      writeFileSync(join(shots, `${frame}.png`), data, "base64");
    }
  await browser.close();
}));
const captured = Date.now();
const lines = ["ffconcat version 1.0"];
frames.forEach((frame, i) => lines.push(`file ${frame}.png`, `option framerate ${FPS}`, `duration ${(((frames[i + 1] ?? last) - frame) / FPS).toFixed(6)}`));
lines.push(`file ${frames.at(-1)}.png`, `option framerate ${FPS}`);
writeFileSync(join(shots, "list.txt"), lines.join("\n"));
const code = await new Promise((done) =>
  spawn("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", join(shots, "list.txt"), "-ss", String(first / FPS), "-t", String((last - first) / FPS), "-i", join(folder, "narration.wav"),
    "-map", "0:v", "-map", "1:a", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-fps_mode", "cfr", "-r", String(FPS), "-frames:v", String(last - first),
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-g", "300", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-ar", "48000", "-movflags", "+faststart", out], { stdio: "inherit" }).on("close", done));
if (code) process.exit(code);
console.log(`${args[0]}: ${last - first} frames, ${frames.length} captured in ${((captured - began) / 1000).toFixed(0)} s, encoded in ${((Date.now() - captured) / 1000).toFixed(0)} s`);
