import { useSyncExternalStore } from "react";
import type { TOCItem } from "@docusaurus/mdx-loader";

// A practice set's table of contents once its chapter's questions are in. The
// build knows only the set's own headings, and the table is drawn outside the
// page's content, so PracticeSet leaves the full list here for
// src/theme/TOCItems.

let contents: readonly TOCItem[] | null = null;
const listeners = new Set<() => void>();

export function showContents(items: readonly TOCItem[] | null): void {
  contents = items;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useContents = (): readonly TOCItem[] | null =>
  useSyncExternalStore(subscribe, () => contents, () => null);
