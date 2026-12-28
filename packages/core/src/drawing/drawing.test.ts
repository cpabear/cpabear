import { describe, expect, it } from "vitest";

import { BLOCKS } from "./blocks.ts";
import { itemOf } from "./cues.ts";
import { inline } from "./inline.ts";
import type { Clock, Page } from "./page.ts";
import { ink, stroke } from "./strokes.ts";

/** A page that has one icon, one picture with a head in it, and one logo. */
const pageOf = (clock?: Clock) => {
  const problems: string[] = [], notes: string[] = [];
  const page: Page = {
    id: "revenue",
    fail: (message) => void problems.push(message),
    note: (message) => void notes.push(message),
    icon: (name) => (name === "image" ? '<path d="M1 1" />' : null),
    picture: (name) => (name === "shop" ? { src: "/shop.webp", shape: 1.5, about: { heads: [[0.5, 0.2]] } } : { src: null, shape: 1, about: name === "later" ? { shows: "A shop" } : undefined }),
    logo: (name) => (name === "ibm" ? { src: "/ibm.svg", shape: 2 } : null),
    strokes: [],
    clock,
  };
  return { page, problems, notes };
};
/** A clock on which each cue is said at the time in its name: @t3 at 3 seconds. */
const clockOf = (): Clock => {
  const held = new Set<number>();
  return {
    start: 1,
    seconds: (cue, offset) => Number(cue.slice(1)) + Number(offset ?? 0),
    hold: (time) => void held.add(time),
    after: (time, gap) => time + gap,
    fx: (time, effect = "rise", duration) => ` data-t="${time}" data-fx="${effect}"${duration ? ` data-d="${duration}"` : ""}${held.has(time) ? " data-hide" : ""}`,
  };
};
const draw = (page: Page, text: string, width = 860) => {
  const [first, ...lines] = text.split("\n"), [, kind, args] = /^(\w+) ?(.*)$/.exec(first)!;
  const raw = kind === "svg" ? lines.join("\n") : "";
  return BLOCKS[kind]!(page, args, raw ? [] : lines.map((line) => itemOf(page, line)), page.clock?.start ?? 0, width, raw);
};
/** The attributes that say when a part comes, how, and when it goes. */
const TIMES = / data-(t|fx|d|hide|at|out|outd|run|say|stay|goes-on)\b/;

const TABLE = `table | Year 2 | Year 1
- @t2 Revenue | $16 billion | $15 billion
- @t3 (total) (hl@t4) Net earnings | __@t5 $2 billion__ | $1 billion`;
const CHART = `chart x=0..24 y=0..1800:600 $ xt="0 Day one, 24 Month 24"
- @t2 line 0,1800 24,0 at=12,1500 ;; Lease liability
- @t3 dot 12,900 ;; Half way
- @t4 ring 12,900`;

describe("a drawing on a page with no voice", () => {
  it("draws a table, with its amounts at the right and their units quiet", () => {
    const { page, problems } = pageOf(), html = draw(page, TABLE);
    expect(html).toContain('<th class="l"></th><th>Year 2</th><th>Year 1</th>');
    expect(html).toContain('<td class="l"><span>Revenue</span></td><td><span>$16 <span class="unit">billion</span></span></td>');
    expect(html).toContain('<tr class="total last">');
    expect(html).not.toMatch(TIMES);
    expect(problems).toEqual([]);
  });

  it("draws a chart, with its marks in place", () => {
    const { page, problems } = pageOf(), html = draw(page, CHART);
    expect(html).toContain('>$1,800</text>');
    expect(html).toContain('stroke="#00ab4f" stroke-width="8"');
    expect(html).toContain('font-weight="500" class="clear">Lease liability</text>');
    // The arrow to the line and the ring know their places, so nothing is left for the page to draw.
    expect(html).toMatch(/<g class="ink arrow" style="stroke:#00ab4f"><path /);
    expect(html).toMatch(/<g class="ink circle"><path /);
    expect(page.strokes).toEqual([]);
    expect(html).not.toMatch(TIMES);
    expect(problems).toEqual([]);
  });

  it("leaves a mark on words to the page, which finds their place", () => {
    const { page } = pageOf();
    expect(inline(page, "Pay ((@t3 $400)) by __@t4=yellow* June__.")).toBe(
      'Pay <span class="penned"><svg class="ink circle" data-stroke="0"></svg>$400</span> by <span class="penned"><svg class="ink highlight yellow" data-stroke="1"></svg>June.</span>',
    );
    expect(page.strokes).toEqual([{ shape: "circle", svg: false }, { shape: "highlight", svg: false }]);
    const box = { x: 0, y: 0, w: 90, h: 44 }, circle = ink(page.strokes[0], { box, words: "$400" });
    expect(circle).toMatch(/^(<path d="M[-\d. ]+L[-\d. ]+" stroke-width="[\d.]+"\/>)+$/);
    // The same words always get the same circle, and other words another.
    expect(ink(page.strokes[0], { box, words: "$400" })).toBe(circle);
    expect(ink(page.strokes[0], { box, words: "$500" })).not.toBe(circle);
  });

  it("shows every part as it is at the end, and none that is only there to move", () => {
    const { page, problems } = pageOf();
    const line = draw(page, "timeline 0..24\n- @t2 0 Day one\n- @t3 span green 3..9 Service");
    expect(line).not.toMatch(/ahead|drift/);
    const stairs = draw(page, "stairs\n- @t2 Is it probable? | No > Disclose it\n- @t3 (end) Accrue it");
    expect(stairs).toContain('<em class="on">1</em>');
    expect(stairs).not.toMatch(/aria-hidden|class="yes"/);
    const svg = draw(page, 'svg h=200\n<arrow x="0" y="0" width="400" class="green" data-at="t2!" text="Go" />\n<building x="0" y="90" width="90" height="90" green="t3" />\n<rect data-at="t4" data-fx="sweep" fill="var(--marker)" />');
    expect(svg).toContain("fill:var(--tint)");
    expect(svg).not.toMatch(/unlit|glow/);
    for (const html of [line, stairs, svg]) expect(html).not.toMatch(TIMES);
    expect(problems).toEqual([]);
  });

  it("says what it cannot draw", () => {
    const { page, problems, notes } = pageOf();
    draw(page, "text :nothing: and {nobody} and __@t2=zebra this__");
    draw(page, "image later 4:3");
    draw(page, "chart Costs");
    expect(problems).toEqual([
      'revenue: the pen has no style "zebra" (it has circle, black, highlight, yellow, line, arrow, from)',
      'there is no lucide icon "nothing"',
      'revenue: there is no logo "nobody" in videos/logos',
      "revenue: a chart needs x and y, such as x=0..24 y=0..1800:600",
    ]);
    expect(notes).toEqual(['no picture yet for "later" (1720 x 1290 pixels): A shop']);
  });
});

