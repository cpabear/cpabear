// Remark plugin for the drawings in the chapters: charts, diagrams, and rows
// of pictures, written as a few lines of text in a `drawing` fence and drawn
// at build time by the code that draws the videos' slides (packages/core/src/
// drawing; videos/README.md says how to write each block):
//
//   ```drawing
//   id: FIG-FAR-00123
//   # Is it a discontinued operation?
//   text: Three questions in order. If the answer to one is no, ...
//   stairs | phone: fork branch=250
//   - Is it a component // of the company? | No > Continuing operations
//   - (end) Discontinued // operations
//   ```
//
// "id:" is the figure's ID, which `npm run write-figure-ids` gives it (see
// figure-ids.ts). Then comes the title. "text:" says in words what the drawing shows,
// for screen readers, search, and Ask AI, none of which can see it. Then come
// the blocks. What follows "| phone:" is drawn in place of a block on a narrow
// screen. A line [left 46], with the share of the width it takes, and a line
// [right] set two parts side by side, which stand one under the other on a
// phone. Where that is not enough, a line [phone] opens a drawing of its own
// for a phone. "slide: reg/6.2/tacking" names the video's slide that shows the
// same (videos/tools/for_the_book.py writes the fence from it), so that
// whoever changes one can find the other, and so that the drawing can have the
// pictures that belong to that video alone.
//
// Words between backticks, in the title or in a block, are code, such as an SQL
// keyword, and are set in the book's monospace: `LEFT JOIN`. Only the book reads
// them, since a change to the shared code makes every video again.
//
// The look and the pictures are the videos' own (see drawings.ts).
//
// A multiple-choice question may have one in its overall explanation, where it
// is a size smaller, like the text around it, and nowhere else, since anywhere
// else it would give the answer away or crowd the choices
// (remark-multiple-choice.ts checks that).
//
// Each drawing is drawn three times: for a wide column, for a phone, and, in
// the phone's layout with more room across, for a column between the two, as on
// a small laptop. src/components/Drawing shows the one that fits. The build
// fails on a drawing with no title or text, or one that cannot be drawn.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { BLOCKS as SHARED } from "@cpabear/core/drawing/blocks";
import { itemOf } from "@cpabear/core/drawing/cues";
import type { Page, Picture } from "@cpabear/core/drawing/page";
import { insideOf, webpShape } from "@cpabear/core/drawing/sources";
import { wideOf } from "@cpabear/core/drawing/sizes";
import { still } from "@cpabear/core/drawing/still";
import { ink } from "@cpabear/core/drawing/strokes";

import { bookFork } from "./book-fork";

type Node = {
  type: string;
  lang?: string | null;
  value?: string;
  name?: string;
  children?: Node[];
  attributes?: { type: string; name: string; value: string }[];
  data?: Record<string, unknown>;
  position?: { start: { line: number } };
};

/** Every `drawing` fence in a source, with what is inside it. */
export const DRAWINGS = /^```drawing\n([\s\S]*?)^```/gm;

type VFile = { path?: string };

/** The videos' blocks, but for one that has more room in the book. */
const BLOCKS: typeof SHARED = { ...SHARED, fork: bookFork };

/** How wide a drawing is, in pixels of a slide, whose labels are 36 of them
 *  tall. The narrower it is, the larger its labels come out in the chapter's
 *  column. drawing.css has the same three numbers. */
const WIDE = 1680;
const MIDDLE = 1200;
const PHONE = 760;
/** How wide an svg for a phone is drawn, when it does not say: it shrinks to
 *  the room there is. */
const PHONE_SVG = 820;
/** The room between two parts that stand side by side. */
const BETWEEN = 120;
/** How tall the labels are, in the same pixels: a slide's on a phone, and a
 *  little smaller in a wider column. drawing.css has the two numbers too, as
 *  --label. */
const LABEL = { wide: 34, middle: 34, phone: 36 };

/** The videos, whose pictures the chapters share: those in pictures/, and
 *  those that belong to one video, for a drawing that is one of its slides. */
