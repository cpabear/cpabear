/** The blocks set in rows: tables, financial statements, journal entries, T accounts, documents, and code. */
import type { Block } from "./blocks.ts";
import { type Item, litAt, step, take, takeCue } from "./cues.ts";
import { inline, pair, under } from "./inline.ts";
import { type Page, timesOf } from "./page.ts";
import { cells, whole } from "./text.ts";

const tableOf = (page: Page, args: string, items: Item[], start: number, kind?: "st"): string => {
  const { fx } = timesOf(page), variants: string[] = [];
  for (let m: RegExpExecArray | null; (m = /^(left|fit|tight)\b\s*/.exec(args)); args = args.slice(m[0].length)) variants.push(m[1]);
  if (items.length > 8 && !variants.includes("tight")) variants.push("tight");
  // A statement's first part is its heading; a table's is the heading of its first column.
  let caption = "";
  let heads = args.trim(); // one with no | heads the first column alone
  if (kind === "st") [caption, heads] = args.includes("|") ? [args.slice(0, args.indexOf("|")).trim(), args.slice(args.indexOf("|"))] : [args, ""];
  // A column of amounts lines up on the right, and any other on the left.
  const amount = (raw: string) => /^[-+(]?\$?\(?[\d,.]+ ?(%?\)|[%x]|[FU]|(?:b|m|tr)illion\)?)?$/.test(raw.replace(/@[a-z]\w*([+-][\d.]+)?(=[a-z]+)?!?\*?|\*\*|==|~~|__|\(\(|\)\)|^\[\w+:|\]$/gi, "").split(";;")[0].trim());
  const onRight = Array.from({ length: Math.max(...items.map((i) => cells(i.rest).length)) }, (_, c) => {
    const own = items.map((i) => (cells(i.rest)[c] ?? "").trim()).filter(Boolean);
    return c > 0 && (kind === "st" || (own.length > 0 && own.filter(amount).length * 2 >= own.length));
  });
  const columns = Math.max(...items.map((i) => cells(i.rest).length), heads ? cells(heads).length : 0);
  // Bold is for the one figure to notice. Where a column has more than one bold cell, none stands out, so all of them are plain: black, against what is still faint, is enough.
  const plain = Array.from({ length: columns }, (_, c) => c > 0 && items.filter((i) => !i.flags.total && !i.flags.double && !i.flags.label && (cells(i.rest)[c] ?? "").includes("**")).length > 1);
  const head = heads && `<thead><tr${fx(start, "fade")}>${Array.from({ length: columns }, (_, c) => cells(heads)[c] ?? "").map((c, i) => `<th${c.startsWith("<") || !onRight[i] ? ' class="l"' : ""}>${inline(page, c.replace(/^</, ""))}</th>`).join("")}</tr></thead>`;
  const times = step(items, start + (heads ? 0.25 : 0));
  const rows = items.map((item, n) => {
    const own = cells(item.rest);
    const f = item.flags;
    const names = Object.keys(f).filter((k) => ["total", "double", "label", "quiet"].includes(k));
    if (n === items.length - 1) names.push("last");
    const lit = litAt(f.hl, times[n], 0.45);
    const body = Array.from({ length: columns }, (_, c) => {
      let raw = own[c] ?? "";
      const indent = c === 0 ? /^>+/.exec(raw)?.[0].length ?? 0 : 0;
      raw = raw.slice(indent).trim();
      const left = raw.startsWith("<");
      let [t, rest] = takeCue(page, left ? raw.slice(1).trim() : raw);
      if (plain[c]) rest = rest.replaceAll("**", "");
      if (c > 0 && amount(rest)) rest = rest.replace(/ ((?:b|m|tr)illion)\b/, " [unit:$1]"); // the number is what to read, so its unit is quiet
      const inner = `<span${t === null ? "" : `${fx(t)} style="display:inline-block"`}>${pair(page, rest, { bold: false, time: t ?? times[n], lit, place: c })}</span>`;
      return `<td${left || !onRight[c] ? ' class="l"' : /[a-z]-[a-z]/i.test(rest) ? ' class="w"' : ""}${indent ? ` style="padding-left:${0.2 + indent * 1.1}em"` : ""}>${rest || kind === "st" ? inner : ""}</td>`;
    }).join("");
    return `<tr class="${names.join(" ")}"${fx(times[n], kind === "st" ? "fade" : "left")}>${body}</tr>`;
  });
  const top = caption && `<div class="cap"${fx(start)}>${pair(page, caption, { bold: false })}</div>`;
  return `<div class="${kind ?? "tb0"}">${top}<table class="${variants.join(" ")}">${head}<tbody>${rows.join("")}</tbody></table></div>`;
};
export const table: Block = (page, args, items, t) => tableOf(page, args, items, t);
export const statement: Block = (page, args, items, t) => tableOf(page, args, items, t, "st");

