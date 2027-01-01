// The page's one SQLite worker, which every block shares. It starts with the
// first run, and holds nothing between runs (see engine.ts).

import type { Outcome } from "./engine";
import type { Job, Reply } from "./engine.worker";

/** A query may run for this long, in milliseconds, once SQLite has started. */
const TIME_LIMIT = 10_000;

type Waiting = {
  done(outcome: Outcome): void;
  failed(error: Error): void;
  /** Starts the clock on a query, which waits for SQLite to be here. */
  begin(): void;
};

let worker: Worker | undefined;
let started = false;
let last = 0;
const waiting = new Map<number, Waiting>();

/** Whether SQLite is here, so that the next run comes back at once. */
export const isStarted = (): boolean => started;

function stop(reason: string): void {
  worker?.terminate();
  worker = undefined;
  started = false;
  for (const { failed } of waiting.values()) failed(new Error(reason));
  waiting.clear();
}

const NOT_LOADED = "SQLite did not load. Check your connection, then run it again.";

function start(): Worker {
  const made = new Worker(new URL("./engine.worker.ts", import.meta.url), { name: "sqlite" });
  made.onmessage = ({ data }: MessageEvent<Reply>) => {
    if (data.ready) {
      started = true;
      for (const { begin } of waiting.values()) begin();
    } else if (data.outcome) {
      waiting.get(data.id)?.done(data.outcome);
      waiting.delete(data.id);
    } else stop(NOT_LOADED);
  };
  made.onerror = (event) => {
    event.preventDefault();
    stop(NOT_LOADED);
  };
  return made;
}

/** Runs the code on a new database made by `seed`. */
export function runSql(seed: string, code: string): Promise<Outcome> {
  return new Promise<Outcome>((resolve, reject) => {
    const id = ++last;
    let limit: number | undefined;
    const entry: Waiting = {
      begin: () => {
        limit = window.setTimeout(() => stop("Stopped: it ran for 10 seconds, and may never have ended."), TIME_LIMIT);
      },
      done: (outcome) => {
        window.clearTimeout(limit);
        resolve(outcome);
      },
      failed: (error) => {
        window.clearTimeout(limit);
        reject(error);
      },
    };
    waiting.set(id, entry);
    if (started) entry.begin();
    worker ??= start();
    worker.postMessage({ id, seed, code } satisfies Job);
  });
}