export const VIDEOS = path.join(__dirname, "../../../videos");
/** Where the site serves the pictures, each at its path in videos/. */
export const PICTURES_URL = "/img/drawings";

type Known = Record<string, Picture["about"]>;
const known = new Map<string, Known>();
/** A picture's place in videos/, and what pictures.json beside it says of it. */
function pictureOf(name: string, slide: string): { at: string; about: Picture["about"] } | null {
  const [section, number] = slide.split("/");
  const own = number && readdirSync(path.join(VIDEOS, section)).find((dir) => dir.startsWith(`${number.replace(".", "-")}-`));
  for (const dir of [...(own ? [`${section}/${own}`] : []), "pictures"]) {
    if (!existsSync(path.join(VIDEOS, dir, `${name}.webp`))) continue;
    const list = path.join(VIDEOS, dir, "pictures.json");
    if (!known.has(dir)) known.set(dir, existsSync(list) ? JSON.parse(readFileSync(list, "utf8")) : {});
    return { at: `${dir}/${name}.webp`, about: known.get(dir)![name] };
  }
  return null;
}

const ICONS = path.join(
  path.dirname(require.resolve("lucide-react/package.json")),
  "dist/esm/icons",
);

/** What is inside the svg of a lucide icon, or null when there is none. */
function iconOf(name: string): string | null {
  const file = path.join(ICONS, `${name}.mjs`);
  const read = existsSync(file) ? insideOf(readFileSync(file, "utf8")) : null;
  if (!read) return null;
  return "renamed" in read ? iconOf(read.renamed) : read.inside;
}

export type DrawingParts = {
  /** The figure's ID, where it has one (see figure-ids.ts). */
  id?: string;
  title: string;
  /** What the drawing shows, in words. */
  text: string;
  wide: string;
  middle: string;
  phone: string;
};

type Block = { head: string; lines: string[] };
type Part = { share: number; blocks: Block[] };

/** How wide an svg block says it is: "svg w=900 h=400". */
const widthOf = (args: string): number => Number(/(?:^| )w=(\d+)/.exec(args)?.[1] ?? 0);

/**
 * Draws the pen's marks on words. A slide is laid out first, and then the pen
 * goes around the words where they are. Here nobody knows that until a reader
 * opens the page, so each mark is drawn around about as much room as its words
 * take, and stretches to them. "label" is how tall the words of an svg are
 * that say nothing of their size, in the svg's own units.
 */
const marked = (html: string, page: Page, problems: string[], label: number): string => {
  const drawnFor = (style: string, n: string, words: string, box: { x: number; y: number; w: number; h: number }) => {
    const paths = ink(page.strokes[Number(n)], { box, words });
    if (!paths || /pointer|link/.test(style)) {
      problems.push(`a chapter has no pen for "${style}"`);
    }
    return paths ?? "";
  };
  const plainOf = (words: string) => words.replace(/<[^>]+>|&\w+;/g, "x");
  return html
    // Words in a drawing of their own, which says where they start
    .replace(
      /<g class="ink ([a-z ]+)" data-stroke="(\d+)"><\/g>(<text\b([^>]*)>((?:(?!<\/text>).)*))/gs,
      (_, style: string, n: string, text: string, attrs: string, words: string) => {
        const number = (name: string, or: number) => Number(new RegExp(`\\b${name}="([-\\d.]+)`).exec(attrs)?.[1] ?? or);
        const size = number("font-size", label);
        const w = (wideOf(plainOf(words)) * size) / 36;
        const anchor = /text-anchor="(\w+)"/.exec(attrs)?.[1];
        const x = number("x", 0) - (anchor === "middle" ? w / 2 : anchor === "end" ? w : 0);
        const box = { x, y: number("y", 0) - size * 0.98, w, h: size * 1.28 };
        return `<g class="ink ${style}">${drawnFor(style, n, plainOf(words), box)}</g>${text}`;
      },
    )
    .replace(
    /<svg class="ink ([a-z ]+)" data-stroke="(\d+)"><\/svg>((?:(?!<\/span>).)*)/g,
    (_, style: string, n: string, words: string) => {
      const plain = plainOf(words);
      const [w, h] = [Math.max(wideOf(plain), 20), 36 * 1.35];
      const paths = drawnFor(style, n, plain, { x: 0, y: 0, w, h });
      // Its box is the words' own, whatever size they are. The mark is drawn
      // past it, as on a slide, but a box as wide as the mark would widen a
      // phone's page when the words end at its edge.
      return `<svg class="ink ${style}" viewBox="0 0 ${+w.toFixed(1)} ${h}" preserveAspectRatio="none" style="width:100%;height:100%">${paths}</svg>${words}`;
    },
  );
};

