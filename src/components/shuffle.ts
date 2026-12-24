// An order drawn from a seed, for the flashcards and practice sessions whose
// address holds the seed: the order stays the same when the reader goes back,
// reloads the page, or shares the address.

export const newSeed = (): number => 1 + Math.floor(Math.random() * 9999);

export function readSeed(value: string | null): number | null {
  return value && /^[1-9]\d{0,8}$/.test(value) ? Number(value) : null;
}

/** The items in an order the seed decides. */
export function shuffled<T>(items: T[], seed: number): T[] {
  let state = seed >>> 0;
  // Mulberry32: a small generator that gives the same numbers for a seed.
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
