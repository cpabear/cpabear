// Reads the book's formulas, for the apps. The site sets LaTeX with KaTeX,
// which needs a web page, so this reads the small part of LaTeX that the cards
// and questions use into a tree that native views can draw, and into a line of
// plain text for formulas inside a sentence and for screen readers. A command
// it does not know is an error, which stops the build
// (apps/web/scripts/write-app-content.ts): add the command here, or write the
// formula another way.

export type MathNode =
  /** Words or a number, or a variable in italics. */
  | { kind: "text"; text: string; italic?: true }
  /** A sign between two things, with space on both sides: +, ×, =. */
  | { kind: "sign"; text: string }
  | { kind: "space" }
  | { kind: "row"; items: MathNode[] }
  | { kind: "fraction"; top: MathNode; bottom: MathNode }
  | { kind: "root"; body: MathNode }
  | { kind: "script"; base: MathNode; sup: MathNode | null; sub: MathNode | null }
  /** Lines set one under another, aligned where each has its "&": what is
   *  before it on the left, and the rest on the right. */
  | { kind: "lines"; lines: { left: MathNode; right: MathNode }[] };

const SIGNS: Record<string, string> = {
  "\\times": "×",
  "\\div": "÷",
  "\\pm": "±",
  // A minus sign, longer than a hyphen, as KaTeX sets it on the site.
  "-": "\u2212",
  "+": "+",
  "=": "=",
  "<": "<",
  ">": ">",
};
const LETTERS: Record<string, string> = { "\\Delta": "Δ", "\\alpha": "α" };

const TOKEN = /\\[a-zA-Z]+|\\[^a-zA-Z]|\d[\d.]*|[^\s]/g;

const row = (items: MathNode[]): MathNode =>
  items.length === 1 ? items[0] : { kind: "row", items };

