import type { ChapterCards, SectionOutline } from "@site/plugins/flashcards";

// The cards, read as they are needed from the data plugins/flashcards.ts
// writes: an outline for each exam section, and a file of cards for each
// chapter. Each file is a small script of its own, so a whole section opens
// on its outline alone and its chapters follow as the reader gets to them.

type Loader<T> = {
  /** What has loaded already. */
  peek: (name: string) => T | undefined;
  load: (name: string) => Promise<T>;
};

function loader<T>(read: (name: string) => Promise<{ default: T }>): Loader<T> {
  const done = new Map<string, T>();
  const pending = new Map<string, Promise<T>>();
  return {
    peek: (name) => done.get(name),
    load(name) {
      const known = pending.get(name);
      if (known) return known;
      const reading = read(name).then(
        (module) => {
          done.set(name, module.default);
          return module.default;
        },
        (error: unknown) => {
          // A failed read is not kept, so asking again tries again.
          pending.delete(name);
          throw error;
        },
      );
      pending.set(name, reading);
      return reading;
    },
  };
}

/** An exam section's outline, by its ID ("far"). */
export const outlines = loader<SectionOutline>(
  (exam) => import(`@generated/flashcards/default/outlines/${exam}.json`),
);

/** A chapter's cards, by its uid. */
export const chapters = loader<ChapterCards>(
  (uid) => import(`@generated/flashcards/default/chapters/${uid}.json`),
);
