/** Small tools for the drawings' text, which know nothing of the page. */

export const escape = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Keeps a line from ending inside a word such as self-insurance, in the title, a T account, and a document. */
export const whole = (html: string): string => html.replace(/(?<![\w<"=-])\w+(?:-\w+)+(?![^<]*>)/g, `<span style="white-space:nowrap">$&</span>`);
export const px = (n: number): string => `${Math.round(n * 10) / 10}px`;

/** The cells of a row, which "|" separates. */
export const cells = (row: string): string[] => row.split(/\s*(?<!\\)\|\s*/);
/** The options in a line, such as h=480 or xt="0 Day one", and the line without them. */
export const options = (text: string): [Record<string, string | undefined>, string] => {
  const o: Record<string, string | undefined> = {};
  const rest = text.replace(/(?:^|\s)([a-z]+)=("[^"]*"|\S+)/g, (_, k: string, v: string) => ((o[k] = v.replace(/^"|"$/g, "")), "")).trim();
  return [o, rest];
};
/** The attributes of a tag. */
export const attributes = (attrs: string): Record<string, string | undefined> => Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

/** An amount that a mark may stand on, ((@cue 300)): the amount, and how to write it with its mark. */
export const amountOf = (text: string): { bare: string; write: (shown: string) => string } => { const m = /^(\(\((?:@\S+\s+)?|__(?:@\S+\s+)?)(.*)(\)\)|__)$/.exec(text.trim()) ?? [, "", text, ""]; return { bare: m[2]!, write: (shown) => `${m[1]}${shown}${m[3]}` }; };
/** An amount as it is printed. "typed" is how the author wrote it, whose zeros after the point stay: 2.0, not 2. */
export const money = (n: number, sign?: string, typed = ""): string => `${n < 0 ? "-" : ""}${sign ?? ""}${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: /\.(\d+)/.exec(typed)?.[1].length ?? 0 })}`;
