/**
 * What the drawings need from the page they go on. The rest of this folder
 * turns a line or two of text, such as "stack max=2000 Price" with its items,
 * into HTML and SVG as strings, for the videos' slides (videos/build.mjs) and
 * for the book. It reads no files and knows no voice: whoever wants a drawing
 * passes in a Page, which finds the icons, pictures, and logos, takes the
 * messages about what cannot be read, and, in a video, knows the times.
 *
 * Node runs these files as they are for the videos, by taking the types out.
 * So the imports between them end in .ts, unlike those of the rest of the
 * package, and nothing here may need more than that (no enums, say).
 */
import type { Stroke } from "./strokes.ts";

export interface Page {
  /** The name of the place the drawing is in: a scene's ID in a video. It is in the IDs of a drawing's parts, so no two
      drawings that show at once may share it, and it opens the messages and seeds the pen's strokes. */
  readonly id: string;
  /** Takes a message about something in the text that cannot be drawn. The drawing goes on without that part. */
  fail(message: string): void;
  /** Takes a message about something still to do, such as a picture to come. */
  note(message: string): void;
  /** What is inside the svg of a lucide icon, on its grid of 24 by 24, or null when there is no icon by that name. */
  icon(name: string): string | null;
  /** A picture, by its name without the ending. */
  picture(name: string): Picture;
  /** A company's logo, by its name, or null when there is none. */
  logo(name: string): Logo | null;
  /** The pen's strokes, which the drawings add to. One belongs in the part with data-stroke="n", where n is its place in
      this list, and ink() in strokes.ts draws it once the page knows where the words it marks are. */
  strokes: Stroke[];
  /** When things are said, on a page with a voice. Without it, a drawing shows all it has at once: its cues are read and
      ignored, nothing in it says when it comes, and what is only there to move is left out. */
  clock?: Clock;
}

export interface Picture {
  /** Its address, or null while it is still to come. */
  src: string | null;
  /** How wide it is for its height. */
  shape: number;
  /** What pictures.json says about it, if it is there: what it shows, and where the heads in it are, each from the left and
      the top, as shares of its width and height, in the order they speak. */
  about?: { shows?: string; heads?: [number, number][] };
}

export interface Logo {
  /** Its address. */
  src: string;
  /** How wide it is for its height. */
  shape: number;
}

/** Times are in seconds from the start of the video. */
export interface Clock {
  /** When the slide that is being drawn starts. */
  readonly start: number;
  /** When a cue is said, moved by an offset such as "+0.5". */
  seconds(cue: string, offset?: string): number;
  /** Keeps what comes at this time out of sight until then: its cue has a "!". */
  hold(time: number): void;
  /** The time a little after a part, for its label, which stays hidden with it if the part is. */
  after(time: number, gap: number): number;
  /** The attributes that say when a part comes (data-t), how (data-fx, "rise" unless it says), and in how long (data-d). */
  fx(time: number, effect?: string, duration?: number): string;
}

interface Times extends Clock {
  /** The attribute of a part that shows only from its time on, whatever its cue says. */
  hide: string;
  /** Whether the page has times at all. */
  moves: boolean;
}

const STILL: Times = { start: 0, seconds: () => 0, hold: () => {}, after: (time) => time, fx: () => "", hide: "", moves: false };
/** The page's times, or ones that write nothing. */
export const timesOf = (page: Page): Times => {
  const { clock } = page;
  return clock ? { start: clock.start, seconds: clock.seconds, hold: clock.hold, after: clock.after, fx: clock.fx, hide: ' data-hide="1"', moves: true } : STILL;
};
