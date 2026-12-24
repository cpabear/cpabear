// An order drawn from a seed, for the flashcards and practice sessions whose
// address holds the seed: the order stays the same when the reader goes back,
// reloads the page, or shares the address. Each item's place comes from the
// seed and its own ID, not from the items around it, so when one is added or
// removed, the others keep their order.

export const newSeed = (): number => 1 + Math.floor(Math.random() * 9999);

export function readSeed(value: string | null): number | null {
  return value && /^[1-9]\d{0,8}$/.test(value) ? Number(value) : null;
}

/** A number from 0 to 2^32 - 1 for an ID and a seed: FNV-1a, then a mix that
 *  spreads IDs that differ by one digit far apart. */
function rank(id: string, seed: number): number {
  let h = Math.imul(seed ^ 0x811c9dc5, 0x01000193);
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

/** The items in an order the seed decides. */
export function shuffled<T>(items: T[], seed: number, idOf: (item: T) => string): T[] {
  return items
    .map((item) => ({ item, id: idOf(item), rank: rank(idOf(item), seed) }))
    .sort((a, b) => a.rank - b.rank || (a.id < b.id ? -1 : 1))
    .map(({ item }) => item);
}
