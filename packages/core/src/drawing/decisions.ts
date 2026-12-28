/** The blocks that lead to an answer: questions with a yes or a no as stairs, as a fork, or as a flow, and a tree. */
import type { Block } from "./blocks.ts";
import { BODY, EDGE } from "./colors.ts";
import { type Item, step, take, takeCue, type Taken } from "./cues.ts";
import { icon, numbered } from "./icons.ts";
import { pair } from "./inline.ts";
import { type Page, timesOf } from "./page.ts";
import { linesIn, wideOf } from "./sizes.ts";
import { stroke } from "./strokes.ts";
import { cells, escape, options, px } from "./text.ts";

interface Question {
  words: string;
  /** The last line, which says where every yes leads. */
  end: boolean;
  time: number;
  /** The answer that leads away, and the one that goes on. */
  no?: string;
  yes: string;
  result: Taken | null;
  when: number;
}
/** The questions of a "stairs" or a "fork", and how many of them the story passes. */
const asks = (page: Page, items: Item[], t: number): { steps: Question[]; left: number } => {
  const times = step(items, t, 0.4);
  const steps = items.map((item, i): Question => {
    const [words, side, onward] = cells(item.rest), end = Boolean(item.flags.end), [ts, answer] = takeCue(page, side ?? ""), m = /^(.+?)\s*>\s*(.*)$/.exec(answer), result = m && take(page, m[2]);
    if (!end && !m) page.fail(`${page.id}: a question needs an answer that leads away, such as "| No > Disclose it": ${item.rest}`);
    return { words, end, time: times[i], no: m?.[1], yes: onward ?? (/^yes/i.test(m?.[1] ?? "") ? "No" : "Yes"), result, when: ts ?? result?.time ?? times[i] + 0.9 };
  });
  if (!steps.at(-1)?.end || steps.filter((s) => s.end).length !== 1) page.fail(`${page.id}: the last line says where every yes leads: - @cue (end) Accrue it`);
  const stops = items.findIndex((item) => item.flags.no);
  return { steps, left: stops < 0 ? steps.length : stops };
};
/** Green is for "yes", so a "no" that goes on is black, on the same green line. */
const tone = (word: string) => (/^yes/i.test(word) ? "" : " not");
/** A question, or the place where every yes leads, which turns green as the voice gets there. */
const askedWords = (page: Page, s: Pick<Question, "words" | "end" | "time">, lit: boolean): string => {
  const { fx, moves } = timesOf(page), green = moves ? fx(s.time, "turn") : ' style="color:var(--green-text)"';
  return s.end ? `<div class="turn"${lit ? green : ""}>${pair(page, s.words, { bold: false })}</div>` : `<div class="q-is"${fx(s.time)}>${pair(page, s.words, { bold: false })}</div>`;
};