/** Sets what stands between backticks as code. */
const coded = (html: string): string => {
  const code = /`([^`<]+)`/g;
  return html
    .replace(/<text\b[^>]*>.*?<\/text>/gs, (text) => text.replace(code, '<tspan class="code">$1</tspan>'))
    .replace(code, "<code>$1</code>");
};

/** How a block with no "| phone:" is drawn on a phone: a timeline runs down
 *  the page, and questions stand on a line, whose steps would be too narrow. */
const forPhone = (head: string): string =>
  head
    .replace(/^timeline\b/, "timeline upright")
    .replace(/^(stairs|fork)\b/, "fork branch=190");

/** Reads the lines of a `drawing` fence, and draws it for the three widths. */
export function drawingOf(source: string, id: string): DrawingParts {
  const problems: string[] = [];
  let figure = "";
  let title = "";
  let text = "";
  let slide = "";
  const shared: Part[] = [{ share: 100, blocks: [] }];
  let own: Part[] | undefined; // a phone's own drawing
  for (const line of source.split("\n")) {
    const parts = own ?? shared;
    const part = parts[parts.length - 1];
    const block = part.blocks[part.blocks.length - 1];
    const side = /^\[(left|right)(?: (\d+))?\]$/.exec(line.trim());
    if (line.startsWith("# ")) title = line.slice(2).trim();
    else if (line.startsWith("id:")) figure = line.slice(3).trim();
    else if (line.startsWith("text:")) text = line.slice(5).trim();
    else if (line.startsWith("slide:")) slide = line.slice(6).trim();
    else if (line.trim() === "[phone]") own = [{ share: 100, blocks: [] }];
    else if (side) {
      if (side[1] === "left") part.share = Number(side[2] ?? 50);
      else parts.push({ share: 100 - part.share, blocks: [] });
    } else if (!line.trim()) continue;
    else if (/^\s*-\s/.test(line) || line.startsWith("<")) {
      if (block) block.lines.push(line);
      else problems.push(`a line with no block over it: ${line}`);
    } else part.blocks.push({ head: line.trim(), lines: [] });
  }
  if (!title) problems.push('no title: start it with "# "');
  if (!text) problems.push('no "text:" line that says what it shows');
  if (title.split("`").length % 2 === 0) problems.push("a backtick in the title has no other");

  const draw = (name: "wide" | "middle" | "phone", width: number): string => {
    const phone = name !== "wide"; // a middle one has the phone's layout
    const parts = (phone && own) || shared;
    const page: Page = {
      id: `${id}-${name}`,
      fail: (message) => void problems.push(message),
      note: (message) => void problems.push(message),
      icon: iconOf,
      picture: (name) => {
        const found = pictureOf(name, slide);
        if (!found) {
          problems.push(`no picture "${name}" in videos/pictures or in the folder of the video that "slide:" names`);
          return { src: null, shape: 1, about: {} };
        }
        const shape = webpShape(readFileSync(path.join(VIDEOS, found.at)));
        return { src: `${PICTURES_URL}/${found.at}`, shape, about: found.about };
      },
      logo: () => null,
      strokes: [],
    };
    const room = width - BETWEEN * (parts.length - 1);
    const drawn = parts.map(({ share, blocks }) => {
      const own = phone ? width : Math.round((room * share) / 100);
      const inside = blocks.map(({ head, lines }) => {
        const [wide, narrow] = head.split(/\s+\|\s+phone:\s*/);
        const spec = phone ? (narrow ?? forPhone(wide)) : wide;
        const [kind, args] = /^(\w+)\s*(.*)$/.exec(spec)?.slice(1) ?? ["", ""];
        if (phone && kind === "svg" && widthOf(args) > PHONE_SVG) {
          problems.push(`an svg ${widthOf(args)} wide is too small to read on a phone: give the phone a drawing of its own after a line [phone], at most ${PHONE_SVG} wide`);
        }
        const sized = phone && kind === "svg" && !widthOf(args) ? `${args} w=${PHONE_SVG}` : args;
        const block = BLOCKS[kind];
        if (!block) {
          problems.push(`there is no block "${kind}"`);
          return "";
        }
        const raw = kind === "svg" ? lines.join("\n") : "";
        const items = raw
          ? []
          : lines.map((line) =>
              // A phone's lines break where they have to, not where a wide
              // drawing's do.
              itemOf(page, phone ? line.replaceAll(" // ", " ") : line),
            );
        // An svg or a picture would grow with the room in a middle one, and an
        // svg's words with it. So each is at most as wide there as it is drawn.
        const most = name !== "middle" ? own : kind === "svg" ? widthOf(sized) : kind === "image" ? PHONE : own;
        const across = Math.min(own, most);
        const html = coded(block(page, sized, items, 0, across, raw));
        if (html.includes("`")) problems.push(`a backtick in "${head}" has no other on its line`);
        // An svg drawn narrower than its room grows to it. Its labels are as
        // much smaller in its own units (--in), so that they come out as large
        // as every other drawing's. One that shrinks keeps them as they are.
        const grows = kind === "svg" && name !== "phone" && widthOf(sized) ? widthOf(sized) / across : 1;
        return marked(
          grows < 1 ? html.replace('<svg class="line"', `$& style="--in:${+grows.toFixed(3)}"`) : html,
          page,
          problems,
          LABEL[name] * Math.min(grows, 1),
        );
      });
      return `<div class="part" style="width:${own}px">${inside.join("")}</div>`;
    });
    return still(drawn.join(""));
  };
  const [wide, middle, phone] = [draw("wide", WIDE), draw("middle", MIDDLE), draw("phone", PHONE)];
  if (problems.length) throw new Error([...new Set(problems)].join("; "));
  return { ...(figure ? { id: figure } : {}), title, text, wide, middle, phone };
}

