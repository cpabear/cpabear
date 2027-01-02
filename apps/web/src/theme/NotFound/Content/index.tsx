import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";

// The 404 page. Docusaurus's asks the reader to write to whoever sent them
// here; this one shows the ways on from here instead.
export default function NotFoundContent({
  className,
}: {
  className?: string;
}): React.JSX.Element {
  return (
    <main className={clsx("container", styles.page, className)}>
      <img
        className={styles.bear}
        src={useBaseUrl("/img/home/marquee/bear-lantern.webp")}
        alt=""
        width={140}
        height={180}
      />
      <h1 className={styles.title}>Page not found</h1>
      <p>
        There is nothing at this address. The page may have moved, or the link
        to it may be mistyped.
      </p>
      <p>
        Search from the top of the page, or start from the{" "}
        <Link to="/textbooks">textbooks</Link>, the{" "}
        <Link to="/practice">practice questions</Link>, or the{" "}
        <Link to="/flashcards">flashcards</Link>. If you have a question's ID,
        you can <Link to="/question">look it up</Link>.
      </p>
    </main>
  );
}
