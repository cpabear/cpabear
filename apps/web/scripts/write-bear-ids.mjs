// Adds the bear illustrations that have no ID to content/bears.json (see "Bear
// IDs" in AGENTS.md and plugins/bear-ids.ts), each with the next number and the
// image model that made it:
//
//   npm run write-bear-ids -- --model nano-banana-3
//
// Files named after that, from the repository's root, are added too, for a
// picture that shows a bear without saying so in its pictures.json. One that
// has an ID already gets the model, for a picture that was made again. When a
// file has moved, its ID goes with it. It never changes an ID.
//
// It needs a Node.js that runs TypeScript directly (22.18 or later), because it
// imports the plugin's source.
import { existsSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BEAR_MODELS, BEARS_FILE, bearId, bearProblems, findBears, readBears } from "../plugins/bear-ids.ts";

const SITE = resolve(fileURLToPath(new URL("..", import.meta.url)));
const REPO = resolve(SITE, "../..");
const args = process.argv.slice(2);
const at = args.indexOf("--model");
const model = at < 0 ? null : args.splice(at, 2)[1];
const stop = (message) => {
  console.error(message);
  process.exit(1);
};
if (at >= 0 && !(BEAR_MODELS.includes(model))) stop(`--model takes ${BEAR_MODELS.join(", ")}.`);
for (const file of args) if (!existsSync(join(REPO, file))) stop(`There is no file at ${file}.`);
if (args.length && !model) stop("Say which image model made them, with --model.");

const list = readBears(SITE);
const byFile = new Map(Object.entries(list.bears).map(([id, entry]) => [entry.file, { id, entry }]));
const fresh = [...new Set([...findBears(SITE), ...args])].filter(
  (file) => !byFile.has(file) && !list.without.includes(file),
);

// A file that is gone while a new one has its name has moved.
let moved = 0;
for (const { entry } of byFile.values()) {
  if (existsSync(join(REPO, entry.file))) continue;
  const same = fresh.filter((file) => basename(file) === basename(entry.file));
  if (same.length !== 1) continue;
  entry.file = same[0];
  fresh.splice(fresh.indexOf(same[0]), 1);
  moved++;
}

const drawn = (file) => file.endsWith(".svg");
if (!model && fresh.some((file) => !drawn(file))) {
  stop(
    `Say which image model made these, with --model (${BEAR_MODELS.join(", ")}):\n` +
      fresh.filter((file) => !drawn(file)).map((file) => `  ${file}`).join("\n"),
  );
}
let last = Math.max(0, ...Object.keys(list.bears).map((id) => Number(id.slice(5))));
for (const file of fresh) list.bears[bearId(++last)] = { file, model: drawn(file) ? null : model };
for (const file of args) if (byFile.has(file)) byFile.get(file).entry.model = model;

// One bear to a line, so that a search for an ID shows its file.
const lines = (rows) => (rows.length ? `\n    ${rows.join(",\n    ")}\n  ` : "");
const bears = Object.entries(list.bears).map(
  ([id, entry]) => `"${id}": { "file": ${JSON.stringify(entry.file)}, "model": ${JSON.stringify(entry.model)} }`,
);
writeFileSync(
  join(SITE, BEARS_FILE),
  `{\n  "bears": {${lines(bears)}},\n  "without": [${lines(list.without.map((file) => JSON.stringify(file)))}]\n}\n`,
);
console.log(`Added ${fresh.length} bear ID${fresh.length === 1 ? "" : "s"}.${moved ? ` ${moved} moved with their files.` : ""}`);
const problems = bearProblems(SITE, list);
for (const problem of problems) console.log(problem);
process.exitCode = problems.length ? 1 : 0;