// Questions with a yes or a no, in order. "stairs" goes down a step for each yes, and "fork" is a line that goes on for each
// yes, with a branch for each no. Both take the lines of a flow: - @q1 Is it probable? | @n1 No > Disclose it   and at the
// end   - @fin (end) Accrue it. (no) in front of a question says that the story leaves there, so nothing past it lights up.
// Stairs take a last line   - @sep (note) Reported separately   which the pen writes over the last step, with an arrow down to it.
// With times, a part that lights up stands over its gray self. Without them, it takes its place.
export const stairs: Block = (page, args, all, t, width) => {
  const { fx, hide, moves } = timesOf(page), items = all.filter((item) => !item.flags.note), notes = all.filter((item) => item.flags.note);
  const { steps, left } = asks(page, items, t), n = steps.length, gap = 6, w = (width - gap * (n - 1)) / n, L = 45, DISC = 62, IN = 50, FADE = 180, FLOOR = 96;
  const rise = Number(options(args)[0].rise ?? (n > 3 ? 124 : 150));
  const room = (i: number) => w - (i ? IN : 0) - 12, lines = (s: Question, i: number) => s.words.split(/\s*;;\s*/).reduce((sum, part) => sum + linesIn(part, room(i)), 0);
  const top = Math.max(...steps.map((s, i) => lines(s, i) * L + 14 + (s.end ? 0 : DISC) - i * rise)), tall = top + (n - 1) * rise + FLOOR;
  const fill = (edge: string, body: string) => `linear-gradient(${edge}, ${edge}) top / 100% 4px no-repeat, linear-gradient(to bottom, ${body}, #ffffff)`;
  const drop = (yes: string) => `<svg width="24" height="${rise}"><path d="M12 5V${rise - 16}M3 ${rise - 25}L12 ${rise - 16}L21 ${rise - 25}" /><text x="12" y="${rise / 2 + 7}">${yes}</text></svg>`; // from the end of one step to the start of the next
  return `<div class="stairs" style="width:${px(width)};height:${px(tall)}">${steps.map((s, i) => {
    const x = i * (w + gap), y = top + i * rise, lit = i <= left, at = `left:${px(x)};top:${px(y)};width:${px(w)};height:${s.end ? FLOOR : FADE}px`;
    const said = notes.map((note) => { // over the words of the last step, and lined up with them
      const rows = note.rest.split(" // "), over = y - 10 - lines(s, i) * L, x1 = x + IN;
      return `<svg class="noted" width="${px(width)}" height="${px(tall)}">${stroke(page, "circle", note.time ?? s.time + 1, { svg: true, stay: true, shape: "arrow", seed: note.rest, at: [[x1 + 132, over - 104], [x1 + 104, over - 8]], bend: -0.2 })}<g${fx(note.time ?? s.time + 1, "fade")}>${rows.map((row, r) => `<text x="${x1}" y="${over - 126 - (rows.length - 1 - r) * L}">${escape(row)}</text>`).join("")}</g></svg>`;
    });
    const ways: [string, number][] = i < left ? (moves ? [["", 0], [" on", 1]] : [[" on", 1]]) : [["", 0]];
    return (moves || !lit ? `<div class="tread" style="${at};background:${fill("var(--ahead)", "#f1f3f5")}"></div>` : "")
      + (lit ? `<div class="tread"${hide} style="${at};background:${fill(EDGE[s.end ? "green" : "gray"], s.end ? BODY.green : "#e1e4e8")}"${fx(s.time, "sweep", 0.8)}></div>` : "")
      + `<div class="ask" style="left:${px(x + (i ? IN : 0))};bottom:${px(tall - y + 10)};width:${px(room(i))}">${s.end ? "" : numbered(page, i, lit && s.time)}${askedWords(page, s, lit)}</div>`
      + (s.no ? `<div class="no" style="left:${px(x + 22)};top:${px(y + 20)};width:${px(w - 80)}"${fx(s.when)}>${s.no}: ${pair(page, s.result!.rest, { bold: false })}</div>` : "")
      + (s.end ? said.join("") : ways.map(([on, goes]) => `<div class="yes${on}${tone(s.yes)}"${goes && moves ? ` aria-hidden="true"${hide}` : ""} style="left:${px(x + w + gap / 2 - 50)};top:${px(y)};height:${px(rise)}"${goes ? fx((steps[i + 1] ?? s).time - 0.25, "bob") : ""}>${drop(s.yes)}</div>`).join(""));
  }).join("")}</div>`;
};

export const fork: Block = (page, args, items, t, width) => {
  const { fx, hide, moves } = timesOf(page), { steps, left } = asks(page, items, t), o = options(args)[0], R = 31, L = 57, branch = Number(o.branch ?? 860);
  let y = R; const rows = steps.map((s) => { const at = y, no = at + Math.max(86, (linesIn(s.words, width - 100) - 1) * L + 80); y = no + 128; return { ...s, at, no: s.no ? no : 0, word: s.no }; });
  const last = rows.at(-1)!, tall = last.at + R + 4, line = (from: number, to: number) => `top:${px(from)};height:${px(to - from)}`;
  const reached = Math.min(left, rows.length - 1);
  return `<div class="fork" style="width:${px(width)};height:${px(tall)}"><div class="thread" style="${line(R, last.at)}"></div>`
    + rows.slice(0, reached).map((s, i) => `<div class="thread lit-on"${hide} style="${line(s.at, rows[i + 1].at)}"${fx(rows[i + 1].time - 0.45, "down", 0.6)}></div>`).join("")
    + (moves ? `<div class="thread glint"${hide} style="${line(R, rows[reached].at)}" data-run="${rows[reached].at - R + 140}"${fx(rows[reached].time + 0.4, "fall")}><i></i></div>` : "")
    + rows.map((s, i) => {
      const lit = i <= left, leaves = i === left, out = `M0 0V${s.no - s.at - 50}Q0 ${s.no - s.at} 50 ${s.no - s.at}H${branch}`, tip = `M${branch - 11} ${s.no - s.at - 11}l11 11l-11 11`;
      const size = `style="top:${px(s.at)}" width="${branch + 40}" height="${s.no - s.at + 20}"`, end = `style="left:${branch - 70}px;top:${px(s.no - 58)}`;
      return (s.no ? (moves ? `<svg class="branch" ${size}><path d="${out}${tip}" /></svg>` : "")
        // Where the answer is no, the story leaves: one line runs from the question's circle to the arrow's tip.
        + (leaves ? `<svg class="branch taken"${hide} ${size}${fx(s.when, "leave", 1.1)}><path d="${out.replace("M0 0", `M0 ${R}`)}" pathLength="1000"${moves ? "" : ' style="opacity:1"'} /><path d="${tip}" /></svg>` : `<svg class="branch on"${hide} ${size}${fx(s.when, "sweep", 0.8)}><path d="${out}${tip}" /></svg>`)
        + (moves || !leaves ? `<div class="way" ${end}">${s.word}</div>` : "") + (leaves ? `<div class="way goes"${moves ? ` aria-hidden="true"${hide}` : ""} ${end}"${fx(s.when + 0.6, "fade")}>${s.word}</div>` : "") + `<div class="out${leaves ? " goes" : ""}" style="left:${branch + 66}px;top:${px(s.no - L / 2)};width:${px(width - branch - 66)}"${fx(s.result!.time ?? s.when + 0.3)}>${pair(page, s.result!.rest, { bold: false })}</div>`
        + (i < left && i < rows.length - 1 ? (moves ? [false, true] : [true]) : [false]).map((on) => `<div class="way on-line${on ? " goes" : ""}${tone(s.yes)}" style="top:${px((s.no + (rows[i + 1] ?? s).at - R) / 2 - 22)}"${on && moves ? ` aria-hidden="true"${hide}${fx(rows[i + 1].time - 0.25, "fade")}` : ""}><svg width="62" height="45"><text x="31" y="33">${s.yes}</text></svg></div>`).join("") : "")
        + `<div class="stop-at" style="top:${px(s.at - R)}">${s.end ? `${moves || !lit ? `<em>${icon(page, "check")}</em>` : ""}${lit ? `<em class="on end"${hide}${fx(s.time, "pop")}>${icon(page, "check")}</em>` : ""}` : numbered(page, i, lit && s.time)}</div>`
        + `<div class="ask" style="top:${px(s.at - L / 2)};width:${px(width - 100)}">${askedWords(page, s, lit)}</div>`;
    }).join("") + `</div>`;
};

