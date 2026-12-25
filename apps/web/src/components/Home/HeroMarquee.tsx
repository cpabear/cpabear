import React, { useEffect, useRef, type ReactNode } from "react";
import styles from "./styles.module.css";

// The hero's two scrolling rows, after Dataslope's: "Learn" and the book's
// topics, each after a bear, and the other way, in a pale gray, what CPA
// Bear is, with a bear between the words. The bears are 3D renders
// (static/img/home/marquee) of the outline bears in brand/bears, in the
// same poses, as brown bears, polar bears, and giant pandas.

type Art = { file: string; width: number; height: number };

// Each file is 180px tall, twice the largest size the rows show.
const art = (file: string, width: number): Art => ({ file, width, height: 180 });

// Each topic goes with a bear whose pose fits it: the camera bear gathers
// audit evidence, the rented bicycle is a lease, the lantern keeps the
// lights on for a going concern, and so on. The order keeps bears of one
// kind apart, and topics of one exam section apart.
const TOPICS: { name: string; bear: Art }[] = [
  { name: "Leases", bear: art("bicycle", 120) },
  { name: "Audit evidence", bear: art("camera", 134) },
  { name: "Form 1040", bear: art("coffee", 110) },
  { name: "Variances", bear: art("biplane", 187) },
  { name: "Going concern", bear: art("lantern", 140) },
  { name: "Partnerships", bear: art("high-five", 202) },
  { name: "Revenue", bear: art("balloons", 122) },
  { name: "Sampling", bear: art("fishing", 183) },
  { name: "Fair value", bear: art("painting", 179) },
  { name: "Capital budgeting", bear: art("watering-can", 116) },
  { name: "SQL joins", bear: art("knitting", 155) },
  { name: "Gift tax", bear: art("birthday-cake", 129) },
];

const TAGLINE: { words: string; bear: Art }[] = [
  { words: "Free", bear: art("jumping-for-joy", 148) },
  { words: "All six sections", bear: art("dancing", 127) },
  { words: "2027 Blueprints", bear: art("shooting-star", 187) },
];

function BearImage({ bear, className }: { bear: Art; className: string }) {
  return (
    <img
      className={className}
      src={`/img/home/marquee/bear-${bear.file}.webp`}
      width={bear.width}
      height={bear.height}
      alt=""
      decoding="async"
      draggable={false}
    />
  );
}

/**
 * A row scrolled by a requestAnimationFrame loop that writes translateX, as
 * Dataslope's is, rather than a CSS animation: it advances by the time that
 * passed, wraps at one copy's width, stops while off screen, and stays still
 * for readers who ask for less motion.
 */
function JsMarquee({
  children,
  secondsPerLoop,
  reverse = false,
  className,
}: {
  children: ReactNode;
  secondsPerLoop: number;
  reverse?: boolean;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const segmentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const segment = segmentRef.current;
    if (!track || !segment) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = 0;
    let offset = 0;
    let running = false;
    // Read again at every wrap, which follows the font loading in.
    let segmentWidth = segment.offsetWidth || 1;

    const step = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      offset += (segmentWidth / (secondsPerLoop * 1000)) * dt;
      if (offset >= segmentWidth) {
        segmentWidth = segment.offsetWidth || 1;
        offset %= segmentWidth;
      }
      track.style.transform = `translateX(${reverse ? offset - segmentWidth : -offset}px)`;
      raf = requestAnimationFrame(step);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(
      (entries) => (entries.some((e) => e.isIntersecting) ? start() : stop()),
      { rootMargin: "64px" },
    );
    io.observe(track);
    return () => {
      io.disconnect();
      stop();
    };
  }, [secondsPerLoop, reverse]);

  // Two copies make the loop seamless. The reverse row starts one copy to
  // the left, so its trailing edge never shows.
  return (
    <div className={`${styles.marqueeRow} ${className ?? ""}`}>
      <div ref={trackRef} className={styles.marqueeTrack}>
        <span ref={segmentRef} className={styles.marqueeSegment}>
          {children}
        </span>
        <span className={styles.marqueeSegment} aria-hidden="true">
          {children}
        </span>
      </div>
    </div>
  );
}

export default function HeroMarquee() {
  return (
    <div className={styles.marquee}>
      <JsMarquee secondsPerLoop={48}>
        <span className={styles.roster}>
          <span>Learn</span>
          {TOPICS.map(({ name, bear }) => (
            <span key={name} className={styles.rosterItem}>
              <BearImage bear={bear} className={styles.rosterBear} />
              <span>{name}</span>
            </span>
          ))}
        </span>
      </JsMarquee>
      <JsMarquee secondsPerLoop={22} reverse className={styles.marqueeQuiet}>
        <span className={styles.tagline}>
          {TAGLINE.map(({ words, bear }) => (
            <React.Fragment key={words}>
              {words}
              <BearImage bear={bear} className={styles.taglineBear} />
            </React.Fragment>
          ))}
        </span>
      </JsMarquee>
      <div className={styles.marqueeFadeLeft} aria-hidden="true" />
      <div className={styles.marqueeFadeRight} aria-hidden="true" />
    </div>
  );
}
