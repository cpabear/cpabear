import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useLocation } from "@docusaurus/router";
import styles from "./styles.module.css";

// A full-width band of geometric tiles in the manner of Tabbied's patterns
// (tabbied.com/patterns): a grid of square tiles, each one shape in one of
// its palette's four colors. The tiles are drawn in the browser, so each
// visit gets a different arrangement; the server renders the empty band at
// its full height, so nothing moves when they appear. They are drawn again
// on every page change (a band in the footer stays mounted as the reader
// moves between chapters) and every so often while the band is in view.
// Readers who prefer reduced motion get no redraws in view, and a page
// change swaps the tiles without a transition.
//
// The patterns:
// - mixtape: Tabbied's Mixtape. Quarter discs, discs, dots, and triangles,
//   and one tile in five a hatched quarter disc. The footer's band.
// - arcs: Truchet tiles. Each has two quarter rings in opposite corners,
//   turned at random, so the rings join their neighbors' into winding
//   lines, with one tile in ten left empty.
// - bauhaus: quarter discs, half discs, discs, and leaves, with a fifth of
//   the tiles left empty.
// - rings: rings, dots, and rings around a dot, with a quarter of the tiles
//   left empty.
//
// Shapes and palettes are in styles.module.css.

export type Pattern = "mixtape" | "arcs" | "bauhaus" | "rings";

/** neutral: four quiet grays (the footer). The others are pale tints of
 *  the Glacier palette: glacier (ice cyan, azure, teal), meadow (green,
 *  lemon, teal), and dusk (purple, azure, red). */
export type Palette = "neutral" | "glacier" | "meadow" | "dusk";

type Tile = { shape: string; color: number; turn: number };

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

const anyTurn = () => Math.floor(Math.random() * 4);

/** A shape from a weighted list: [shape, weight] pairs. */
function weighted(list: readonly (readonly [string, number])[]): string {
  let roll = Math.random() * list.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [shape, weight] of list) {
    roll -= weight;
    if (roll < 0) return shape;
  }
  return list[list.length - 1][0];
}

const TILES: Record<Pattern, () => Tile> = {
  mixtape: () => {
    if (Math.random() < 0.2) {
      return { shape: pick(["hatch45", "hatch135"]), color: 1, turn: anyTurn() };
    }
    return {
      // Four quarters, a disc, a dot, and four triangles, as in Tabbied.
      shape: weighted([
        ["quarter", 4],
        ["disc", 1],
        ["dot", 1],
        ["triangle", 4],
      ]),
      // The first color, a mid gray, comes up twice as often.
      color: pick([1, 1, 2, 3, 4]),
      turn: anyTurn(),
    };
  },
  arcs: () => ({
    shape: weighted([
      ["arcs", 9],
      ["blank", 1],
    ]),
    color: pick([1, 1, 2, 3, 4]),
    turn: anyTurn(),
  }),
  bauhaus: () => ({
    shape: weighted([
      ["quarter", 3],
      ["half", 3],
      ["disc", 1],
      ["leaf", 1],
      ["blank", 2],
    ]),
    color: pick([1, 2, 3, 4]),
    turn: anyTurn(),
  }),
  rings: () => ({
    shape: weighted([
      ["ring", 3],
      ["dot", 2],
      ["target", 2],
      ["blank", 2],
    ]),
    color: pick([1, 2, 3, 4]),
    turn: 0,
  }),
};

const REDRAW_MS = 18000;

export default function PatternBand({
  pattern,
  palette,
  cell,
  rows,
  className,
}: {
  pattern: Pattern;
  palette: Palette;
  /** The tile size in pixels. */
  cell: number;
  rows: number;
  className?: string;
}): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const { pathname } = useLocation();
  const random = TILES[pattern];

  // A new page gets a new arrangement. The first draw happens in the effect
  // below, so skip the first render.
  const shown = useRef(pathname);
  useEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    setTiles((previous) => previous.map(() => random()));
  }, [pathname, random]);

  useEffect(() => {
    const band = ref.current;
    if (!band) return;

    // Tiles run down each column, then across, so a wider window only adds
    // columns at the right and the ones already drawn stay put.
    let count = 0;
    const fill = () => {
      const needed = Math.ceil(band.clientWidth / cell) * rows;
      if (needed <= count) return;
      const added = Array.from({ length: needed - count }, () => random());
      count = needed;
      setTiles((previous) => [...previous, ...added]);
    };
    fill();
    const resize = new ResizeObserver(fill);
    resize.observe(band);

    let visible = false;
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    view.observe(band);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = still
      ? 0
      : window.setInterval(() => {
          if (visible) setTiles((previous) => previous.map(() => random()));
        }, REDRAW_MS);

    return () => {
      resize.disconnect();
      view.disconnect();
      window.clearInterval(timer);
    };
  }, [cell, rows, random]);

  return (
    <div
      ref={ref}
      className={clsx(styles.band, className)}
      data-palette={palette}
      style={{ "--cell": `${cell}px`, "--rows": rows } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className={styles.tiles}>
        {tiles.map((tile, index) => (
          <span
            key={index}
            className={styles.tile}
            data-shape={tile.shape}
            data-color={tile.color}
            style={tile.turn ? { transform: `rotate(${tile.turn * 90}deg)` } : undefined}
          />
        ))}
      </div>
    </div>
  );
}
