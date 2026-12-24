import React, { useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { RotateCw } from "lucide-react";
import type { SampleCard as Sample } from "@site/plugins/flashcards";
import styles from "./sample.module.css";

/** A card from the exam section on show (SAMPLES in plugins/flashcards.ts), on
 *  top of a small stack with the section's bear behind it. A click turns it
 *  over, as in the study view, and another turns it back. */
export default function SampleCard({
  section,
  card,
}: {
  section: string;
  card: Sample;
}): React.JSX.Element {
  // Counts the turns, so the card always turns the same way.
  const [turns, setTurns] = useState(0);
  const turned = turns % 2 === 1;
  const side = (text: string, back: boolean) => (
    <span className={styles.face} data-back={back ? "" : undefined} aria-hidden={back !== turned}>
      <span className={styles.chapter}>{card.chapter}</span>
      <span className={styles.text}>{bold(text)}</span>
      <span className={styles.hint}>
        <RotateCw size={13} aria-hidden />
        {back ? "Hide answer" : "Show answer"}
      </span>
    </span>
  );
  return (
    <div className={styles.deck}>
      <img
        className={styles.bear}
        src={useBaseUrl(`/img/home/sections/bear-${section}.webp`)}
        alt=""
        width={96}
        height={96}
      />
      <span className={styles.under} />
      <span className={styles.under} />
      <button type="button" className={styles.card} onClick={() => setTurns(turns + 1)}>
        <span className={styles.flipper} style={{ "--turns": turns } as React.CSSProperties}>
          {side(card.front, false)}
          {side(card.back, true)}
        </span>
      </button>
    </div>
  );
}

/** Text with **bold** in it. */
const bold = (text: string) =>
  text.split("**").map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));

/** The chapters ticked, as a hand of cards: one for each, up to five. */
export function Hand({ cards }: { cards: number }): React.JSX.Element {
  const shown = Math.min(cards, 5);
  return (
    <span className={styles.hand} aria-hidden>
      {Array.from({ length: shown }, (_, i) => (
        <span key={i} style={{ "--at": i - (shown - 1) / 2 } as React.CSSProperties} />
      ))}
    </span>
  );
}
