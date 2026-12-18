#!/usr/bin/env node
// Render the video's Tabbied patterns as SVG files.
//
// Usage: node videos/scripts/patterns.mjs <project-dir>
//
// Reads <project-dir>/patterns.json (named palettes, background first, and one
// entry per pattern: Tabbied design slug, seed, palette, size, fit and design
// options) and writes assets/patterns/<id>.svg. Patterns are either a full
// background (1920x1080) or a half panel (960x1080: full height, half width).
// A fixed seed makes every render identical.
//
// Runs the tabbied CLI through npx, which needs Playwright with Chromium. The
// CLI looks for Playwright from the current directory first; set NODE_PATH to
// a global install if needed.

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const projectDir = resolve(process.argv[2] ?? ".");
const spec = JSON.parse(readFileSync(join(projectDir, "patterns.json"), "utf8"));
const outDir = join(projectDir, "assets", "patterns");
mkdirSync(outDir, { recursive: true });

for (const p of spec.patterns) {
  const palette = spec.palettes[p.palette] ?? p.palette;
  const args = [
    "--yes", "tabbied@0.10.1", "render", p.design,
    "--seed", p.seed,
    "--size", p.size,
    "--palette", palette.join(","),
    "--fit", p.fit ?? "grid",
    "--out", join(outDir, `${p.id}.svg`),
  ];
  if (p.options) args.push("--options", p.options);
  const out = execFileSync("npx", args, { encoding: "utf8" });
  process.stdout.write(out);
}
