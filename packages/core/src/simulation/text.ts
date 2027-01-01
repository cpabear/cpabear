/**
 * A simulation written out as text, and a reader's work on it, for Ask AI
 * (apps/web/worker/turn.ts). The model reads the exhibits, the task with its cells named
 * as the screen names them, and the answers with their reasons. Free of React
 * and browser APIs, since the Worker runs it.
 */
import { formatNumber } from "./format";
import {
  type AnswerSection,
  answerKey,
  cellAddress,
  columnLetter,
  gridResponseId,
  journalLineIds,
  journalNoneId,
  markResponses,
  reviewResponseId,
  reviewSegments,
} from "./responses";
import { plainText } from "./markup";
import { whyText } from "./why";
import type {
  DocBlock,
  GridBlock,
  JournalBlock,
  Responses,
  ReviewDocument,
  ReviewInline,
  TbsQuestion,
} from "./types";

/* ---- The simulation -------------------------------------------------------- */

const row = (cells: string[]) =>
  `| ${cells.map((cell) => cell.replace(/\|/g, "/").replace(/\s*\n\s*/g, " ")).join(" | ")} |`;

function table(rows: string[][]): string {
  const [head, ...rest] = rows.map(row);
  return [head, row(rows[0].map(() => "---")), ...rest].join("\n");
}

const list = (items: string[], ordered = false) =>
  items.map((item, i) => `${ordered ? `${i + 1}.` : "-"} ${item}`).join("\n");

const fields = (rows: [string, string][]) =>
  rows.map(([label, value]) => `${label} ${plainText(value)}`).join("\n");

function docText(block: DocBlock): string {
  switch (block.kind) {
    case "p":
      return plainText(block.text);
    case "ul":
    case "ol":
      return list(block.items.map(plainText), block.kind === "ol");
    case "fields":
      return fields(block.rows);
    case "table": {
      const width = Math.max(...[...(block.head ?? []), ...block.rows].map((cells) => cells.length));
      const wide = (cells: string[]) =>
        Array.from({ length: width }, (_, i) => plainText(cells[i] ?? ""));
      return table([...(block.head?.length ? block.head : [[]]), ...block.rows].map(wide));
    }
  }
}

/** Cells are named within their table, so a task with more than one numbers
 *  its tables, from the top. */
const tablesIn = (question: TbsQuestion) =>
  question.body.filter((block) => block.kind === "grid").length;

/** A response table, with its option lists under it, each written once. */
function gridText(grid: GridBlock, name: string): string {
  const lists: { options: string[]; cells: string[] }[] = [];
  const rows = grid.rows.map((cells, r) => [
    String(r + 1),
    ...cells.map((cell, c) => {
      if (cell.kind === "text" || cell.kind === "head") return plainText(cell.text);
      if (cell.kind === "number") return "[number to enter]";
      const same = (options: string[]) =>
        options.length === cell.options.length && options.every((each, i) => each === cell.options[i]);
      let found = lists.find((each) => same(each.options));
      if (!found) lists.push((found = { options: cell.options, cells: [] }));
      found.cells.push(cellAddress(r, c));
      return `[choice from list ${lists.indexOf(found) + 1}]`;
    }),
  ]);
  return [
    `${name}, its cells named by column and row:`,
    table([["", ...grid.widths.map((_, column) => columnLetter(column))], ...rows]),
    ...lists.map(
      ({ options, cells }, i) => `List ${i + 1}, for ${cells.join(", ")}:\n${list(options)}`,
    ),
  ].join("\n\n");
}

function reviewDocumentText(review: ReviewDocument): string {
  let passage = 0;
  const inline = (parts: ReviewInline[]) =>
    parts
      .map((part) =>
        typeof part === "string"
          ? plainText(part)
          : `[passage ${(passage += 1)}: "${part.original}"]`,
      )
      .join("");
  const blocks = review.blocks.map((block) =>
    block.kind === "fields"
      ? fields(block.rows)
      : block.kind === "p"
        ? inline(block.parts)
        : list(block.items.map(inline)),
  );
  const choices = reviewSegments(review).map(
    (segment, i) =>
      `Passage ${i + 1}:\n${list(["Keep the original text", "Delete the text", ...segment.alternatives])}`,
  );
  return [
    "Document to review, each marked passage to keep, delete, or replace:",
    ...blocks,
    "Choices for each passage:",
    ...choices,
  ].join("\n\n");
}

function journalText(journal: JournalBlock, number: number): string {
  return `Journal entry ${number}, ${journal.lines} blank lines for an account, a debit, and a credit, or a box for "No entry required". Accounts to choose from:\n${list(journal.accounts)}`;
}

function answersText(section: AnswerSection, prefix: string): string {
  if (section.kind === "cells") {
    return section.rows
      .map(({ label, answer, why }, i) => {
        const name = section.heading === "Cell" ? `${prefix}${label}` : `Passage ${i + 1}`;
        return `- ${name}: ${plainText(answer)}. Why: ${whyText(why)}`;
      })
      .join("\n");
  }
  const entry =
    section.lines === "none"
      ? "No entry required."
      : table([
          ["Account", "Debit", "Credit"],
          ...section.lines.map(({ account, debit, credit }) => [account, debit, credit]),
        ]);
  return [`Journal entry ${section.number}:`, entry, ...section.why.map((block) => whyText([block]))].join("\n\n");
}

