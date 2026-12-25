// The globals this package may use beyond the language itself: ones that
// browsers, Cloudflare's runtime, and Expo on phones all have. Only this
// package's own type check reads this file. Add to it with care, and only
// what all three have.

declare class URLSearchParams {
  constructor(init?: string | Record<string, string>);
  get(name: string): string | null;
}
