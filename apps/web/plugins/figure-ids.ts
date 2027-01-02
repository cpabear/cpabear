// Figure IDs: every drawing and every Mermaid diagram in the chapters has a
// fixed ID, such as FIG-AUD-00123, so that a person, a coding agent, or a link
// can name one figure, and keep naming it when it moves or changes. An ID is
// FIG, the exam section the figure was made for, and a five-digit number, the
// next one free in that section. Like a question's (see question-ids.ts), it
// never changes, even if the figure moves to another exam section.
//
// It is the first line of the figure's fence, so a search of docs/ for the ID
// finds the figure's source:
//
//   ```drawing                     ```mermaid
//   id: FIG-AUD-00123              %% FIG-BAR-00045
//   # Is it a related party?       graph LR
//
// It is also the figure's anchor on the page (#FIG-AUD-00123).
//
// A simulation's explanation may have a drawing too, as the text of a call in
// its TypeScript, drawing(`...`), whose first line is the ID as well
// (simulation-drawings.ts).
//
// `npm run write-figure-ids` gives every figure without one a new ID
// (scripts/write-figure-ids.mjs), plugins/book-refs.ts fails the build when a
// figure has none or repeats one, and /admin/figures shows them all
// (plugins/figures.ts).
//
// This module only reads source text, so the build and the scripts share one
// definition of where figures are. It imports nothing, so Node.js can run it
// as it is.

export type FigureKind = "drawing" | "diagram";

export const FIGURE_ID = /^FIG-(FAR|AUD|REG|BAR|ISC|TCP)-\d{5}$/;
const DIGITS = 5;

/** A reference that names a figure rather than a page or section. */
export const isFigureRef = (ref: string): boolean => /^FIG-/.test(ref);

export type FoundFigure = {
  kind: FigureKind;
  /** The ID as written, which may be malformed, or null if there is none. */
  id: string | null;
  /** A drawing's title. Diagrams have none. */
  title: string | null;
  /** 0-based line of the fence that opens the figure. */
  line: number;
};

const FENCE = /^\s{0,3}(`{3,}|~{3,})\s*(\w*)/;
/** What opens and closes a drawing in a simulation. */
const CALL = /\bdrawing\(`$/;
const CALL_END = /^\s*`\)/;
const KINDS: Record<string, FigureKind | undefined> = { drawing: "drawing", mermaid: "diagram" };
const DRAWING_ID = /^id:\s*(\S*)\s*$/;
const DIAGRAM_ID = /^%%\s*(FIG\S*)\s*$/i;

/** The ID in the text of a Mermaid diagram, as the page gets it. */
export const diagramId = (value: string): string | null =>
  DIAGRAM_ID.exec(value.trimStart().split("\n", 1)[0])?.[1] ?? null;

/** Every figure in the lines of a chapter or of a file of simulations, in order. */
export function findFigures(lines: string[]): FoundFigure[] {
  const found: FoundFigure[] = [];
  let fence: string | null = null;
  let figure: FoundFigure | null = null;
  lines.forEach((text, line) => {
    const mark = FENCE.exec(text);
    if (fence === null && CALL.test(text)) {
      fence = "drawing(";
      figure = { kind: "drawing", id: null, title: null, line };
      found.push(figure);
    } else if (fence === "drawing(" && CALL_END.test(text)) {
      fence = null;
      figure = null;
    } else if (fence === null) {
      if (!mark) return;
      fence = mark[1];
      const kind = KINDS[mark[2]];
      figure = kind ? { kind, id: null, title: null, line } : null;
      if (figure) found.push(figure);
    } else if (mark && mark[1][0] === fence[0] && mark[1].length >= fence.length) {
      fence = null;
      figure = null;
    } else if (figure?.kind === "drawing") {
      figure.id ??= DRAWING_ID.exec(text)?.[1] ?? null;
      if (text.startsWith("# ")) figure.title ??= text.slice(2).trim();
    } else if (figure && line === figure.line + 1) {
      figure.id = diagramId(text);
    }
  });
  return found;
}

/** The line that gives a figure its ID, which goes under the line that opens
 *  its fence. */
export const idLine = (kind: FigureKind, id: string): string =>
  kind === "drawing" ? `id: ${id}` : `%% ${id}`;

/** The next ID in an exam section: one more than the highest in `taken`, which
 *  then has it too. */
export function newFigureId(section: string, taken: Set<string>): string {
  const prefix = `FIG-${section}-`;
  let highest = 0;
  for (const id of taken) {
    if (id.startsWith(prefix)) highest = Math.max(highest, Number(id.slice(prefix.length)) || 0);
  }
  const id = prefix + String(highest + 1).padStart(DIGITS, "0");
  taken.add(id);
  return id;
}
