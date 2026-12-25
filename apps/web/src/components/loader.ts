/** Reads named files of generated data, each once. */
export type Loader<T> = {
  /** What has loaded already. */
  peek: (name: string) => T | undefined;
  load: (name: string) => Promise<T>;
};

export function loader<T>(read: (name: string) => Promise<{ default: T }>): Loader<T> {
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
