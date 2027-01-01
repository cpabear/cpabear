/// <reference lib="webworker" />
// SQLite in a worker of its own, so a slow query never stops the page.

import sqlite3InitModule from "@sqlite.org/sqlite-wasm";

import { run, type Outcome } from "./engine";

export type Job = { id: number; seed: string; code: string };
/** The first reply says that SQLite is ready, and each of the others answers a
 *  job. */
export type Reply = { id: number; ready?: true; outcome?: Outcome; failed?: string };

const ready = sqlite3InitModule();
ready.then(
  () => self.postMessage({ id: 0, ready: true } satisfies Reply),
  (error) => self.postMessage({ id: 0, failed: String(error) } satisfies Reply),
);

self.onmessage = async ({ data }: MessageEvent<Job>) => {
  let reply: Reply;
  try {
    reply = { id: data.id, outcome: run(await ready, data.seed, data.code) };
  } catch (error) {
    reply = { id: data.id, failed: String(error) };
  }
  self.postMessage(reply);
};
