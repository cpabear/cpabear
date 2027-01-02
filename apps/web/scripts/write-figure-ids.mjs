// Gives every figure without an ID a new one (see "Figure IDs" in AGENTS.md
// and plugins/figure-ids.ts): FIG, its chapter's exam section, and the next
// number free in that section, such as FIG-AUD-00441. Run `npm run
// write-figure-ids` after adding a drawing or a diagram, or pass files or folders
// (`-- docs/far practice/far`) to write in those alone. It never changes an
// existing ID, and it never hands out a number that is in use anywhere in the
// book or retired in retired-refs.json.
//
// Like scripts/write-question-ids.mjs, it needs a Node.js that runs TypeScript
// directly (22.18 or later), because it imports the plugin's source.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { FIGURE_ID, findFigures, idLine, isFigureRef, newFigureId } from "../plugins/figure-ids.ts";
import { QUESTION_DIRS, sectionOf } from "../plugins/question-ids.ts";
import sidebars from "../sidebars.ts";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));

// The chapters in the book's order, so that a run numbers new figures in it,
// then the practice sets and the simulations, whose explanations may have
// drawings too.
const idsOf = (item) =>
  typeof item === "string" ? [item] : item.items ? item.items.flatMap(idsOf) : item.id ? [item.id] : [];
const order = new Map(
  Object.values(sidebars)
    .flatMap((sidebar) => sidebar.flatMap(idsOf))
    .map((id, place) => [id, place]),
);
const placeOf = (file) => order.get(file.replace(/\.mdx?$/, "")) ?? Infinity;
const files = [...QUESTION_DIRS, "simulations"].flatMap((dir) =>
  readdirSync(join(ROOT, dir), { recursive: true })
    .filter((file) => (dir === "simulations" ? /^\w+[\\/][\w-]+\.ts$/ : /\.mdx?$/).test(file))
    .sort()
    .sort((a, b) => (placeOf(a) === placeOf(b) ? 0 : placeOf(a) - placeOf(b)))
    .map((file) => ({ file, full: join(ROOT, dir, file) })),
);

const taken = new Set(
  Object.keys(JSON.parse(readFileSync(join(ROOT, "retired-refs.json"), "utf8"))).filter(isFigureRef),
);
const sources = files.map(({ file, full }) => {
  const lines = readFileSync(full, "utf8").split("\n");
  const figures = findFigures(lines);
  for (const { id } of figures) if (id) taken.add(id);
  return { file, full, lines, figures };
});

// The files and folders to write in, or all of them.
const only = process.argv.slice(2).map((path) => resolve(ROOT, path));
const asked = (full) => only.length === 0 || only.some((path) => full === path || full.startsWith(`${path}/`));

let added = 0;
let malformed = 0;
for (const { file, full, lines, figures } of sources) {
  if (!asked(full)) continue;
  const section = sectionOf(file);
  const missing = [];
  for (const figure of figures) {
    if (figure.id === null && section) {
      missing.push({ figure, id: newFigureId(section, taken) });
    } else if (figure.id === null || !FIGURE_ID.test(figure.id)) {
      malformed++;
      const why = figure.id === null ? "is outside the six exam sections' folders" : `has "${figure.id}", which is not a figure ID`;
      console.log(`${relative(ROOT, full)}:${figure.line + 1}: this figure ${why}.`);
    }
  }
  // Written from the end, so a new line does not move the figures still to come.
  for (const { figure, id } of missing.reverse()) {
    lines.splice(figure.line + 1, 0, idLine(figure.kind, id));
  }
  if (missing.length) writeFileSync(full, lines.join("\n"));
  added += missing.length;
}

console.log(
  `Added ${added} figure ID${added === 1 ? "" : "s"}.` +
    (malformed ? ` ${malformed} need fixing by hand.` : ""),
);
process.exitCode = malformed ? 1 : 0;
