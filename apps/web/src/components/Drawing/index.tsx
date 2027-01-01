import type { ReactNode } from "react";

import "@cpabear/core/drawing/drawing.css";
import "./drawing.css";

type Props = {
  /** The figure's ID (plugins/figure-ids.ts), which is its anchor too. */
  id?: string;
  title: string;
  /** What the drawing shows, in words. */
  text: string;
  /** The drawing itself, for a wide column, for a phone, and for a column
   *  between the two, as HTML that plugins/remark-drawings.ts made from the
   *  chapter's own lines. */
  wide: string;
  middle: string;
  phone: string;
  /** "question" in the explanation of a question, where a drawing is a size
   *  smaller, like the text around it. */
  size?: "question";
};

/** A title, with what stands between backticks set as code. */
const titled = (title: string): ReactNode[] =>
  title.split("`").map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

/**
 * A chart, a diagram, or a row of pictures from a `drawing` fence in a
 * chapter or in a question's explanation. The stylesheet shows whichever of the three drawings fits. None
 * can be read aloud or searched, so what it shows is there in words
 * too, for screen readers and for Pagefind.
 */
export default function Drawing({
  id,
  title,
  text,
  wide,
  middle,
  phone,
  size,
}: Props): ReactNode {
  return (
    <figure id={id} className="cpab-drawing" data-size={size}>
      <figcaption>{titled(title)}</figcaption>
      <p className="cpab-drawing-text">{text}</p>
      {[
        ["drawn wide", wide],
        ["drawn phone middle", middle],
        ["drawn phone", phone],
      ].map(([className, html]) => (
        <div
          key={className}
          className={className}
          aria-hidden="true"
          data-pagefind-ignore=""
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ))}
    </figure>
  );
}
