import React, { forwardRef, useEffect, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { AnimatedBeam } from "@site/src/components/magicui/animated-beam";
import { examSection } from "@cpabear/core/sections";
import { type Section, SECTIONS, useHomeContent, usePalette } from "./shared";
import styles from "./styles.module.css";

// The six exam sections, each a bear with the section's name that leads to the
// section's own page (src/components/SectionHome), joined to the logo bear by
// moving beams: the three core sections on the left, the three disciplines on
// the right. After Dataslope's "Everything runs in your browser" diagram, where
// the nodes are languages. The bears are from the sign-in pages' globe
// (static/img/auth), each in a pose for its section and of the section's own
// kind, since the index pages of the textbooks, practice, and the flashcards
// have a set each. The hub is the
// logo bear on its broomstick, which bobs gently as it flies. They stand bare, so each beam
// starts at a small anchor beside its bear and ends beside the hub rather than
// under them, and a line behind the hub joins the two sides. On phones the six
// stack in one column, names on the left, with the hub on the right.

/** What each section's bear has: AUD's weighs the evidence, and TCP's plans
 *  ahead. The files are 176px on their longer side, more than twice the size
 *  shown. */
const SECTION_BEARS: Record<Section["id"], string> = {
  far: "calculator",
  aud: "scale",
  reg: "books",
  bar: "chart",
  isc: "laptop",
  tcp: "hourglass",
};

/** Whether the window is 640px or wider, where the diagram has two sides. */
function useTwoSides(): boolean {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

const Node = forwardRef<
  HTMLSpanElement,
  { section: Section; chapters?: number; side: "left" | "right" }
>(({ section, chapters, side }, ref) => {
  return (
    <Link to={examSection(section.id).home} className={styles.beamNode} data-side={side}>
      <span className={styles.beamBearWrap}>
        <img
          className={styles.beamBear}
          src={`/img/auth/bear-${SECTION_BEARS[section.id]}.webp`}
          width={176}
          height={176}
          alt=""
          decoding="async"
          loading="lazy"
          draggable={false}
        />
        <span ref={ref} className={styles.beamAnchor} data-side={side} />
      </span>
      <span className={styles.beamLabel} data-side={side}>
        <span className={styles.beamName}>{section.name}</span>
        {chapters ? <span className={styles.beamCount}>{chapters} chapters</span> : null}
      </span>
    </Link>
  );
});
Node.displayName = "Node";

export default function SectionsBeam() {
  const { counts } = useHomeContent();
  const palette = usePalette();
  const twoSides = useTwoSides();
  const containerRef = useRef<HTMLDivElement>(null);
  const hubLeftRef = useRef<HTMLSpanElement>(null);
  const hubRightRef = useRef<HTMLSpanElement>(null);
  const refs = [
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
  ];
  const core = SECTIONS.slice(0, 3);
  const disciplines = SECTIONS.slice(3);

  return (
    <div ref={containerRef} className={styles.beamDiagram}>
      <div className={styles.beamColumn} data-side="left">
        {core.map((section, i) => (
          <Node
            key={section.id}
            ref={refs[i]}
            section={section}
            chapters={counts.chapters[section.id]}
            side="left"
          />
        ))}
      </div>

      <div className={styles.beamCenter} role="img" aria-label="CPA Bear">
        <span className={styles.beamHubLine} aria-hidden="true" />
        <img
          className={styles.beamLogo}
          src="/img/home/sections/bear-hub.webp"
          width={180}
          height={180}
          alt=""
          decoding="async"
          loading="lazy"
          draggable={false}
        />
        <span ref={hubLeftRef} className={styles.beamHubAnchor} data-side="left" />
        <span ref={hubRightRef} className={styles.beamHubAnchor} data-side="right" />
      </div>

      <div className={styles.beamColumn} data-side="right">
        {disciplines.map((section, i) => (
          <Node
            key={section.id}
            ref={refs[i + 3]}
            section={section}
            chapters={counts.chapters[section.id]}
            side="right"
          />
        ))}
      </div>

      {/* Every beam flows from a section into the logo. With two sides, the
          right side's are reversed so their light still travels toward the
          center; in one column, all six come in from the left. */}
      {refs.map((ref, i) => {
        const rightSide = twoSides && i >= 3;
        return (
          <AnimatedBeam
            key={i}
            containerRef={containerRef}
            fromRef={ref}
            toRef={rightSide ? hubRightRef : hubLeftRef}
            reverse={rightSide}
            gradientStartColor={palette.link}
            gradientStopColor={palette.right}
            pathColor={palette.line}
            pathOpacity={1}
            delay={(i % 3) * 0.3 + (i >= 3 ? 0.15 : 0)}
            duration={4}
          />
        );
      })}
    </div>
  );
}
