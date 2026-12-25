import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import type { ExamSection, ExamSectionId } from "@site/src/components/sections";
import styles from "./clipboard.module.css";

// An exam section on /practice: an answer sheet on a clipboard, with the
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
    <svg className={styles.sheet} viewBox="0 0 54 80" aria-hidden>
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
      <svg className={styles.clip} viewBox="0 0 48 20" aria-hidden>
        <path d="M17 8a7 7 0 0 1 14 0h9a4 4 0 0 1 4 4v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4a4 4 0 0 1 4-4zm7-3.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2z" />
      </svg>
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
