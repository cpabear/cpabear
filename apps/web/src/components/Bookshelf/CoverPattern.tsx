import React from "react";

// The faint tiles on a book's cover, after Tabbied's patterns
// (tabbied.com/patterns), like the bands in src/components/PatternBand. Each
// book has a pattern of its own. The tiles are drawn once, from the book's
// name, so a cover looks the same on every visit and is in the page from the
// start. The shapes take the text's color, on nothing: the cover shows
// through. The core sections' shapes are filled, and the disciplines' are
// outlines, which sets the two kinds of book apart.

const COLUMNS = 6;
const ROWS = 8;

/** Shapes in a tile one unit wide, turned about its middle. */
const SHAPES: Record<string, React.ReactNode> = {
  quarter: <path d="M0 0h1a1 1 0 0 1-1 1z" />,
  triangle: <path d="M0 0h1L0 1z" />,
  half: <path d="M0 0h1a.5.5 0 0 1-1 0z" />,
  disc: <circle cx="0.5" cy="0.5" r="0.5" />,
  dot: <circle cx="0.5" cy="0.5" r="0.2" />,
  leaf: <path d="M0 0h.5a.5.5 0 0 1 .5.5V1H.5A.5.5 0 0 1 0 .5z" />,
  ring: <path d="M.5 0a.5.5 0 0 1 0 1 .5.5 0 0 1 0-1m0 .22a.28.28 0 0 0 0 .56.28.28 0 0 0 0-.56" />,
  // Truchet arcs: they join the next tile's into winding lines.
  arcs: (
    <path d="M.39 0h.22A.61.61 0 0 1 0 .61V.39A.39.39 0 0 0 .39 0M1 .39v.22A.39.39 0 0 0 .61 1H.39A.61.61 0 0 1 1 .39" />
  ),
};

/** Outlines that are not the shape's own: the arcs' lines run on from tile to
    tile, with nothing across their ends. */
const OUTLINES: Record<string, React.ReactNode> = {
  arcs: (
    <path d="M.39 0A.39.39 0 0 1 0 .39M.61 0A.61.61 0 0 1 0 .61M1 .39A.61.61 0 0 0 .39 1M1 .61A.39.39 0 0 0 .61 1" />
  ),
};

/** The shapes of each book's pattern, repeated for weight; "" is an empty tile. */
const PATTERNS: Record<string, string[]> = {
  far: ["quarter", "quarter", "quarter", "disc", ""],
  aud: ["ring", "ring", "dot", ""],
  reg: ["half", "half", "half", "disc", ""],
  bar: ["triangle", "triangle", "triangle", "triangle", ""],
  isc: ["arcs", "arcs", "arcs", "arcs", "arcs", "arcs", ""],
  tcp: ["leaf", "leaf", "leaf", "dot", ""],
};

/** A small generator of numbers from 0 to 1, the same ones for the same name. */
function numbers(name: string): () => number {
  let state = [...name].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 7) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

export default function CoverPattern({
  book,
  outlined,
  className,
}: {
  book: string;
  /** Draws the shapes as thin lines, all of one strength, not filled. */
  outlined: boolean;
  className?: string;
}): React.JSX.Element {
  const next = numbers(book);
  const pattern = PATTERNS[book];
  const tiles = Array.from({ length: COLUMNS * ROWS }, (_, index) => {
    const shape = pattern[Math.floor(next() * pattern.length)];
    const turn = Math.floor(next() * 4) * 90;
    const faint = next() < 0.5;
    return shape ? (
      <g
        key={index}
        opacity={faint && !outlined ? 0.55 : undefined}
        transform={`translate(${index % COLUMNS} ${Math.floor(index / COLUMNS)}) rotate(${turn} .5 .5)`}
      >
        {(outlined && OUTLINES[shape]) || SHAPES[shape]}
      </g>
    ) : null;
  });
  return (
    <svg
      className={className}
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      preserveAspectRatio="xMinYMin slice"
      {...(outlined ? { fill: "none", stroke: "currentColor" } : { fill: "currentColor" })}
      aria-hidden
    >
      {tiles}
    </svg>
  );
}