function element(name: string, attributes: Record<string, string>): Node {
  return {
    type: "mdxJsxFlowElement",
    name,
    attributes: Object.entries(attributes).map(([key, value]) => ({
      type: "mdxJsxAttribute",
      name: key,
      value,
    })),
    children: [],
    data: { _mdxExplicitJsx: true },
  };
}

export default function remarkDrawings() {
  return (tree: Node, file: VFile): void => {
    let count = 0;
    const visit = (node: Node, asked: boolean): void => {
      node.children?.forEach((child, i) => {
        if (child.type !== "code" || child.lang !== "drawing") {
          visit(child, asked || child.name === "MultipleChoice");
          return;
        }
        try {
          const drawn = drawingOf(child.value ?? "", `drawing-${++count}`);
          node.children![i] = element("Drawing", { ...drawn, ...(asked ? { size: "question" } : {}) });
        } catch (error) {
          const line = child.position?.start.line;
          throw new Error(
            `${file.path ?? "chapter"}:${line ?? ""}: the drawing cannot be drawn: ${(error as Error).message}`,
          );
        }
      });
    };
    visit(tree, false);
  };
}

/** A `drawing` fence as Ask AI reads it: its title and what it shows, on a
 *  line of its own. */
export function drawingText(source: string): string {
  const title = /^# (.+)$/m.exec(source)?.[1].trim() ?? "";
  const text = /^text:\s*(.+)$/m.exec(source)?.[1].trim() ?? "";
  return `[Figure: ${title}${/[.?!:]$/.test(title) ? "" : "."} ${text}]`;
}

/** A question's text as Ask AI reads it, without its drawings, for the app,
 *  which cannot show them yet. The words around one say all of it too. */
export const withoutDrawings = (text: string): string => text.replace(/^\[Figure: .*\]$\n*/gm, "").trim();
