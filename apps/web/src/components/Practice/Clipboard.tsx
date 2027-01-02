import React, { useId } from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import type { ExamSection, ExamSectionId } from "@cpabear/core/sections";
import styles from "./clipboard.module.css";

// An exam section's practice: an answer sheet on a clipboard, with the
// section's bear in front of it. The sheet has bubbles for multiple-choice
// questions, some of them filled in, and two boxes for a simulation's
// responses. Under the mouse, or while it has the keyboard's focus or a finger
// on it, the sheet lifts a little under the clip, as the textbook's covers do on
// their spines, with another sheet under it, and is marked from the top down.

/** Which bubble is filled in for each question. */
const ANSWERS: Record<ExamSectionId, number[]> = {
  far: [1, 3, 0, 2],
  aud: [2, 0, 1, 3],
  reg: [0, 2, 3, 1],
  bar: [3, 1, 2, 0],
  isc: [1, 0, 3, 2],
  tcp: [2, 3, 1, 0],
};
/** How wide the text in each box is. */
const RESPONSES = [20, 14];

const ROW = 13;
const LEFT = 13;
const BUBBLE = 11.5;

function Sheet({ exam }: { exam: ExamSectionId }) {
  const check = (x: number, y: number) => (
    <path className={styles.check} d={`M${x - 1.9} ${y + 0.1}l1.3 1.4 2.5-2.9`} />
  );
  return (
    <svg className={styles.sheet} viewBox="0 0 54 80" preserveAspectRatio="xMinYMax meet" aria-hidden>
      {ANSWERS[exam].map((answer, row) => {
        const y = 6 + row * ROW;
        return (
          <g key={row} style={{ "--row": row } as React.CSSProperties}>
            <text x={0} y={y + 2.1}>
              {row + 1}
            </text>
            {[0, 1, 2, 3].map((choice) => {
              const x = LEFT + choice * BUBBLE;
              const picked = choice === answer;
              return (
                <React.Fragment key={choice}>
                  <circle
                    cx={x}
                    cy={y}
                    r={4}
                    className={clsx(styles.bubble, picked && (row < 3 ? styles.filled : styles.next))}
                  />
                  {picked ? check(x, y) : null}
                </React.Fragment>
              );
            })}
          </g>
        );
      })}
      {RESPONSES.map((width, i) => {
        const row = ANSWERS[exam].length + i;
        const y = 6 + row * ROW;
        return (
          <g key={row} style={{ "--row": row } as React.CSSProperties}>
            <text x={0} y={y + 2.1}>
              {row + 1}
            </text>
            <rect
              x={LEFT - 4}
              y={y - 4.25}
              width={BUBBLE * 3 + 8}
              height={8.5}
              rx={1.5}
              className={styles.bubble}
            />
            <rect x={LEFT - 0.5} y={y - 1} width={width} height={2} rx={1} className={styles.response} />
            <circle cx={LEFT + BUBBLE * 3 - 0.5} cy={y} r={3} className={styles.tick} />
            {check(LEFT + BUBBLE * 3 - 0.5, y)}
          </g>
        );
      })}
    </svg>
  );
}

/** The steel clip: a lever, with the hole the board hangs by, behind a bar with
 *  a rivet at each end and a folded lip that holds the sheets down. */
function Clip() {
  const id = useId();
  const [lever, bar, rivet] = ["lever", "bar", "rivet"].map((part) => `${id}${part}`);
  return (
    <svg className={styles.clip} viewBox="0 0 110 46" aria-hidden>
      <defs>
        <linearGradient id={lever} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className={styles.shine} />
          <stop offset="0.45" className={styles.light} />
          <stop offset="1" className={styles.dark} />
        </linearGradient>
        <linearGradient id={bar} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className={styles.light} />
          <stop offset="0.22" className={styles.shine} />
          <stop offset="0.5" className={styles.light} />
          <stop offset="0.82" className={styles.mid} />
          <stop offset="1" className={styles.light} />
        </linearGradient>
        <radialGradient id={rivet} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" className={styles.shine} />
          <stop offset="0.55" className={styles.mid} />
          <stop offset="1" className={styles.dark} />
        </radialGradient>
      </defs>
      <path
        fill={`url(#${lever})`}
        fillRule="evenodd"
        className={styles.edge}
        d="M27 29c0-7 8-7.5 11.5-14C42.5 7 47 2 55 2s12.5 5 16.5 13C75 21.5 83 22 83 29zM55 8a4.6 4.6 0 1 0 0 9.2A4.6 4.6 0 0 0 55 8z"
      />
      <rect x="5" y="25.5" width="100" height="17.5" rx="3.8" fill={`url(#${bar})`} className={styles.edge} />
      <path className={styles.fold} d="M9 37.2h92" />
      <path className={styles.glint} d="M9 38.5h92" />
      {[17, 93].map((x) => (
        <circle key={x} cx={x} cy="31.3" r="2.9" fill={`url(#${rivet})`} className={styles.edge} />
      ))}
    </svg>
  );
}

export default function Clipboard({ exam }: { exam: ExamSection }): React.JSX.Element {
  return (
    <span className={styles.board}>
      {/* From the board up: a blank sheet, and the answer sheet over it. */}
      <span className={styles.blank} />
      <span className={styles.paper}>
        <span className={clsx("cpab-code", styles.code)}>{exam.code}</span>{" "}
        <span className={styles.name}>{exam.name}</span>
        <Sheet exam={exam.id} />
      </span>
      <Clip />
      <img
        className={styles.bear}
        src={useBaseUrl(`/img/practice/bear-${exam.id}.webp`)}
        alt=""
        width={112}
        height={112}
      />
    </span>
  );
}
