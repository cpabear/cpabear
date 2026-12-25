// Serves the built site and opens a simulation in the exam view, in the CPA exam's look.
import http from "node:http"; import { readFileSync, existsSync, statSync } from "node:fs"; import { join, extname } from "node:path"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
const { chromium } = createRequire("/")("playwright");
const root = fileURLToPath(new URL("../../apps/web/build", import.meta.url)); const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
export async function open(id, uid, { width = 1600, height = 900, scale = 2 } = {}) {
  const server = http.createServer((q, r) => { let p = join(root, decodeURIComponent(q.url.split("?")[0])); if (!existsSync(p) || statSync(p).isDirectory()) p = existsSync(p + ".html") ? p + ".html" : join(p, "index.html"); if (!existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[extname(p)] ?? "application/octet-stream" }); r.end(readFileSync(p)); }).listen(0);
  const port = server.address().port;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await p.addInitScript(() => localStorage.setItem("cpabear-exam-look", "exam"));
  await p.goto(`http://localhost:${port}/practice/session?from=${uid}&type=tbs#${id}`); await p.waitForTimeout(3500);
  return { p, close: async () => { await b.close(); server.close(); } };
}
