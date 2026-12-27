// node orphans.mjs <folder>...: lines of text whose last line is one very short word
import { createRequire } from "node:module"; const { chromium } = createRequire("/")("playwright");
const dirs = process.argv.slice(2), b = await chromium.launch({ args: ["--font-render-hinting=none"] }), found = [];
await Promise.all([0, 1, 2].map(async (w) => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.addInitScript(() => (window.MEASURING = true));
  for (let i = w; i < dirs.length; i += 3) { await p.goto(`${new URL(`../build/${dirs[i]}/index.html`, import.meta.url)}`); await p.evaluate(() => document.fonts.ready);
    for (const x of await p.evaluate(() => { const out = []; const blocks = [...document.querySelectorAll("#root *")].filter((e) => !e.closest("svg, .stem, .title") && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).display !== "inline");
      for (const e of blocks) { const r = document.createRange(); r.selectNodeContents(e); const lines = {}; for (const q of r.getClientRects()) { if (!q.width) continue; const k = Math.round(q.bottom / 14); const l = (lines[k] ??= [q.left, q.right]); l[0] = Math.min(l[0], q.left); l[1] = Math.max(l[1], q.right); }
        const ks = Object.keys(lines).map(Number).sort((a, b) => a - b); if (ks.length < 2 || e.querySelector("br")) continue; const last = lines[ks.at(-1)], w = last[1] - last[0]; if (w < 62) out.push(`${e.closest("section")?.id}: "...${e.textContent.trim().slice(-38)}" (${Math.round(w)}px, ${e.className || e.tagName})`); } return out; })) found.push(`${dirs[i]} | ${x}`); } }));
await b.close(); console.log(found.length); console.log(found.sort().join("\n"));
