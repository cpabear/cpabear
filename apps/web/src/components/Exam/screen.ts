import { useSyncExternalStore } from "react";

import { PREVIEW_WIDTH } from "./simulation/layout";

/**
 * The room the exam has. It fills the window, except beside the Ask AI panel,
 * which takes a strip at its right or its left. Everything in the exam goes by
 * this room rather than by the window: the stylesheets with container queries
 * and cqw and cqh units (`.exam-frame` in exam.css), and the code with what is
 * here. The frame is the containing block of the exam's floating windows too,
 * so a window's `left` counts from the frame's left edge.
 */

/** The frame's place in the browser window. */
export interface Area {
  left: number;
  top: number;
  width: number;
  height: number;
}

let frame: HTMLElement | null = null;
/** The frame's last size, for while it is hidden. */
let lastArea: Area | null = null;
const listeners = new Set<() => void>();

/** The exam's room. The exam loads only in a browser. */
export function examArea(): Area {
  if (frame) {
    const { left, top, width, height } = frame.getBoundingClientRect();
    if (width > 0) lastArea = { left, top, width, height };
  }
  return lastArea ?? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
}

/** Calls back whenever the exam's room changes: the browser window's size, or the panel beside it. */
export function onExamArea(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

/** The frame, as a ref: ExamShell's root. */
export function examFrame(element: HTMLElement | null): (() => void) | undefined {
  if (!element) return undefined;
  frame = element;
  lastArea = null;
  const notify = () => {
    for (const listener of [...listeners]) listener();
  };
  const observer = new ResizeObserver(notify);
  observer.observe(element);
  notify();
  return () => {
    observer.disconnect();
    if (frame === element) {
      frame = null;
      lastArea = null;
    }
  };
}

/** An element's box, counted from the frame's top left corner as the floating windows are placed. */
export function boxInExam(element: Element): Area {
  const area = examArea();
  const { left, top, width, height } = element.getBoundingClientRect();
  return { left: left - area.left, top: top - area.top, width, height };
}

/** Whether the exam's room is as small as this either way, in px. */
function createScreen(width: number, height: number) {
  const matches = () => {
    const area = examArea();
    return area.width <= width || area.height <= height;
  };
  return (): boolean => useSyncExternalStore(onExamArea, matches, () => false);
}

/**
 * A phone, held upright or on its side, or a window as small. The screen the
 * exam copies is a wide desktop layout; here it is rearranged, in exam.css and
 * simulation.css, whose container queries repeat this one, and has no
 * spreadsheet.
 */
export const useSmallScreen = createScreen(700, 500);

/** The home page's preview with room for an exhibit beside its task
 *  (PREVIEW_WIDTH in simulation/layout.ts), which simulation.css repeats. */
export const useWidePreview = (): boolean =>
  useSyncExternalStore(onExamArea, () => examArea().width >= PREVIEW_WIDTH, () => false);

/** A phone, or a tablet held upright: narrower than a simulation's task column,
 *  whose tables then fit the screen. Repeated in simulation.css. */
export const useNarrowTask = createScreen(1010, 500);
