import React, { useEffect, useRef, useState } from "react";
import createGlobe, { type COBEOptions } from "cobe";
import { useColorMode } from "@docusaurus/theme-common";
import styles from "./styles.module.css";

// The sign-in pages' backdrop, after Dataslope's AuthGlobe: a dotted cobe
// globe rising from the bottom of the page behind the form, turning slowly,
// with 3D bears (static/img/auth) standing on it like stickers. Each frame
// projects every bear from the globe's rotation and writes its place straight
// to its element, with no React render. cobe bakes its colors in when it is
// made, so a change of color mode makes a new globe. Desktop only (768px and
// wider), decided when rendering rather than with CSS, so phones load no
// WebGL, animation loop, or images. Readers who prefer reduced motion see it
// standing still. It is decoration only: hidden from screen readers, and the
// pointer passes through it.

const DEG = Math.PI / 180;

type Pin = { location: [number, number]; bear: string };

// Only the globe's top shows above the bottom of the page, so most bears sit
// in the southern half and near the equator, spread around the globe so
// several are always in view.
const PINS: Pin[] = [
  { location: [37.77, -122.42], bear: "textbook" },
  { location: [51.51, -0.13], bear: "chart" },
  { location: [35.68, 139.65], bear: "trophy" },
  { location: [1.35, 103.82], bear: "rocket" },
  { location: [40.71, -74.01], bear: "calculator" },
  { location: [52.52, 13.41], bear: "scale" },
  { location: [28.61, 77.21], bear: "coffee" },
  { location: [-23.55, -46.63], bear: "books" },
  { location: [-33.87, 151.21], bear: "hourglass" },
  { location: [-34.6, -58.38], bear: "coins" },
  { location: [-33.92, 18.42], bear: "laptop" },
  { location: [-36.85, 174.76], bear: "idea" },
  { location: [-33.45, -70.67], bear: "pie" },
  { location: [-31.95, 115.86], bear: "piggy" },
  { location: [-26.2, 28.05], bear: "checklist" },
  { location: [-12.05, -77.04], bear: "graduate" },
  { location: [-6.21, 106.85], bear: "globe" },
  { location: [-1.29, 36.82], bear: "flag" },
  { location: [-37.81, 144.96], bear: "star" },
];

const SHARED: Omit<COBEOptions, "dark" | "diffuse" | "mapBrightness" | "baseColor" | "glowColor"> = {
  width: 1000,
  height: 1000,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.24,
  mapSamples: 16000,
  markerColor: [0, 0.64, 0.76],
  // No cobe markers: the bears are the points of interest.
  markers: [],
};

// cobe has no separate color for the land's dots: they are baseColor scaled
// by mapBrightness, so a low mapBrightness keeps them faint.
const DARK: COBEOptions = {
  ...SHARED,
  dark: 1,
  diffuse: 1.1,
  mapBrightness: 0.6,
  baseColor: [0.4, 0.55, 0.65],
  glowColor: [0.03, 0.2, 0.26],
};

const LIGHT: COBEOptions = {
  ...SHARED,
  dark: 0,
  diffuse: 1.2,
  mapBrightness: 1.1,
  baseColor: [1, 1, 1],
  glowColor: [1, 1, 1],
};

// Faint, so the dots stay in the background; the bears stay at full strength.
const CANVAS_OPACITY = { dark: 0.6, light: 0.42 };

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const list = window.matchMedia(query);
    const read = () => setMatches(list.matches);
    read();
    list.addEventListener("change", read);
    return () => list.removeEventListener("change", read);
  }, [query]);
  return matches;
}

export default function AuthGlobe(): React.JSX.Element | null {
  const { colorMode } = useColorMode();
  const dark = colorMode === "dark";
  const desktop = useMediaQuery("(min-width: 768px)");
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const phi = useRef(0.6);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!desktop || !canvas || !box) return;

    let width = box.offsetWidth;
    const onResize = () => {
      width = box.offsetWidth;
    };
    window.addEventListener("resize", onResize);

    const config = dark ? DARK : LIGHT;
    const theta = config.theta ?? 0.24;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const globe = createGlobe(canvas, { ...config, phi: phi.current, width: width * 2, height: width * 2 });

    const place = () => {
      // The sphere's radius in CSS pixels, matched to cobe's drawing.
      const r = width * 0.455;
      const c = width / 2;
      PINS.forEach((pin, i) => {
        const el = pinRefs.current[i];
        if (!el) return;
        const lat = pin.location[0] * DEG;
        const lon = pin.location[1] * DEG;
        const x = Math.cos(lat) * Math.sin(lon + phi.current);
        const y0 = Math.sin(lat);
        const z0 = Math.cos(lat) * Math.cos(lon + phi.current);
        // Tilted by theta, so the bears follow cobe's lean toward the north.
        const y = y0 * cosT - z0 * sinT;
        const z = y0 * sinT + z0 * cosT;
        if (z <= 0.02) {
          el.style.opacity = "0";
          return;
        }
        // Fade in past the globe's edge, and grow a little toward the front.
        const edge = Math.min(1, (z - 0.02) / 0.22);
        const scale = 0.82 + 0.18 * z;
        el.style.opacity = String(0.25 + 0.75 * edge);
        el.style.transform = `translate(-50%, -50%) translate(${(c + x * r).toFixed(1)}px, ${(c - y * r).toFixed(1)}px) scale(${scale.toFixed(3)})`;
        el.style.zIndex = z > 0.5 ? "2" : "1";
      });
    };

    let frame = 0;
    const step = () => {
      if (!still) {
        frame = requestAnimationFrame(step);
        phi.current += 0.0045;
      }
      globe.update({ phi: phi.current, width: width * 2, height: width * 2 });
      place();
    };
    frame = requestAnimationFrame(step);
    const fade = requestAnimationFrame(() => {
      canvas.style.opacity = String(dark ? CANVAS_OPACITY.dark : CANVAS_OPACITY.light);
    });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(fade);
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, [dark, desktop, still]);

  if (!desktop) return null;

  return (
    <div className={styles.globe} aria-hidden="true">
      <div ref={boxRef} className={styles.globeBox}>
        <canvas ref={canvasRef} className={styles.globeCanvas} />
        {PINS.map((pin, i) => (
          <span
            key={pin.bear}
            ref={(el) => {
              pinRefs.current[i] = el;
            }}
            className={styles.globePin}
          >
            <img src={`/img/auth/bear-${pin.bear}.webp`} alt="" decoding="async" draggable={false} />
          </span>
        ))}
      </div>
    </div>
  );
}
