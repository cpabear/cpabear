#!/usr/bin/env node
// Generate the video's illustrations with the OpenAI Images API.
//
// Usage: node videos/scripts/images.mjs <project-dir> [--force] [--only id,id] [--recrop]
//
// Reads <project-dir>/images.json (model, quality, background, a shared style
// and one prompt per image) and writes assets/images/<id>.webp, cropped to the
// drawing with a small transparent margin. assets/images/images.lock.json
// records a hash of each request, so unchanged images are not re-billed.
// --recrop re-crops the existing files without calling the API.
//
// Requires OPENAI_API_KEY in the environment and ffmpeg with libwebp.

import { createHash } from "node:crypto";
import { spawnSync, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const projectDir = resolve(process.argv[2] ?? ".");
const force = process.argv.includes("--force");
const recrop = process.argv.includes("--recrop");
const onlyArg = process.argv.find((a) => a.startsWith("--only"));
const only = onlyArg ? (onlyArg.split("=")[1] ?? process.argv[process.argv.indexOf(onlyArg) + 1]).split(",") : null;
const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error("OPENAI_API_KEY is not set.");
  process.exit(1);
}

const spec = JSON.parse(readFileSync(join(projectDir, "images.json"), "utf8"));
const outDir = join(projectDir, "assets", "images");
mkdirSync(outDir, { recursive: true });
const lockPath = join(outDir, "images.lock.json");
const lock = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, "utf8")) : {};

function requestFor(image) {
  return {
    model: spec.model,
    prompt: `${image.prompt}\n\n${spec.style}`,
    size: image.size ?? "1024x1024",
    quality: spec.quality,
    background: spec.background,
    output_format: "png",
    n: 1,
  };
}

const hashOf = (req) => createHash("sha256").update(JSON.stringify(req)).digest("hex").slice(0, 16);

// Crop to the drawing's alpha bounds plus a margin, then encode as WebP.
function cropAndEncode(png, webp) {
  const { stderr } = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-i", png, "-vf", "alphaextract,cropdetect=limit=8:round=2:reset=0:skip=0", "-f", "null", "-"],
    { encoding: "utf8" },
  );
  const matches = [...stderr.matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)];
  const probe = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", png])
    .toString()
    .trim()
    .split(",")
    .map(Number);
  const [W, H] = probe;
  let [w, h, x, y] = matches.length ? matches.at(-1).slice(1).map(Number) : [W, H, 0, 0];
  const pad = 24;
  x = Math.max(0, x - pad);
  y = Math.max(0, y - pad);
  w = Math.min(W - x, w + pad * 2);
  h = Math.min(H - y, h + pad * 2);
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error", "-i", png,
    "-vf", `crop=${w}:${h}:${x}:${y}`,
    "-c:v", "libwebp", "-quality", "92", "-pix_fmt", "yuva420p", webp,
  ]);
  return { width: w, height: h };
}

async function generate(image) {
  const req = requestFor(image);
  const hash = hashOf(req);
  const webp = join(outDir, `${image.id}.webp`);
  if (!force && lock[image.id]?.hash === hash && existsSync(webp)) {
    console.log(`= ${image.id} (unchanged)`);
    return;
  }
  const started = Date.now();
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`${image.id}: OpenAI ${res.status}: ${JSON.stringify(data.error ?? data)}`);
  const png = join(outDir, `${image.id}.tmp.png`);
  writeFileSync(png, Buffer.from(data.data[0].b64_json, "base64"));
  const size = cropAndEncode(png, webp);
  rmSync(png);
  lock[image.id] = { hash, model: req.model, quality: req.quality, size: req.size, cropped: size, usage: data.usage };
  console.log(`+ ${image.id} ${size.width}x${size.height} in ${((Date.now() - started) / 1000).toFixed(1)} s`);
}

if (recrop) {
  for (const image of spec.images) {
    const webp = join(outDir, `${image.id}.webp`);
    const src = join(outDir, `${image.id}.src.webp`);
    execFileSync("cp", [webp, src]);
    const size = cropAndEncode(src, webp);
    rmSync(src);
    if (lock[image.id]) lock[image.id].cropped = size;
    console.log(`~ ${image.id} ${size.width}x${size.height}`);
  }
  writeFileSync(lockPath, JSON.stringify(lock, null, 2) + "\n");
  process.exit(0);
}

const queue = spec.images.filter((img) => !only || only.includes(img.id));
const workers = Array.from({ length: 3 }, async () => {
  while (queue.length) await generate(queue.shift());
});
await Promise.all(workers);
writeFileSync(lockPath, JSON.stringify(lock, null, 2) + "\n");
