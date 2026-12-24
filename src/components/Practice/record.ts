import { useCallback, useEffect, useRef } from "react";
import { currentStatus } from "@site/src/components/AskAI/store";
import {
  DASHBOARD_API,
  type HistoryRecordRequest,
  type PracticeResults,
} from "@site/src/components/Dashboard/protocol";
import type { QuestionResult } from "@site/src/components/Exam/ExamShell";

// A signed-in reader's practice goes into their history (/account/history):
// each practice set or session they open, with how many questions they
// answered and how many they got right. One visit to a page is one run, which
// the Worker (worker/history.ts) keeps as one entry and updates as the reader
// goes on. The first answer to each question counts, so trying again does not
// change the result. As with chapters (src/clientModules/history.ts), nothing
// is sent for a reader who is not signed in or while an admin browses as one,
// and the Worker skips a reader who has paused their history.

/** How long the reader stays before the page counts, unless they answer. */
const DWELL_MS = 4000;
/** Answers within this long of each other go together. */
const SETTLE_MS = 1500;

async function send(body: HistoryRecordRequest): Promise<void> {
  const status = await currentStatus();
  if (!status?.user || status.user.impersonating) return;
  await fetch(DASHBOARD_API.history, {
    method: "POST",
    credentials: "same-origin",
    keepalive: true,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null);
}

function tally(
  results: Iterable<QuestionResult>,
  total: { mcq: number; tbs: number },
): PracticeResults {
  const mcq = { total: total.mcq, answered: 0, correct: 0 };
  const tbs = { total: total.tbs, answered: 0, responses: 0, correct: 0 };
  for (const result of results) {
    if (result.kind === "mcq") {
      mcq.answered += 1;
      mcq.correct += result.correct;
    } else {
      tbs.answered += 1;
      tbs.responses += result.total;
      tbs.correct += result.correct;
    }
  }
  return { mcq, tbs };
}

/**
 * Records practice on one page. `path` is the page's address, and `total` how
 * many questions it has, or null while they load. Returns the function to call
 * with each question's result.
 */
export function usePracticeRecord(
  path: string,
  total: { mcq: number; tbs: number } | null,
): (result: QuestionResult) => void {
  const run = useRef<{ id: string; results: Map<string, QuestionResult> } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const flush = useRef<() => void>(() => {});
  const mcq = total?.mcq ?? 0;
  const tbs = total?.tbs ?? 0;

  useEffect(() => {
    if (mcq + tbs === 0) return undefined;
    run.current = { id: crypto.randomUUID(), results: run.current?.results ?? new Map() };
    flush.current = () => {
      window.clearTimeout(timer.current);
      timer.current = undefined;
      const { id, results } = run.current!;
      void send({ path, run: id, results: tally(results.values(), { mcq, tbs }) });
    };
    timer.current = window.setTimeout(() => flush.current(), DWELL_MS);
    // Answers still waiting go out as the reader leaves.
    const leave = () => {
      if (timer.current !== undefined && run.current!.results.size > 0) flush.current();
      window.clearTimeout(timer.current);
      timer.current = undefined;
    };
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [path, mcq, tbs]);

  return useCallback((result: QuestionResult) => {
    if (!run.current || run.current.results.has(result.questionId)) return;
    run.current.results.set(result.questionId, result);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => flush.current(), SETTLE_MS);
  }, []);
}
