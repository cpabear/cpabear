import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { SESSION_PATH } from "@cpabear/core/practice/session";
import type { TbsQuestion, WhyBlock } from "@cpabear/core/simulation/types";

import { findFigures, type FoundFigure } from "./figure-ids";
import { drawingOf } from "./remark-drawings";

// The drawings in the explanations of the task-based simulations (simulations/):
//
//   drawing(`
//   id: FIG-BAR-01400
//   # A fixed part, and $1 a stove on top
//   text: ...
//   chart ...
//   `)
//
// They are the same lines as in a `drawing` fence of a chapter
// (remark-drawings.ts), which the simulation keeps as text. What a page gets
// has them drawn too (drawTask), so a browser never draws one.

const SIMULATIONS_DIR = "simulations";

/** Every drawing in a simulation's source, with what is inside it. */
export const SIMULATION_DRAWINGS = /\bdrawing\(`\n([\s\S]*?)^\s*`\)/gm;

/** A simulation, with the drawings in its explanations drawn. */
export function drawTask(task: TbsQuestion): TbsQuestion {
  let count = 0;
  return JSON.parse(JSON.stringify(task), (_key, value: unknown) => {
    const block = value as Extract<WhyBlock, { kind: string }> | null;
    if (typeof block !== "object" || block?.kind !== "drawing") return value;
    try {
      return { ...block, drawn: drawingOf(block.source, `${task.id.toLowerCase()}-${++count}`) };
    } catch (error) {
      throw new Error(`${task.id}: the drawing cannot be drawn: ${(error as Error).message}`);
    }
  }) as TbsQuestion;
}

/** The files with simulations, in order. */
export const simulationFiles = (siteDir: string): string[] =>
  readdirSync(path.join(siteDir, SIMULATIONS_DIR), { recursive: true })
    .map(String)
    .filter((file) => /^\w+[\\/][\w-]+\.ts$/.test(file))
    .sort()
    .map((file) => path.join(siteDir, SIMULATIONS_DIR, file));

export type SimulationFigure = FoundFigure & {
  /** The simulation that it is in, and the chapter that teaches it. */
  task: string;
  reference: string;
  /** What is inside the drawing. */
  source: string;
};

const TASK = /^\s*id: "(TBS-[A-Z]+-\d+)",$/;
const REFERENCE = /^\s*reference: "([^"]+)",$/;

/** Every drawing in a file of simulations, in order. */
export function simulationFigures(file: string): SimulationFigure[] {
  const text = readFileSync(file, "utf8");
  const sources = [...text.matchAll(SIMULATION_DRAWINGS)].map(([, source]) => source);
  if (sources.length === 0) return [];
  const lines = text.split("\n");
  const last = (pattern: RegExp, before: number): string =>
    lines.slice(0, before).reduce((found, line) => pattern.exec(line)?.[1] ?? found, "");
  return findFigures(lines).map((figure, i) => ({
    ...figure,
    task: last(TASK, figure.line),
    reference: last(REFERENCE, figure.line),
    source: sources[i],
  }));
}

/** Every drawing in the simulations, by the address of the chapter that teaches
 *  them. */
export function figuresByChapter(siteDir: string): Map<string, SimulationFigure[]> {
  const byChapter = new Map<string, SimulationFigure[]>();
  for (const figure of simulationFiles(siteDir).flatMap(simulationFigures)) {
    byChapter.set(figure.reference, [...(byChapter.get(figure.reference) ?? []), figure]);
  }
  return byChapter;
}

/** The address of a practice session with a chapter's simulations. */
export const simulationsUrl = (uid: string): string => `${SESSION_PATH}?from=${uid}&type=tbs`;
