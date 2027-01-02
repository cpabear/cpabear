// A drawing, as the lines of a `drawing` fence, and once it is drawn. The site
// draws them as it is built (apps/web/plugins/remark-drawings.ts): those in the
// chapters, and those in the explanations of questions and simulations.

/** A drawing's parts, drawn. */
export type DrawnFigure = {
  /** The figure's ID, where it has one (apps/web/plugins/figure-ids.ts). */
  id?: string;
  title: string;
  /** What the drawing shows, in words. */
  text: string;
  /** The drawing for a wide column, for one between that and a phone's, and for
   *  a phone, as HTML. */
  wide: string;
  middle: string;
  phone: string;
};

/** What a drawing says to those who cannot see it, such as Ask AI: its title
 *  and what it shows, on a line of its own. */
export function figureText(source: string): string {
  const title = /^# (.+)$/m.exec(source)?.[1].trim() ?? "";
  const text = /^text:\s*(.+)$/m.exec(source)?.[1].trim() ?? "";
  return `[Figure: ${title}${/[.?!:]$/.test(title) ? "" : "."} ${text}]`;
}
