import type { ReactNode } from "react";

import "@cpabear/core/drawing/drawing.css";
import "./drawing.css";

type Props = {
  title: string;
  /** What the drawing shows, in words. */
  text: string;
  /** The drawing itself, for a wide column and for a narrow one, as HTML that
   *  plugins/remark-drawings.ts made from the chapter's own lines. */
  wide: string;
  phone: string;
};

/**
 * A chart, a diagram, or a row of pictures from a `drawing` fence in a
 * chapter. The stylesheet shows whichever of the two drawings has room.
 * Neither can be read aloud or searched, so what it shows is there in words
 * too, for screen readers and for Pagefind.
 */
export default function Drawing({
  title,
  text,
  wide,
  phone,
}: Props): ReactNode {
  return (
    <figure className="cpab-drawing">
      <figcaption>{title}</figcaption>
      <p className="cpab-drawing-text">{text}</p>
      {[wide, phone].map((html, i) => (
        <div
          key={i}
          className={i ? "drawn phone" : "drawn wide"}
          aria-hidden="true"
          data-pagefind-ignore=""
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ))}
    </figure>
  );
}
