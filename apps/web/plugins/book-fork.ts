// The book's own "fork": questions with a yes or a no, in order, down a line.
//
// It draws what the videos' does (fork in packages/core/src/drawing/
// decisions.ts), with the same lines, classes, and look. But where an answer
// takes two lines or more, the questions stand further apart, so that the answer
// does not run up against the next one: a figure on a page can be as tall as it
// needs to be, and a slide cannot. It is here because a change to the shared
// code makes every video again, and it leaves out what only a voice needs: a
// part that lights up takes the place of its gray self.

import type { Block } from "@cpabear/core/drawing/blocks";
import { take } from "@cpabear/core/drawing/cues";
import { icon, numbered } from "@cpabear/core/drawing/icons";
import { pair } from "@cpabear/core/drawing/inline";
import { linesIn } from "@cpabear/core/drawing/sizes";
import { cells, options, px } from "@cpabear/core/drawing/text";

/** Half of a circle, and a line of a question's text. */
const R = 31;
const LINE = 57;
/** From the middle of a question's last line down to the line of its answer,
 *  and from there to the next question, as on a slide. */
const UNDER = 80;
const AFTER = 128;
/** What longer answers add over and under each question, besides their lines. */
const MORE = 26;

export const bookFork: Block = (page, args, items, _start, width) => {
  const branch = Number(options(args)[0].branch ?? 860);
  const stops = items.findIndex((item) => item.flags.no);
  const left = stops < 0 ? items.length : stops; // how many questions the story passes
  const asked = items.map((item) => {
    const [words, side, onward] = cells(item.rest);
    const [, answer, result] = /^(.+?)\s*>\s*(.*)$/.exec(side ?? "") ?? [];
    return { item, words, onward, answer, result: answer ? take(page, result).rest : "" };
  });
  // The longest answer sets the room for all of them, so the questions stay
  // evenly spaced.
  const room = width - branch - 66;
  const longest = Math.max(1, ...asked.map(({ result }) => linesIn(result, room)));
  const more = longest > 1 ? MORE : 0;
  let y = R;
  const rows = asked.map(({ item, words, onward, answer, result }) => {
    const end = Boolean(item.flags.end);
    if (!end && !answer) {
      page.fail(`${page.id}: a question needs an answer that leads away, such as "| No > Disclose it": ${item.rest}`);
    }
    const at = y;
    const no = at + Math.max(86, (linesIn(words, width - 100) - 1) * LINE + UNDER) + more;
    y = no + AFTER + (longest - 1) * LINE + more;
    return {
      words,
      end,
      at,
      no: answer ? no : 0,
      answer,
      result,
      goesOn: onward ?? (/^yes/i.test(answer ?? "") ? "No" : "Yes"),
    };
  });
  const last = rows[rows.length - 1];
  if (!last?.end || rows.filter((row) => row.end).length !== 1) {
    page.fail(`${page.id}: the last line says where every yes leads: - (end) Accrue it`);
    return "";
  }
  const reached = Math.min(left, rows.length - 1);
  const thread = (name: string, from: number, to: number) =>
    `<div class="thread${name}" style="top:${px(from)};height:${px(to - from)}"></div>`;

  const drawn = rows.map((row, i) => {
    const lit = i <= left;
    const leaves = i === left; // where the story goes, when it does not reach the end
    const down = row.no - row.at;
    const out = `V${down - 50}Q0 ${down} 50 ${down}H${branch}`;
    const tip = `M${branch - 11} ${down - 11}l11 11l-11 11`;
    const size = `style="top:${px(row.at)}" width="${branch + 40}" height="${down + 20}"`;
    const goesOn = `${i < left ? " goes" : ""}${/^yes/i.test(row.goesOn) ? "" : " not"}`; // green is for "yes"
    const words = pair(page, row.words, { bold: false });
    return [
      row.no &&
        (leaves
          ? `<svg class="branch taken" ${size}><path d="M0 ${R}${out}" pathLength="1000" style="opacity:1" /><path d="${tip}" /></svg>`
          : `<svg class="branch on" ${size}><path d="M0 0${out}${tip}" /></svg>`) +
          `<div class="way${leaves ? " goes" : ""}" style="left:${branch - 70}px;top:${px(row.no - 58)}">${row.answer}</div>` +
          `<div class="out${leaves ? " goes" : ""}" style="left:${branch + 66}px;top:${px(row.no - LINE / 2)};width:${px(room)}">${pair(page, row.result, { bold: false })}</div>` +
          `<div class="way on-line${goesOn}" style="top:${px((row.no + (rows[i + 1] ?? row).at - R) / 2 - 22)}"><svg width="62" height="45"><text x="31" y="33">${row.goesOn}</text></svg></div>`,
      `<div class="stop-at" style="top:${px(row.at - R)}">${row.end ? `<em${lit ? ' class="on end"' : ""}>${icon(page, "check")}</em>` : numbered(page, i, lit && 0)}</div>`,
      `<div class="ask" style="top:${px(row.at - LINE / 2)};width:${px(width - 100)}">${row.end ? `<div class="turn"${lit ? ' style="color:var(--green-text)"' : ""}>${words}</div>` : `<div class="q-is">${words}</div>`}</div>`,
    ]
      .filter(Boolean)
      .join("");
  });
  return (
    `<div class="fork" style="width:${px(width)};height:${px(last.at + R + 4)}">${thread("", R, last.at)}` +
    rows.slice(0, reached).map((row, i) => thread(" lit-on", row.at, rows[i + 1].at)).join("") +
    `${drawn.join("")}</div>`
  );
};
