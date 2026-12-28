/** The blocks that draw amounts as bars: a bar in parts, a column chart, a running total, and equal blocks that fill. */
import type { Block } from "./blocks.ts";
import { block, BODY, type Color, column, EDGE } from "./colors.ts";
import { step, takeCue } from "./cues.ts";
import { inline, pair } from "./inline.ts";
import { timesOf } from "./page.ts";
import { APART, GAP, LINE, linesIn, TALL, THIN, wideOf } from "./sizes.ts";
import { amountOf, cells, money, options, px } from "./text.ts";

export const stack: Block = (page, args, items, t, width) => {
  // stack max=2000 Standalone prices: $2,000, then: - @a blue 800 $800 ;; Phone
  const { fx, after } = timesOf(page), [o, label] = options(args);
  // A dashed line at a value: - (mark) @line 90000 90% line
  const marks = items.filter((item) => item.flags.mark);
  const parts = items.filter((item) => !item.flags.mark).map((item) => ({ ...item, value: Number(/^[\d.]+/.exec(item.rest)?.[0] ?? 0), body: item.rest.replace(/^[\d.]+\s*/, "") }));
  const sum = parts.reduce((s, p) => s + p.value, 0);
  const max = Number(o.max ?? sum);
  if (sum > max * 1.001) page.fail(`${page.id}: a stack's parts add up to ${sum}, over its max of ${max}`);
  const times = step(parts, t + 0.3, 0.3);
  // A bar is a row of fine lines. Each part takes its share of them, and one line is left out between two parts.
  const all = Math.round((width - THIN) / APART) + 1;
  const x = (n: number) => Math.round((n * (width - THIN)) / (all - 1));
  let reached = 0, end = 0;
  const lines: string[] = [], labels: string[] = [];
  parts.forEach((p, n) => {
    reached += p.value;
    const from = end;
    end = Math.min(Math.max(Math.round((reached / max) * all), from + 1), all);
    const last = parts[n + 1] && end - from > 2 ? end - 1 : end;
    const path = Array.from({ length: Math.max(last - from, 1) }, (_, i) => `M${x(from + i) - x(from) + THIN / 2} 0V${TALL}`).join("");
    lines.push(`<svg class="lines ${p.flags.hatch ? "hatch" : (p.color ?? "gray")}" style="left:${px(x(from))}" width="${x(Math.max(last - 1, from)) - x(from) + THIN}" height="${TALL}"${fx(times[n], "sweep")}><path d="${path}" /></svg>`);
    const over = x(from) + Math.max(...p.body.split(/;;|\/\//).map(wideOf)) > width; // a label with no room to its right ends where the bar does
    if (p.body) labels.push(`<div class="for-${p.flags.hatch ? "hatch" : (p.color ?? "gray")}${over ? " at-end" : ""}" style="margin-left:${px(over ? 0 : x(from))}"${fx(after(times[n], 0.35), "fade")}>${pair(page, p.body)}</div>`);
  });
  for (const mark of marks) {
    const [, value, words] = /^([\d.]+)\s*(.*)$/.exec(mark.rest)!;
    lines.push(`<div class="at" style="left:${px((Number(value) / max) * width)}"${fx(mark.time ?? t + 0.5, "fade")}><b>${inline(page, words)}</b></div>`);
  }
  return `<div class="stk">${label ? `<div class="cap"${fx(t)}>${pair(page, label, { bold: false })}</div>` : ""}<div class="bar" style="width:${px(width)}">${lines.join("")}</div>${labels.length ? `<div class="under">${labels.join("")}</div>` : ""}</div>`;
};

export const columns: Block = (page, args, items, t, width) => {
  // columns h=460 $ stacked, then a legend line and: - @a Year 1 | 400 | 200
  const { fx, after } = timesOf(page), [o, words] = options(args);
  const sign = words.includes("$") ? "$" : "";
  const stacked = words.includes("stacked");
  const quiet = words.includes("bare"); // no amounts over the columns
  const legend = items.filter((i) => i.flags.legend);
  const data = items.filter((i) => !i.flags.legend).map((i) => ({ ...i, own: cells(i.rest) }));
  const series = legend.map((l, n) => ({ color: l.color ?? (["green", "gray", "dark"] as Color[])[n], label: l.rest }));
  const height = Number(o.h ?? 480);
  const values = data.map((d) => d.own.slice(1).map((v) => { const [tv, r] = takeCue(page, v); const { bare, write } = amountOf(r), value = Number(bare.replace(/[$,%]|\s+(million|billion|trillion)$/g, "")); return { tv, value, text: write(/[^\d.,-]/.test(bare) ? bare : money(value, sign, bare)) }; }));
  const high = Number(o.max ?? Math.max(...values.map((v) => (stacked ? v.reduce((s, x) => s + x.value, 0) : Math.max(...v.map((x) => x.value))))));
  const slot = width / data.length;
  const room = height - LINE - 8;
  const times = step(data, t + 0.35, 0.18);
  // A part too short for its amount: the amounts of that part go beside the columns, or over them if it is the top part, all of them, so they match.
  const beside = series.map((_, i) => stacked && values.some((v) => v[i]?.value && (v[i].value / high) * room < LINE + 4));
  let html = "";
  data.forEach((d, n) => {
    const list = values[n];
    const wide = Math.min(slot * 0.72, (stacked ? 1 : list.length) * 220);
    const left = n * slot + (slot - wide) / 2;
    let base = 0;
    list.forEach((v, s) => {
      const tall = v.value ? Math.max((v.value / high) * room, EDGE.size) : 0;
      const w = stacked ? wide : wide / list.length - 6;
      const x = stacked ? left : left + s * (wide / list.length) + 3;
      const when = v.tv ?? times[n] + s * 0.15;
      const past = Math.min(60, x, width - x - w); // how far a number may reach past its column, inside the chart
      const color = d.color && !series[s] ? d.color : series[s]?.color ?? "gray";
      html += `<div class="colbar" style="left:${px(x)};width:${px(w)};top:${px(LINE + 8 + room - base - tall)};height:${px(tall)};background:${column(color)}"${fx(when, "up")}></div>`;
      if (!quiet && beside[s] && s === series.length - 1) html += `<div class="val" style="left:${px(x - past)};width:${px(w + 2 * past)};top:${px(room - base - tall + 4)}"${fx(after(when, 0.35), "fade")}>${inline(page, v.text)}</div>`;
      else if (!quiet && beside[s]) html += `<div class="val" style="left:${px(x + w + 18)};width:${px((slot - wide) / 2 - 18)};text-align:left;top:${px(Math.min(LINE + 8 + room - base - tall / 2 - LINE / 2, height - LINE - 4))}"${fx(after(when, 0.35), "fade")}>${inline(page, v.text)}</div>`;
      else if (!quiet) html += `<div class="val" style="left:${px(x - past)};width:${px(w + 2 * past)};top:${px(stacked ? LINE + 8 + room - base - tall / 2 - LINE / 2 : room - tall - 2)}"${fx(after(when, 0.35), "fade")}>${inline(page, v.text)}</div>`;
      if (stacked) base += tall;
    });
    html += `<div class="lab" style="left:${px(n * slot + 20)};width:${px(slot - 40)};top:${px(height + GAP)}"${fx(times[n], "fade")}>${inline(page, d.own[0])}</div>`;
  });
  return `${series.length ? `<div class="legend"${fx(t, "fade")}>${series.map((s) => `<span><i style="background:${BODY[s.color]};border-top:${EDGE.size}px solid ${EDGE[s.color]}"></i>${inline(page, s.label)}</span>`).join("")}</div>` : ""}<div class="plot" style="height:${height + GAP + LINE * Number(o.lines ?? Math.max(...data.map((d) => linesIn(d.own[0], slot - 40))))}px;width:${px(width)}">${html}<div class="base" style="top:${height}px"${fx(t, "fade")}></div></div>`;
};

export const bridge: Block = (page, args, items, t, width) => {
  // bridge h=520 $, then: - @a (start) Net income | 500, - Depreciation | +80, - (total) Cash | 640
  const { fx, after } = timesOf(page), [o, words] = options(args);
  const sign = words.includes("$") ? "$" : "";
  const height = Number(o.h ?? 500);
  let level = 0;
  const bars = items.map((item) => {
    const [label, amount] = cells(item.rest);
    const { bare, write } = amountOf(amount), value = Number(bare.replace(/[$,+]/g, ""));
    const whole = item.flags.start || item.flags.total;
    const from = whole ? 0 : level;
    if (item.flags.total && Math.abs(level - value) > 0.51) page.fail(`${page.id}: the bridge reaches ${level}, not ${value}`);
    level = whole ? value : level + value;
    return { ...item, label, value, bare, write, from, to: level, whole };
  });
  const high = Number(o.max ?? Math.max(...bars.flatMap((b) => [b.from, b.to])));
  const low = Number(o.min ?? Math.min(0, ...bars.flatMap((b) => [b.from, b.to])));
  const top = LINE + 14;
  const y = (v: number) => top + ((high - Math.max(v, low)) / (high - low)) * (height - top);
  const slot = width / bars.length;
  const times = step(bars, t + 0.3, 0.3);
  let html = "";
  bars.forEach((b, n) => {
    const upper = y(Math.max(b.from, b.to));
    const tall = Math.max(y(Math.min(b.from, b.to)) - upper, EDGE.size);
    const color = b.color ?? (b.whole || b.value < 0 ? "gray" : "green");
    const down = b.to < b.from; // the line goes where the step ends
    html += `<div class="brbar" style="left:${px(n * slot + slot * 0.13)};width:${px(slot * 0.74)};top:${px(upper)};height:${px(tall)};background:${column(color, down)};transform-origin:center ${down ? "top" : "bottom"}"${fx(times[n], "up")}></div>`;
    html += `<div class="val" style="left:${px(n * slot)};width:${px(slot)};top:${px(upper - LINE - 8)}"${fx(after(times[n], 0.3), "fade")}>${inline(page, b.write(b.whole ? money(b.value, sign, b.bare) : `${b.value < 0 ? "-" : "+"}${money(Math.abs(b.value), sign, b.bare)}`))}</div>`;
    html += `<div class="lab" style="left:${px(n * slot + 20)};width:${px(slot - 40)};top:${px(height + GAP)}"${fx(times[n], "fade")}>${inline(page, b.label)}</div>`;
  });
  return `<div class="plot" style="height:${height + GAP + LINE * Number(o.lines ?? Math.max(...bars.map((b) => linesIn(b.label, slot - 40))))}px;width:${px(width)}">${html}<div class="base" style="top:${px(y(Math.max(low, 0)))}"${fx(t, "fade")}></div></div>`;
};

export const blocks: Block = (page, args, items, t) => {
  // blocks 24 ;; Day one | Month 12 | Month 24, then fills: - @cue lemon 3
  const { fx } = timesOf(page), [o, rest] = options(args);
  const [count, labels] = rest.split(/\s*;;\s*/);
  const fills: [Color, number][] = [];
  for (const item of items) for (let i = 0; i < Number(item.rest); i++) fills.push([item.color ?? "green", (item.time ?? t + 0.6) + i * Number(o.pace ?? 0.12)]);
  return `<div${fx(t)}><div class="blocks">${Array.from({ length: Number(count) }, (_, i) => `<div style="background:${block("track")}">${fills[i] ? `<i style="background:${block(fills[i][0])}"${fx(fills[i][1], "grow", 0.3)}></i>` : ""}</div>`).join("")}</div>${labels ? `<div class="blabels sub">${cells(labels).map((l) => `<span>${inline(page, l)}</span>`).join("")}</div>` : ""}</div>`;
};