/** The formula as a tree. */
export function parseMath(tex: string): MathNode {
  // \text{...} keeps its spaces, so it is taken out before the rest is cut
  // into tokens, and each is named by its place.
  const texts: string[] = [];
  const source = tex.replace(/\\text\s*\{([^{}]*)\}/g, (_, text: string) => {
    texts.push(text.replace(/\\([%$&#_])/g, "$1"));
    return `\\text{${texts.length - 1}}`;
  });
  const tokens = source.match(TOKEN) ?? [];
  let at = 0;

  const fail = (what: string): never => {
    throw new Error(`${what} in the formula "${tex.trim()}"`);
  };
  const expect = (token: string) => {
    if (tokens[at++] !== token) fail(`"${token}" expected`);
  };
  const group = (): MathNode => {
    expect("{");
    const body = sequence((token) => token === "}");
    expect("}");
    return body;
  };
  /** What a script or a command applies to: a group, or one thing. */
  const argument = (): MathNode => (tokens[at] === "{" ? group() : one());

  function one(): MathNode {
    const token = tokens[at++];
    if (token === undefined) return fail("Something is missing");
    if (token in SIGNS) return { kind: "sign", text: SIGNS[token] };
    if (token in LETTERS) return { kind: "text", text: LETTERS[token] };
    switch (token) {
      case "{": {
        at--;
        return group();
      }
      case "\\text": {
        expect("{");
        const text = texts[Number(tokens[at++])];
        expect("}");
        return { kind: "text", text };
      }
      case "\\frac":
        return { kind: "fraction", top: argument(), bottom: argument() };
      case "\\sqrt":
        return { kind: "root", body: argument() };
      case "\\left":
      case "\\right":
        return { kind: "text", text: tokens[at++] ?? fail("A bracket is missing") };
      case "\\quad":
      case "\\ ":
        return { kind: "space" };
      case "\\%":
      case "\\$":
        return { kind: "text", text: token.slice(1) };
      case "\\begin":
        return aligned();
    }
    if (token.startsWith("\\")) return fail(`${token} is not one that math.ts reads,`);
    if (/^[a-zA-Z]$/.test(token)) return { kind: "text", text: token, italic: true };
    if (/^[\d.,()[\]/$%]+$/.test(token)) return { kind: "text", text: token };
    return fail(`"${token}" is not a character that math.ts reads,`);
  }

  function sequence(ends: (token: string) => boolean): MathNode {
    const items: MathNode[] = [];
    while (at < tokens.length && !ends(tokens[at])) {
      let node = one();
      let sup: MathNode | null = null;
      let sub: MathNode | null = null;
      while (tokens[at] === "^" || tokens[at] === "_") {
        if (tokens[at++] === "^") sup = argument();
        else sub = argument();
      }
      if (sup || sub) node = { kind: "script", base: node, sup, sub };
      const last = items.at(-1);
      // Digits, commas, and the like make one number.
      if (node.kind === "text" && !node.italic && last?.kind === "text" && !last.italic) {
        items[items.length - 1] = { kind: "text", text: last.text + node.text };
      } else {
        items.push(node);
      }
    }
    return row(items);
  }

  function aligned(): MathNode {
    const name = () => {
      expect("{");
      let word = "";
      while (at < tokens.length && tokens[at] !== "}") word += tokens[at++];
      expect("}");
      if (word !== "aligned") fail(`"${word}" is not one that math.ts reads,`);
    };
    name();
    const ends = (token: string) => token === "&" || token === "\\\\" || token === "\\end";
    const lines: { left: MathNode; right: MathNode }[] = [];
    while (tokens[at] !== "\\end") {
      if (at >= tokens.length) fail("\\end is missing");
      const left = sequence(ends);
      if (tokens[at] === "&") {
        at++;
        lines.push({ left, right: sequence(ends) });
      } else {
        lines.push({ left: { kind: "row", items: [] }, right: left });
      }
      if (tokens[at] === "&") fail('More than one "&" on a line');
      if (tokens[at] === "\\\\") at++;
    }
    expect("\\end");
    name();
    return { kind: "lines", lines };
  }

  const tree = sequence(() => false);
  return tree;
}

const SUPERSCRIPTS: Record<string, string> = Object.fromEntries(
  [..."0123456789"].map((digit, i) => [digit, "⁰¹²³⁴⁵⁶⁷⁸⁹"[i]]),
);
const SUBSCRIPTS: Record<string, string> = Object.fromEntries(
  [..."0123456789"].map((digit, i) => [digit, "₀₁₂₃₄₅₆₇₈₉"[i]]),
);

const isOne = (text: string): boolean => /^[\w.,$%Δα]*$/.test(text);
const wrapped = (text: string): string => (isOne(text) ? text : `(${text})`);

function raised(text: string, marks: Record<string, string>, sign: string): string {
  const characters = [...text];
  return characters.every((c) => c in marks)
    ? characters.map((c) => marks[c]).join("")
    : `${sign}${wrapped(text)}`;
}

/** The formula on one line: "√(2 × 48,000 × 75 ÷ 5) = 1,200". */
export function mathText(node: MathNode): string {
  switch (node.kind) {
    case "text":
      return node.text;
    case "sign":
      return ` ${node.text} `;
    case "space":
      return " ";
    case "row":
      return node.items.map(mathText).join("").replace(/ {2,}/g, " ").trim();
    case "fraction":
      return `${wrapped(mathText(node.top))}/${wrapped(mathText(node.bottom))}`;
    case "root":
      return `√${wrapped(mathText(node.body))}`;
    case "script":
      return (
        mathText(node.base) +
        (node.sub ? raised(mathText(node.sub), SUBSCRIPTS, "_") : "") +
        (node.sup ? raised(mathText(node.sup), SUPERSCRIPTS, "^") : "")
      );
    case "lines":
      return node.lines
        .map(({ left, right }) => `${mathText(left)} ${mathText(right)}`)
        .join(" ")
        .replace(/ {2,}/g, " ")
        .trim();
  }
}