export const flow: Block = (page, args, items, t) => {
  // - @q1 Is it probable? ;; note | No > Disclose it ;; note | Yes   and at the end   - (end) Accrue it
  const { fx } = timesOf(page), times = step(items, t, 0.4);
  const wire = Math.max(200, ...items.map((item) => wideOf(/^(.*?)\s*>/.exec(cells(item.rest)[1] ?? "")?.[1] ?? "") + 60));
  return `<div class="flow" style="--wire:${px(wire)}">${items.map((item, n) => {
    const last = n === items.length - 1;
    if (item.flags.end) return `<div class="gend"${fx(times[n])}>${pair(page, item.rest)}</div>`;
    const [question, side, onward] = cells(item.rest);
    const [ts, answer] = takeCue(page, side ?? "");
    const m = /^(.+?)\s*>\s*(.*)$/.exec(answer);
    const result = m && take(page, m[2]);
    const when = ts ?? result?.time ?? times[n] + 0.9;
    const down = item.flags.down === undefined ? times[n + 1] : item.flags.down;
    return `<div class="gate"><div class="qbox"${fx(times[n])}>${pair(page, question, { bold: false })}</div>${m ? `<div class="wire"${fx(when, "fade")}><span>${escape(m[1])}</span></div><div class="out"${fx(result!.time ?? when + 0.15, "left")}>${pair(page, result!.rest, { bold: false })}</div>` : ""}</div>${last ? "" : `<div class="down"${fx(typeof down === "number" ? down - 0.1 : when, "fade")}><span>${onward ?? (m ? (/^yes/i.test(m[1]) ? "No" : "Yes") : "")}</span></div>`}`;
  }).join("")}</div>`;
};

interface Node extends Item {
  time: number;
  kids: Node[];
}
export const tree: Block = (page, args, items, t) => {
  // Nested by two spaces a level.
  const { fx } = timesOf(page), times = step(items, t, 0.2);
  const nodes = items.map((item, n): Node => ({ ...item, time: times[n], kids: [] }));
  const roots: Node[] = [];
  const trail: Node[] = [];
  for (const node of nodes) {
    (node.depth ? trail[node.depth - 1].kids : roots).push(node);
    trail[node.depth] = node;
  }
  const draw = (node: Node, top: boolean): string => `<div class="tn">${top ? "" : `<i class="wh"${fx(node.time, "fade")}></i><i class="wv"${fx(node.time, "fade")}></i>`}<div class="tb"${fx(node.time)}>${pair(page, node.rest, { bold: top || / ;; /.test(node.rest) })}</div>${node.kids.length ? `<div class="tk"><i class="stem"${fx(node.kids[0].time, "fade")}></i>${node.kids.map((kid) => draw(kid, false)).join("")}</div>` : ""}</div>`;
  return `<div class="tree">${roots.map((root) => draw(root, true)).join("")}</div>`;
};
