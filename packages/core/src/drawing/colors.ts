/** The colors of the parts of a drawing. Green is for what the drawing is about, and the rest is neutral. */

export type Color = "green" | "gray" | "dark";
export const COLORS = "green|gray|dark"; // to find one in a line of text

export const HUES: Record<Color, string> = { green: "#00ab4f", gray: "#a7adb5", dark: "#1c1e21" }; // lines and dots
export const FILLS: Record<Color, string> = { green: "#d3ffd9", gray: "#e4e7eb", dark: "#c3c8ce" }; // areas

// A bar of a column chart: a line where it ends, over a fill that fades toward where it starts.
export const EDGE: Record<Color, string> & { size: number } = { size: 5, green: "#4cc983", gray: "#8a919b", dark: "#5c636e" };
export const BODY: Record<Color, string> = { green: "#d3ffd9", gray: "#d5d9de", dark: "#c3c8ce" };
export const column = (color: Color, down = false): string => `linear-gradient(${EDGE[color]}, ${EDGE[color]}) ${down ? "bottom" : "top"} / 100% ${EDGE.size}px no-repeat, linear-gradient(to ${down ? "top" : "bottom"}, ${BODY[color]}, #ffffff)`;

/** A period on a timeline is a column on its side: the line is where it begins, and the fill fades to PALE, never to nothing, so its end shows. */
export const PALE: Record<Color, string> = { green: "#ecffef", gray: "#eff1f3", dark: "#e4e7eb" };
export const band = (color: Color): string => `linear-gradient(${EDGE[color]}, ${EDGE[color]}) left / ${EDGE.size}px 100% no-repeat, linear-gradient(to right, ${BODY[color]}, ${PALE[color]})`;

/** A block for one month (or day, or year) is a short column. One not reached yet, a "track", is paler. */
export const block = (color: Color | "track"): string => {
  const [edge, body, pale] = color === "track" ? ["#a7adb5", "#e4e7eb", "#f8f9fa"] : [EDGE[color], BODY[color], PALE[color]];
  return `linear-gradient(${edge}, ${edge}) top / 100% ${EDGE.size - 1}px no-repeat, linear-gradient(to bottom, ${body}, ${pale})`;
};