describe("names over the people in a picture", () => {
  const picture = (shape: number): Page["picture"] => () => ({ src: "/two.webp", shape, about: { heads: [[0.25, 0.1], [0.75, 0.2]] } });
  it("puts each over its own head, wherever the picture stands in its room", () => {
    const { page, problems } = pageOf(), at = (html: string) => [...html.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" text-anchor="middle">(\w+)/g)].map(([, x, y, name]) => [name, Number(x), Number(y)]);
    // The first name leans left and the second right, 50 from the head, and 98 over it.
    expect(at(draw({ ...page, picture: picture(1) }, "image two 1:1 w=400 | Ann | Ben"))).toEqual([["Ann", 50, -58], ["Ben", 350, -18]]);
    expect(at(draw({ ...page, picture: picture(2) }, "image two 1:1 w=400 | Ann | Ben"))).toEqual([["Ann", 50, 22], ["Ben", 350, 42]]);
    expect(problems).toEqual([]);
  });

  it("reports a name that has no head", () => {
    const { page, problems } = pageOf();
    draw({ ...page, picture: picture(1) }, "image two 1:1 w=400 | Ann | Ben | Cal");
    expect(problems).toEqual(['"two" cannot have 3 names: pictures.json does not say where the heads are']);
  });
});

it("keeps a company's name on one line, and still breaks one before it", () => {
  const { page } = pageOf();
  expect(inline(page, "Bear Inc. pays // LLC")).toBe("Bear&nbsp;Inc. pays<br />LLC");
});

describe("a drawing on a page with a voice", () => {
  it("says when each part comes, and how", () => {
    const { page, problems } = pageOf(clockOf()), html = draw(page, TABLE);
    expect(html).toContain('<tr class="" data-t="2" data-fx="left">');
    expect(html).toContain('<span class="lit" data-t="4" data-fx="under" data-d="0.4">Net earnings</span>');
    expect(html).toContain('<svg class="ink highlight" data-t="5" data-fx="pen" data-d="0.45" data-stroke="0"></svg>');
    expect(problems).toEqual([]);
  });

  it("keeps a part with a ! in its cue out of sight until then", () => {
    const { page } = pageOf(clockOf());
    expect(draw(page, "list\n- @t2! Later\n- @t3 Then")).toMatch(/data-t="2" data-fx="rise" data-hide>.*data-t="3" data-fx="rise">/);
  });

  it("leaves every mark to the page, so the pen can draw it at its time", () => {
    const { page } = pageOf(clockOf()), mark = stroke(page, "circle", 3, { svg: true, stay: true, shape: "arrow", seed: "a", at: [[0, 0], [90, 60]] });
    expect(mark).toBe('<g class="ink arrow" data-t="3" data-fx="pen" data-d="0.45" data-stay data-stroke="0"></g>');
    expect(ink(page.strokes[0])).toMatch(/^<path d="M0 /);
  });
});
