import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import SectionCode from "@site/src/components/SectionCode";
import type { ExamSection } from "@cpabear/core/sections";
import styles from "./cards.module.css";

/** An exam section as a small stack of its flashcards, with the section's bear
 *  looking out from behind it. It leads to the section's page. */
export function SectionCard({
  exam,
  detail,
}: {
  exam: ExamSection;
  /** How many cards it has: "938 cards". */
  detail: string;
}): React.JSX.Element {
  return (
    <div className={styles.deck}>
      <img
        className={styles.bear}
        src={useBaseUrl(`/img/flashcards/bear-${exam.id}.webp`)}
        alt=""
        width={96}
        height={96}
      />
      <span className={styles.under} />
      <span className={styles.under} />
      <Link to={exam.flashcards} className={styles.card}>
        <span className={styles.code}>
          <SectionCode>{exam.code}</SectionCode>
        </span>{" "}
        <span className={styles.name}>{exam.name}</span>{" "}
        <span className={styles.detail}>{detail}</span>
      </Link>
    </div>
  );
}

/** The chapters ticked, as a hand of cards: one for each, up to five. */
export function Hand({ cards }: { cards: number }): React.JSX.Element {
  const shown = Math.min(cards, 5);
  return (
    <span
      className={styles.hand}
      style={{ "--cards": shown } as React.CSSProperties}
      aria-hidden
    >
      {Array.from({ length: shown }, (_, i) => (
        <span key={i} style={{ "--at": i - (shown - 1) / 2 } as React.CSSProperties} />
      ))}
    </span>
  );
}
