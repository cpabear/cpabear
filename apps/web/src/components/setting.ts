import { useSyncExternalStore } from "react";

// What a reader chooses on a page and the browser remembers, such as how to
// practice (Practice/settings.ts) and whether to shuffle the flashcards
// (Flashcards/settings.ts).

/** A choice kept in localStorage: one of `values`, whose first is the
 *  default. */
export const createChoice = <T extends string>(key: string, values: readonly T[]) =>
  createSetting<T>(key, values[0], (saved) => values.find((value) => value === saved) ?? null);

/** Something kept in localStorage. `parse` gives null for a saved value that
 *  is not one. */
export function createSetting<T extends string>(
  key: string,
  byDefault: T,
  parse: (saved: string) => T | null,
) {
  const listeners = new Set<() => void>();
  /** The choice for this visit: another tab's change does not reach a test in
   *  progress here. */
  let current: T | null = null;

  const read = (): T => {
    if (current === null) {
      try {
        current = parse(localStorage.getItem(key) ?? "") ?? byDefault;
      } catch {
        current = byDefault;
      }
    }
    return current;
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  /** For this visit alone: what the browser remembers stays as it is. */
  const setForNow = (value: T): void => {
    current = value;
    listeners.forEach((listener) => listener());
  };

  return {
    setForNow,
    set(value: T): void {
      try {
        localStorage.setItem(key, value);
      } catch {
        // Storage is blocked: the choice lasts until the page is reloaded.
      }
      setForNow(value);
    },
    get: read,
    /** The choice. The static page shows the default. */
    use: (): T => useSyncExternalStore(subscribe, read, () => byDefault),
  };
}
