/** The text on a drawing: what may stand in any line of it, such as **bold**, a mark of the pen, an icon, or a logo. */
import { takeCue } from "./cues.ts";
import { icon } from "./icons.ts";
import { type Page, timesOf } from "./page.ts";
import { logoOf, logoTall, pic } from "./pictures.ts";
import { PENS, stroke } from "./strokes.ts";
import { escape } from "./text.ts";

/** Bold, highlights, strikes, colors, icons, pictures, and line breaks. */
export const inline = (page: Page, text: string, time: number | null = null): string => {
  const { start, fx } = timesOf(page);
  const mark = (tag: "mark" | "strike") => (_: string, body: string) => {
    const [t, rest] = takeCue(page, body);
    const when = t ?? (time ?? start + 0.35) + 0.5;
    return tag === "mark" ? `<mark><i${fx(when, "grow", 0.45)}></i><span>${rest}</span></mark>` : `<span class="struck">${rest}<i${fx(when, "grow", 0.4)}></i></span>`;
  };
  const drawn = (shape: string) => (_: string, body: string, after = "") => { // a highlighter runs a little past its words, so it takes in a comma or a question mark that follows them rather than cut into it
    const bare = /^=([a-z]+)\s+/.exec(body); // a style with no cue, as a page with no voice writes it: __=yellow words__
    const [t, rest, style = bare?.[1], stay] = takeCue(page, bare ? body.slice(bare[0].length) : body), whole = PENS[style ?? shape] === "highlight";
    const lines = rest.split(" // "), when = t ?? (time ?? start + 0.35) + 0.5; // words on two lines: a stroke for each, one after the other
    if (lines.length > 1 && !whole) page.fail(`${page.id}: only a highlight can go over two lines: ${rest}`);
    return `${lines.map((line, i) => `<span class="penned">${stroke(page, style ?? shape, when + i * 0.35, { goesOn: i > 0, stay: stay || style === "line" })}${line}${whole && i === lines.length - 1 ? after : ""}</span>`).join("<br />")}${whole ? "" : after}`;
  };
  const tag = /<\/?(?:b|i|u|em|strong|small|sub|sup|span|mark|br)\b[^>]*>/.exec(text); // it would show as it is written
  if (tag) page.fail(`${page.id}: ${tag[0]} is not for a drawing's words, and would show: ${text}`);
  return escape(text)
    .replace(/==(.+?)==/g, mark("mark"))
    .replace(/~~(.+?)~~/g, mark("strike"))
    .replace(/\(\((.+?)\)\)(?!\))()/g, drawn("circle"))
    .replace(/__(?=[^_])(.+?)__([,.;:?!]*)/g, drawn("highlight"))
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/(?<![a-z]):([a-z][a-z0-9-]+):(?!\w)/g, (_, id: string) => icon(page, id))
    .replace(/!\[([\w-]+)\]/g, (_, id: string) => pic(page, id))
    .replace(/\{([a-z][\w-]*)\}/g, (_, name: string) => { const logo = logoOf(page, name); return `<img class="company" src="${logo.src}" alt="" style="--h:${logoTall(logo, 4.6, 0.7, 1.35).toFixed(3)}em" />`; })
    .replace(/\[(g|q|unit):(.+?)\]/g, '<span class="$1">$2</span>')
    .replace(/ \/\/ /g, "<br />")
    .replace(/ (?=(?:Inc|Co|Corp)\.|LLP\b|LLC\b|LP\b)/g, "&nbsp;"); // a company's name stays on one line
};
/** The marker under the words of a row that lights up, one cell after another from the left. */
export const under = (page: Page, html: string, when: number | undefined, place = 0): string => (when === undefined || !html ? html : `<span class="lit"${timesOf(page).fx(when + place * 0.12, "under", 0.4)}>${html}</span>`);
/** "Text ;; smaller text", the first part bold unless it is told not to be. */
export const pair = (page: Page, text: string, { bold = true, time = null, lit, place }: { bold?: boolean; time?: number | null; lit?: number; place?: number } = {}): string => {
  const [main, ...subs] = text.split(/\s*;;\s*/), { fx } = timesOf(page);
  const first = under(page, main ? (bold ? `<b>${inline(page, main, time)}</b>` : inline(page, main, time)) : "", lit, place);
  return first + subs.map((sub) => {
    const [t, rest] = takeCue(page, sub);
    return `<span class="sub"${t === null ? "" : fx(t)}>${inline(page, rest, t ?? time)}</span>`;
  }).join("");
};