/** The whole simulation: exhibits, task, and answers. */
export function simulationText(question: TbsQuestion): string {
  const several = tablesIn(question) > 1;
  let journals = 0;
  let tables = 0;
  const task = question.body.map((block) => {
    switch (block.kind) {
      case "grid":
        tables += 1;
        return gridText(block, several ? `Table ${tables}` : "Response table");
      case "review":
        return reviewDocumentText(block);
      case "journal":
        return journalText(block, (journals += 1));
      default:
        return docText(block);
    }
  });
  tables = 0;
  const answers = answerKey(question).map((section) => {
    if (section.kind !== "cells" || section.heading !== "Cell") return answersText(section, "");
    tables += 1;
    return answersText(section, several ? `Table ${tables}, ` : "");
  });
  return [
    ...question.exhibits.map(
      (exhibit) =>
        `Exhibit "${exhibit.title}":\n\n${exhibit.blocks.map(docText).join("\n\n")}`,
    ),
    ["Task:", ...(question.directions ? [plainText(question.directions)] : []), ...task].join("\n\n"),
    `Answers:\n\n${answers.join("\n\n")}`,
  ].join("\n\n");
}

/* ---- The reader's work ------------------------------------------------------ */

/** One response of a simulation as the screen shows it. */
interface ResponseLine {
  label: string;
  /** Null while it is blank. */
  value: string | null;
}

/** The number a stored response stands for, or null for anything else. */
const numberOf = (response: string | undefined) =>
  response !== undefined && /^-?\d+(\.\d+)?$/.test(response) ? Number(response) : null;

const quoted = (text: string) => `"${text}"`;

/**
 * Every response, area by area, in the order of `markResponses`. What is
 * written out comes from the simulation itself and from numbers, so a request
 * cannot put words of its own among the reader's responses.
 */
function responseLines(question: TbsQuestion, responses: Responses): ResponseLine[][] {
  const areas: ResponseLine[][] = [];
  const several = tablesIn(question) > 1;
  let journals = 0;
  let tables = 0;
  for (const block of question.body) {
    if (block.kind === "grid") {
      tables += 1;
      const prefix = several ? `Table ${tables}, ` : "";
      areas.push(
        block.rows.flatMap((cells, r) =>
          cells.flatMap((cell, c) => {
            const response = responses[gridResponseId(block, r, c)];
            const label = prefix + cellAddress(r, c);
            if (cell.kind === "options") {
              const chosen = numberOf(response);
              const option = chosen === null ? undefined : cell.options[chosen];
              return [{ label, value: option === undefined ? null : quoted(option) }];
            }
            if (cell.kind === "number") {
              const value = numberOf(response);
              return [{ label, value: value === null ? null : formatNumber(value, cell.format) }];
            }
            return [];
          }),
        ),
      );
    } else if (block.kind === "review") {
      areas.push(
        reviewSegments(block).map((segment, i) => {
          const response = responses[reviewResponseId(block, segment)];
          const chosen = numberOf(response);
          const text = chosen === null ? undefined : segment.alternatives[chosen];
          const value =
            response === "original"
              ? "kept the original text"
              : response === "delete"
                ? "deleted the text"
                : text === undefined
                  ? null
                  : `changed it to ${quoted(text)}`;
          return { label: `Passage ${i + 1}`, value };
        }),
      );
    } else if (block.kind === "journal") {
      journals += 1;
      areas.push([{ label: `Journal entry ${journals}`, value: entryText(block, responses) }]);
    }
  }
  return areas;
}

function entryText(journal: JournalBlock, responses: Responses): string | null {
  if (responses[journalNoneId(journal)] === "1") return "no entry required";
  const lines: string[] = [];
  for (let line = 0; line < journal.lines; line++) {
    const ids = journalLineIds(journal, line);
    const chosen = numberOf(responses[ids.account]);
    const account = chosen === null ? undefined : journal.accounts[chosen];
    const amounts = (["debit", "credit"] as const).flatMap((side) => {
      const amount = numberOf(responses[ids[side]]);
      return amount === null ? [] : [`${side} ${formatNumber(amount, { style: "number" })}`];
    });
    if (account === undefined && amounts.length === 0) continue;
    lines.push([account ?? "no account chosen", ...amounts].join(", "));
  }
  return lines.length > 0 ? lines.join("; ") : null;
}

/** The reader's responses, each right, wrong, or blank, for the model. */
export function responsesText(question: TbsQuestion, responses: Responses, checked: boolean): string {
  const marks = markResponses(question, responses).flat();
  const all = responseLines(question, responses).flat();
  const given = all.filter((response) => response.value !== null).length;
  const right = all.filter((response, i) => response.value !== null && marks[i]).length;
  return [
    given === 0
      ? `The reader has given none of the ${all.length} responses yet.`
      : `The reader has given ${given} of ${all.length} responses: ${right} right and ${given - right} wrong.`,
    checked
      ? "The simulation is showing them its answers."
      : "The simulation has not shown them which are right, or its answers.",
    ...(given === 0
      ? []
      : all.map(({ label, value }, i) =>
          value === null
            ? `- ${label}: blank`
            : `- ${label}: ${value} (${marks[i] ? "right" : "wrong"})`,
        )),
  ].join("\n");
}
