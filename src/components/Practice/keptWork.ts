// A reader's work on a practice page or the flashcards, kept across the trip
// to the sign-in page and back (goToSignIn in src/components/AskAI/store.ts).
// Otherwise leaving a practice page drops it. Each part of the page keeps its
// own piece and takes it back once, on the same address.

import { useEffect, useState } from "react";

const KEY = "cpabear-practice-work";

interface Kept {
  address: string;
  pieces: Record<string, unknown>;
}

/** The page's address, without the flag that reopens Ask AI after sign-in. */
function address(): string {
  const { pathname, searchParams } = new URL(window.location.href);
  searchParams.delete("ask-ai");
  return `${pathname}?${searchParams}`;
}

function read(): Kept {
  const empty = { address: address(), pieces: {} };
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Kept | null;
    return kept?.address === empty.address && kept.pieces ? kept : empty;
  } catch {
    return empty;
  }
}

function write(kept: Kept): void {
  try {
    if (Object.keys(kept.pieces).length > 0) sessionStorage.setItem(KEY, JSON.stringify(kept));
    else sessionStorage.removeItem(KEY);
  } catch {
    // Storage is full or blocked: the work does not survive the trip.
  }
}

export function keepWork(piece: string, value: unknown): void {
  const kept = read();
  write({ ...kept, pieces: { ...kept.pieces, [piece]: value } });
}

/** A piece kept on this address, or null. */
export function keptWork<T>(piece: string): T | null {
  return (read().pieces[piece] as T | undefined) ?? null;
}

export function dropWork(piece: string): void {
  const kept = read();
  if (!(piece in kept.pieces)) return;
  const { [piece]: _, ...pieces } = kept.pieces;
  write({ ...kept, pieces });
}

/**
 * A piece kept on this address, which it gives back once. It is dropped only
 * when the component is on the page: React may throw a first render away and
 * start again, and a piece dropped while rendering would be gone by then.
 */
export function useKeptWork<T>(piece: string): T | null {
  const [kept] = useState(() => keptWork<T>(piece));
  useEffect(() => dropWork(piece), [piece]);
  return kept;
}
