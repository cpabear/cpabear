// Remark plugin for the drawings in the chapters: charts, diagrams, and rows
// of pictures, written as a few lines of text in a `drawing` fence and drawn
// at build time by the code that draws the videos' slides (packages/core/src/
// drawing; videos/README.md says how to write each block):
//
//   ```drawing
//   # Is it a discontinued operation?
//   text: Three questions in order. If the answer to one is no, ...
//   stairs | phone: fork branch=250
//   - Is it a component // of the company? | No > Continuing operations
//   - (end) Discontinued // operations
//   ```
//
// The first line is the title. "text:" says in words what the drawing shows,
// for screen readers, search, and Ask AI, none of which can see it. Then come
// the blocks. What follows "| phone:" is drawn in place of a block on a narrow
// screen. A line [left 46], with the share of the width it takes, and a line
// [right] set two parts side by side, which stand one under the other on a
// phone.
//
// Each drawing is drawn twice, once for a wide column and once for a narrow
// one, and src/components/Drawing shows the one that fits. The build fails on
// a drawing with no title or text, or one that cannot be drawn.

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { BLOCKS } from "@cpabear/core/drawing/blocks";
import { itemOf } from "@cpabear/core/drawing/cues";
import type { Page } from "@cpabear/core/drawing/page";
import { insideOf, webpShape } from "@cpabear/core/drawing/sources";
import { still } from "@cpabear/core/drawing/still";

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

type VFile = { path?: string };

/** How wide a drawing is, in pixels of a slide, whose labels are 36 of them
 *  tall. drawing.css has the same two numbers. */
const WIDE = 1800;
const PHONE = 820;
/** The room between two parts that stand side by side. */
const BETWEEN = 120;

/** The pictures that chapters may use, each a copy of the videos' own. */
const PICTURES = path.join(__dirname, "../static/img/drawings");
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
  title: string;
  /** What the drawing shows, in words. */
  text: string;
  wide: string;
  phone: string;
};

type Block = { head: string; lines: string[] };
type Part = { share: number; blocks: Block[] };

/** Reads the lines of a `drawing` fence, and draws it for both widths. */
export function drawingOf(source: string, id: string): DrawingParts {
  const problems: string[] = [];
  let title = "";
  let text = "";
  const parts: Part[] = [{ share: 100, blocks: [] }];
  for (const line of source.split("\n")) {
    const part = parts[parts.length - 1];
    const block = part.blocks[part.blocks.length - 1];
    const side = /^\[(left|right)(?: (\d+))?\]$/.exec(line.trim());
    if (line.startsWith("# ")) title = line.slice(2).trim();
    else if (line.startsWith("text:")) text = line.slice(5).trim();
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

  const draw = (width: number, phone: boolean): string => {
    const page: Page = {
      id: `${id}-${phone ? "phone" : "wide"}`,
      fail: (message) => void problems.push(message),
      note: (message) => void problems.push(message),
      icon: iconOf,
      picture: (name) => {
        const file = path.join(PICTURES, `${name}.webp`);
        if (!existsSync(file)) {
          problems.push(`no picture static/img/drawings/${name}.webp`);
          return { src: null, shape: 1 };
        }
        return { src: `/img/drawings/${name}.webp`, shape: webpShape(readFileSync(file)) };
      },
      logo: () => null,
      strokes: [],
    };
    const room = width - BETWEEN * (parts.length - 1);
    const drawn = parts.map(({ share, blocks }) => {
      const own = phone ? width : Math.round((room * share) / 100);
      const inside = blocks.map(({ head, lines }) => {
        const [wide, narrow] = head.split(/\s+\|\s+phone:\s*/);
        const spec = phone && narrow ? narrow : wide;
        const [kind, args] = /^(\w+)\s*(.*)$/.exec(spec)?.slice(1) ?? ["", ""];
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
        return block(page, args, items, 0, own, raw);
      });
      return `<div class="part" style="width:${own}px">${inside.join("")}</div>`;
    });
    // A mark on words is a style of theirs here, with no pen to draw it.
    const html = drawn.join("").replace(
      /<span class="penned"><svg class="ink ([a-z ]+)"[^>]*><\/svg>/g,
      (_, style: string) => {
        if (!/^(highlight|underline)/.test(style)) {
          problems.push(`a chapter has no pen for "${style}"`);
        }
        return `<span class="penned ${style}">`;
      },
    );
    return still(html);
  };
  const [wide, phone] = [draw(WIDE, false), draw(PHONE, true)];
  if (problems.length) throw new Error([...new Set(problems)].join("; "));
  return { title, text, wide, phone };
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
    const visit = (node: Node): void => {
      node.children?.forEach((child, i) => {
        if (child.type !== "code" || child.lang !== "drawing") {
          visit(child);
          return;
        }
        try {
          const drawn = drawingOf(child.value ?? "", `drawing-${++count}`);
          node.children![i] = element("Drawing", drawn);
        } catch (error) {
          const line = child.position?.start.line;
          throw new Error(
            `${file.path ?? "chapter"}:${line ?? ""}: the drawing cannot be drawn: ${(error as Error).message}`,
          );
        }
      });
    };
    visit(tree);
  };
}

/** A `drawing` fence as Ask AI reads it: its title and what it shows. */
export function drawingText(source: string): string {
  const title = /^# (.+)$/m.exec(source)?.[1].trim() ?? "";
  const text = /^text:\s*(.+)$/m.exec(source)?.[1].trim() ?? "";
  return `[Figure: ${title}${/[.?!:]$/.test(title) ? "" : "."} ${text}]`;
}