export const journal: Block = (page, args, items, t) => {
  const { fx } = timesOf(page), times = step(items, t + 0.3, 0.25);
  return `<div class="jr"><table><thead><tr${fx(t, "fade")}><th>${inline(page, args)}</th><th>Debit</th><th>Credit</th></tr></thead><tbody>${items.map((item, n) => {
    const m = /^(Dr|Cr)\.? (.*?)\s*\|\s*(.*)$/.exec(item.rest);
    if (!m) return page.fail(`${page.id}: a journal line should read "Dr Account | amount": ${item.rest}`), "";
    const lit = litAt(item.flags.hl, times[n], 0.5);
    const amount = `<td>${under(page, inline(page, m[3], times[n]), lit, 1)}</td>`;
    return `<tr class="${m[1] === "Cr" ? "cr" : ""}${n === items.length - 1 ? " last" : ""}"${fx(times[n], "left")}><td>${under(page, inline(page, m[2]), lit)}</td>${m[1] === "Dr" ? `${amount}<td></td>` : `<td></td>${amount}`}</tr>`;
  }).join("")}</tbody></table></div>`;
};

export const tacct: Block = (page, args, items, t) => {
  // tacct Allowance, then: - left Write-offs | 300 and - right (total) Ending balance | 900
  const { fx } = timesOf(page), times = step(items, t + 0.3, 0.25);
  const side = (which: "left" | "right") => items.map((item, n) => {
    const m = /^(left|right)\s+(.*)$/.exec(item.rest);
    if (!m) return page.fail(`${page.id}: a T-account line should start with left or right: ${item.rest}`), "";
    if (m[1] !== which) return "";
    const { flags, rest } = take(page, m[2]);
    const f = { ...item.flags, ...flags };
    const [label, amount] = cells(rest);
    const [ta, value] = takeCue(page, amount ?? "");
    const lit = litAt(f.hl, times[n], 0.4);
    return `<div class="te${f.total ? " total" : ""}"${fx(times[n])}><span>${under(page, whole(inline(page, label)), lit)}</span><span${ta === null ? "" : fx(ta)}>${under(page, inline(page, value, times[n]), lit, 1)}</span></div>`;
  }).join("");
  return `<div class="ta"><div class="cap"${fx(t)}>${pair(page, args, { bold: false })}</div><div class="side">${side("left")}</div><div class="side">${side("right")}</div></div>`;
};

export const doc: Block = (page, args, items, t) => {
  const { fx } = timesOf(page), times = step(items, t + 0.3, 0.08);
  const [title, sub] = args.split(/\s*;;\s*/);
  return `<div class="doc"${fx(t)}>${title ? `<h3>${inline(page, title)}</h3>` : ""}${sub ? `<div class="sub">${inline(page, sub)}</div>` : ""}${items.map((item, n) => {
    const f = item.flags;
    const lit = litAt(f.hl, times[n], 0.4);
    const own = cells(item.rest);
    return `<div class="dl${f.total ? " total" : ""}${f.label ? " label" : ""}"${fx(times[n], "fade")}>${own.map((c, place) => { const [tc, r] = takeCue(page, c); return `<span${tc === null ? "" : fx(tc)}>${under(page, whole(inline(page, r, times[n])), lit, place)}</span>`; }).join("")}</div>`;
  }).join("")}</div>`;
};

export const code: Block = (page, args, items, t) => {
  // code The query, then: - @a SELECT customer_id and - @b (hl@c) > , SUM(total), where each > is an indent of two spaces
  const { fx } = timesOf(page), times = step(items, t + 0.2, 0.08);
  return `<div class="query">${args ? `<div class="cap"${fx(t)}>${inline(page, args)}</div>` : ""}${items.map((item, n) => {
    const [, indent, line] = /^((?:> )*)(.*)$/.exec(item.rest)!;
    if (indent.length + line.replace(/==(?:@\w+(?:[+-][\d.]+)?!? )?/g, "").length > 56) page.fail(`${page.id}: a line of code this long is hard to read (56 characters at most): ${line}`);
    const lit = litAt(item.flags.hl, times[n], 0.4);
    return `<div${fx(times[n], "fade")}>${"  ".repeat(indent.length / 2)}${under(page, inline(page, line, times[n]), lit)}</div>`;
  }).join("")}</div>`;
};
