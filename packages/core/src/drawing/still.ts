/**
 * Fits a drawing with no voice to a page that is not a slide, such as a
 * chapter of the book. A drawing is laid out in pixels of a slide, with its
 * colors for a light page written in it. Here every length outside an svg
 * becomes a multiple of --u, which the page sets to how large a slide's pixel
 * is there, and every color takes a name, so that a dark page can give it
 * another value. What is inside an svg grows with the svg, whose own size
 * counts in --u too.
 */

/** Every color that a drawing writes into itself, by the name of the custom property that may replace it. */
const COLOR_NAMES: Record<string, string | undefined> = {
  "#fff": "page", "#ffffff": "page", "#1c1e21": "text",
  "#00ab4f": "green", "#4cc983": "green-edge", "#d3ffd9": "tint", "#ecffef": "tint-pale",
  "#5c636e": "dark-edge", "#c3c8ce": "dark-body", "#8a919b": "gray-edge", "#a7adb5": "road", "#a4abb3": "road", "#bcc2c9": "wave",
  "#d5d9de": "gray-body", "#8d949e": "gray-mark", "#7b828b": "gray-text", "#9aa0a8": "unit", "#fffb7c": "yellow", "#b4f3c2": "arrow", "#d3d8dd": "arrow-gray", "#e1e4e8": "gray-tread", "#e4e7eb": "gray-fill", "#e7eaed": "year", "#f3f4f6": "year-pale", "#f1f3f5": "tread-pale", "#eff1f3": "gray-pale", "#f8f9fa": "track-pale",
};
const named = (value: string): string => value.replace(/#[0-9a-f]{3,6}\b/gi, (hex) => {
  const name = COLOR_NAMES[hex.toLowerCase()];
  if (!name) throw new Error(`the color ${hex} has no name in still.ts, so a dark page could not change it`);
  return `var(--${name}, ${hex})`;
});
/** A value from drawing.css, as the book's own stylesheet needs it: its colors named, and its lengths in --u, but for those of a line in an svg, which grow with the svg. */
export const bookValue = (property: string, value: string): string => named(property.startsWith("stroke") ? value : unit(value));
const unit = (value: string): string => value.replace(/(-?[\d.]+)px\b/g, (_, n: string) => (Number(n) ? `calc(${n} * var(--u))` : "0"));

export const still = (html: string): string => {
  let inside = 0; // how many svgs this tag is in
  return html.replace(/<(\/?)([a-z]+)((?:"[^"]*"|[^">])*)>/gi, (tag, end: string, name: string, attrs: string) => {
    if (end) { if (name === "svg") inside--; return tag; }
    const outer = inside === 0, closed = attrs.trimEnd().endsWith("/");
    let written = attrs.replace(/ (style|fill|stroke)="([^"]*)"/g, (_, key: string, value: string) => ` ${key}="${named(outer && key === "style" ? unit(value) : value)}"`);
    if (name === "img") written = ` loading="lazy"${written}`;
    if (name === "svg") {
      const size = ["width", "height"].map((side) => new RegExp(` ${side}="([\\d.]+)(?:px)?"`).exec(attrs)?.[1]);
      if (outer && size[0] && size[1]) {
        written = written.replace(/ (width|height)="[^"]*"/g, "");
        if (!/ viewBox=/.test(written)) written = ` viewBox="0 0 ${size[0]} ${size[1]}"${written}`;
        const both = `width:calc(${size[0]} * var(--u));height:calc(${size[1]} * var(--u))`;
        written = / style="/.test(written) ? written.replace(/ style="/, ` style="${both};`) : ` style="${both}"${written}`;
      }
      if (!closed) inside++;
    }
    return `<${name}${written}>`;
  });
};
