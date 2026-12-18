import React, { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import { useColorMode } from "@docusaurus/theme-common";
import { usePluginData } from "@docusaurus/useGlobalData";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import HoneyPot from "@site/brand/bears/bear-229-honey-pot.svg";
import Binoculars from "@site/brand/bears/bear-202-binoculars.svg";
import Conductor from "@site/brand/bears/bear-196-conductor.svg";
import Rocket from "@site/brand/bears/bear-207-rocket.svg";
import Peeking from "@site/brand/bears/bear-240-peeking.svg";
import Acorn from "@site/brand/bears/bear-182-acorn.svg";
import type { HomeContent } from "@site/plugins/home-content";
import styles from "./styles.module.css";

// Shared by the home page's sections (src/pages/index.tsx): the six exam
// sections, the book's figures from plugins/home-content.ts, colors that
// canvas and SVG attributes need as values rather than CSS variables, and
// small parts.

export type Bear = ComponentType<SVGProps<SVGSVGElement> & { title?: string }>;

export type SectionId = "far" | "aud" | "reg" | "bar" | "isc" | "tcp";

export interface Section {
  id: SectionId;
  code: string;
  name: string;
  bear: Bear;
}

export const SECTIONS: Section[] = [
  { id: "far", code: "FAR", name: "Financial Accounting and Reporting", bear: HoneyPot },
  { id: "aud", code: "AUD", name: "Auditing and Attestation", bear: Binoculars },
  { id: "reg", code: "REG", name: "Taxation and Regulation", bear: Conductor },
  { id: "bar", code: "BAR", name: "Business Analysis and Reporting", bear: Rocket },
  { id: "isc", code: "ISC", name: "Information Systems and Controls", bear: Peeking },
  { id: "tcp", code: "TCP", name: "Tax Compliance and Planning", bear: Acorn },
];

export const sectionById = (id: string): Section =>
  SECTIONS.find((s) => s.id === id) ?? SECTIONS[0];

/** The book's figures and a few of its questions, read from the chapters at
 *  build time (plugins/home-content.ts). */
export function useHomeContent(): HomeContent {
  return usePluginData("home-content") as HomeContent;
}

/** A figure floored to a round number, for "6,000+". */
export function floorTo(n: number, step: number): number {
  return Math.floor(n / step) * step;
}

/** Palette values for the color mode, for the places that take a color as a
 *  value (a canvas fill, an SVG stop or stroke) rather than a CSS variable.
 *  Every one draws a shape (an underline, a beam, a grid), so link and right
 *  are the accents, --cpab-link-accent and --cpab-right-accent. They repeat
 *  custom.css: keep them in step (see DESIGN.md). */
export function usePalette() {
  const { colorMode } = useColorMode();
  const dark = colorMode === "dark";
  return {
    link: dark ? "#30c162" : "#00ab4f",
    right: dark ? "#30c162" : "#00ab4f",
    line: dark ? "#3a3c40" : "#dadde1",
    sections: dark
      ? { far: "#28bc5e", aud: "#2ea9ff", reg: "#ff786d", bar: "#d67ff0", isc: "#00beaf", tcp: "#fd8a00" }
      : { far: "#007533", aud: "#0068a5", reg: "#cb0015", bar: "#a127c0", isc: "#007268", tcp: "#9a5200" },
  };
}

/** Text from a chapter, in the book's Markdown (dollar signs escaped as \$),
 *  with tables. Math and the book's own fences are not used in the home
 *  page's questions. */
export function BookMarkdown({ children }: { children: string }) {
  return <Markdown remarkPlugins={[remarkGfm]}>{children}</Markdown>;
}

/** A section's heading and one line under it, centered. */
export function SectionHeading({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={styles.sectionHeading}>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      {children ? <p className={styles.sectionSubtitle}>{children}</p> : null}
    </div>
  );
}

/** Whether the reader asked for less motion. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Pauses every CSS animation inside it while it is off screen, as
 * Dataslope's home page does: CSS animations keep running out of view, so an
 * IntersectionObserver sets data-anims="paused", and the stylesheet pauses
 * them. Animations driven from scripts pause themselves.
 */
export function AnimationPauseGate({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: "96px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} data-anims={inView ? undefined : "paused"}>
      {children}
    </div>
  );
}
