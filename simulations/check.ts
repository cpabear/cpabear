import { storeNumber } from "../src/components/Exam/simulation/format";
import {
  gridResponseId,
  journalLineIds,
  journalNoneId,
  reviewResponseId,
  reviewSegments,
} from "../src/components/Exam/simulation/responses";
import type { Responses, TbsQuestion } from "../src/components/Exam/simulation/types";

/** Helpers for the checks of simulations. */

/** The responses of a candidate who gets everything right. */
export function perfectResponses(question: TbsQuestion): Responses {
  const responses: Responses = {};
  for (const block of question.body) {
    if (block.kind === "grid") {
      block.rows.forEach((cells, row) =>
        cells.forEach((cell, column) => {
          const id = gridResponseId(block, row, column);
          if (cell.kind === "options") responses[id] = String(cell.answer);
          if (cell.kind === "number") responses[id] = storeNumber(cell.answer);
        }),
      );
    } else if (block.kind === "review") {
      for (const segment of reviewSegments(block)) {
        responses[reviewResponseId(block, segment)] = String(segment.answer);
      }
    } else if (block.kind === "journal") {
      if (block.answer === "none") {
        responses[journalNoneId(block)] = "1";
        continue;
      }
      block.answer.forEach((line, i) => {
        const ids = journalLineIds(block, i);
        responses[ids.account] = String(block.accounts.indexOf(line.account));
        if (line.debit !== undefined) responses[ids.debit] = storeNumber(line.debit);
        if (line.credit !== undefined) responses[ids.credit] = storeNumber(line.credit);
      });
    }
  }
  return responses;
}

/**
 * Characters that read as machine-written, which this project's text avoids:
 * dashes, arrows, check marks, curly quotes, the ellipsis and minus signs,
 * decorative bullets, emoji and invisible spaces. Standard notation (×, ÷,
 * ≥, §, ½) is fine.
 */
export const BANNED_CHARACTERS =
  /[–—←-⇿✓✔✅✗❌…−‘’“”•●★◆▲ ​-‍ ⁠﻿]|\p{Extended_Pictographic}/u;

/** Every string in a value, for checks of its text. */
export function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}
